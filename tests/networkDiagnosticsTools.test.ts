import { describe, expect, it } from "vitest";
import { Client, InMemoryTransport } from "@modelcontextprotocol/client";
import { createMcpServer } from "../src/mcp/tools.js";
import { PermissionLayer } from "../src/permissions.js";
import { AppService } from "../src/zimaos/appService.js";
import { ZimaOsClient } from "../src/zimaos/client.js";
import { SystemService } from "../src/zimaos/systemService.js";
import { FakeZimaOs } from "./helpers/fakeZimaOs.js";

function api(fake: FakeZimaOs) {
  fake.ok("POST", "/v1/users/login", { token: { access_token: "test-token" } });
  return new ZimaOsClient({
    baseUrl: "http://zimaos.test",
    username: "test",
    password: "test-password",
    fetchImpl: fake.fetchImpl,
  });
}

async function connect(fake: FakeZimaOs) {
  const upstream = api(fake);
  const [ct, st] = InMemoryTransport.createLinkedPair();
  await createMcpServer({
    apps: new AppService(upstream),
    system: new SystemService(upstream),
    permissions: new PermissionLayer({ allowAppControl: false }),
  }).connect(st);
  const client = new Client({ name: "network-diagnostics-test", version: "0.0.0" });
  await client.connect(ct);
  return {
    client,
    async close() {
      await client.close();
      await st.close();
    },
  };
}

function parseText(res: Awaited<ReturnType<Client["callTool"]>>): unknown {
  const first = (res.content as Array<{ type: string; text?: string }>)[0];
  return JSON.parse(first?.text ?? "null");
}

describe("network diagnostics tools through MCP", () => {
  it("registers strict read-only tools and rejects invalid inputs before upstream I/O", async () => {
    const fake = new FakeZimaOs();
    const h = await connect(fake);
    try {
      const { tools } = await h.client.listTools();
      for (const name of [
        "get_network_interfaces",
        "get_network_interface_settings",
        "get_zerotier_status",
      ]) {
        expect(tools.find((t) => t.name === name)).toMatchObject({
          annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
            openWorldHint: true,
          },
          inputSchema: { additionalProperties: false },
        });
      }

      // Extra arguments rejected on zero-arg tools
      expect(
        (
          await h.client.callTool({
            name: "get_network_interfaces",
            arguments: { extra: true },
          })
        ).isError,
      ).toBe(true);
      expect(
        (
          await h.client.callTool({
            name: "get_zerotier_status",
            arguments: { extra: true },
          })
        ).isError,
      ).toBe(true);

      // Invalid interface_name rejected before any upstream call
      for (const bad of ["", "eth0/../../etc", "eth 0", "eth0?x=1", "a".repeat(65)]) {
        expect(
          (
            await h.client.callTool({
              name: "get_network_interface_settings",
              arguments: { interface_name: bad },
            })
          ).isError,
        ).toBe(true);
      }
      expect(fake.calls).toEqual([]);
    } finally {
      await h.close();
    }
  });

  it("normalizes interfaces and screens configured ZimaOS credentials", async () => {
    const fake = new FakeZimaOs().raw("GET", "/v2/zimaos/network/interfaces", [
      {
        name: "eth0",
        index: 91,
        order: 0,
        model: "Generic-x86_64",
        connect_type: "Ethernet",
        ip: "192.168.1.28",
        mac: "bc:24:11:1b:9e:59",
        method: "DHCP",
        theoretical_speed: 1000000000,
        negotiated_speed: 1000000000,
      },
      {
        name: "",
        index: 11,
        order: 0,
        model: "test-password",
        product: "Thunderbolt",
        vendor: "Intel",
        theoretical_speed: 20000000000,
      },
    ]);
    const h = await connect(fake);
    try {
      const res = await h.client.callTool({
        name: "get_network_interfaces",
        arguments: {},
      });
      expect(res.isError).not.toBe(true);
      const data = parseText(res) as {
        interfaces: Array<Record<string, unknown>>;
        truncated: boolean;
        caveat: string;
      };
      expect(data.truncated).toBe(false);
      expect(data.interfaces).toHaveLength(2);
      expect(data.interfaces[0]).toMatchObject({
        name: "eth0",
        isSlotOnly: false,
        connectType: "Ethernet",
        ip: "192.168.1.28",
        theoreticalSpeedBitsPerSecond: 1000000000,
      });
      expect(data.interfaces[1]).toMatchObject({
        isSlotOnly: true,
        product: "Thunderbolt",
      });
      expect(data.interfaces[1]?.["model"]).toBeUndefined();
      expect(data.caveat).toContain("Reported ZimaOS");
    } finally {
      await h.close();
    }
  });

  it("returns available settings on 200 and degrades to unavailable on upstream 500/404", async () => {
    const fake = new FakeZimaOs().raw("GET", "/v2/zimaos/network/settings", {
      data: {
        interface_name: "eth0",
        ipv4: {
          method: "DHCP",
          ip: "192.168.1.28",
          subnet_mask: "255.255.255.0",
          gateway_address: "192.168.1.1",
          dns: ["192.168.1.1"],
        },
        ipv6: {
          method: "DHCP",
          ip: "fe80::1",
          subnet_mask: "ffff:ffff:ffff:ffff::",
          gateway_address: "",
          dns: [],
        },
      },
      message: "Success",
    });
    const h = await connect(fake);
    try {
      const okRes = await h.client.callTool({
        name: "get_network_interface_settings",
        arguments: { interface_name: "eth0" },
      });
      expect(okRes.isError).not.toBe(true);
      expect(parseText(okRes)).toMatchObject({
        interfaceName: "eth0",
        status: "available",
        ipv4: {
          method: "DHCP",
          ip: "192.168.1.28",
          subnetMask: "255.255.255.0",
          gatewayAddress: "192.168.1.1",
          dns: ["192.168.1.1"],
        },
      });
    } finally {
      await h.close();
    }

    // Virtual interface HTTP 500 degrades to status: "unavailable"
    const fake500 = new FakeZimaOs().on("GET", "/v2/zimaos/network/settings", {
      status: 500,
      json: { message: "Internal Server Error" },
    });
    const h500 = await connect(fake500);
    try {
      const res500 = await h500.client.callTool({
        name: "get_network_interface_settings",
        arguments: { interface_name: "ztzk7rdexz" },
      });
      expect(res500.isError).not.toBe(true);
      expect(parseText(res500)).toMatchObject({
        interfaceName: "ztzk7rdexz",
        status: "unavailable",
        reason: "upstream_settings_unavailable",
      });
    } finally {
      await h500.close();
    }

    // Missing interface HTTP 404 degrades to status: "unavailable" (not_found)
    const fake404 = new FakeZimaOs().on("GET", "/v2/zimaos/network/settings", {
      status: 404,
      json: { message: "Not Found" },
    });
    const h404 = await connect(fake404);
    try {
      const res404 = await h404.client.callTool({
        name: "get_network_interface_settings",
        arguments: { interface_name: "eth99" },
      });
      expect(res404.isError).not.toBe(true);
      expect(parseText(res404)).toMatchObject({
        interfaceName: "eth99",
        status: "unavailable",
        reason: "not_found",
      });
    } finally {
      await h404.close();
    }
  });

  it("normalizes ZeroTier status and degrades cleanly on upstream 404/500", async () => {
    const fake = new FakeZimaOs().raw("GET", "/v2/zimaos/zt/info", {
      id: "22349ce88b8d7a72",
      ip: "10.147.16.1",
      name: "IceWhale-RemoteAccess",
      status: "online",
    });
    const h = await connect(fake);
    try {
      const res = await h.client.callTool({
        name: "get_zerotier_status",
        arguments: {},
      });
      expect(res.isError).not.toBe(true);
      expect(parseText(res)).toMatchObject({
        status: "online",
        networkId: "22349ce88b8d7a72",
        ip: "10.147.16.1",
        name: "IceWhale-RemoteAccess",
      });
    } finally {
      await h.close();
    }

    const fakeDown = new FakeZimaOs().on("GET", "/v2/zimaos/zt/info", {
      status: 404,
      json: { message: "Not Found" },
    });
    const hDown = await connect(fakeDown);
    try {
      const resDown = await hDown.client.callTool({
        name: "get_zerotier_status",
        arguments: {},
      });
      expect(resDown.isError).not.toBe(true);
      expect(parseText(resDown)).toMatchObject({ status: "unavailable" });
    } finally {
      await hDown.close();
    }
  });
});
