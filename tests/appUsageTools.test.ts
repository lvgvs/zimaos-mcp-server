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
  const client = new Client({ name: "app-usage-test", version: "0.0.0" });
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

describe("get_app_resource_usage through MCP", () => {
  it("registers strict read-only tool and rejects extra arguments before I/O", async () => {
    const fake = new FakeZimaOs();
    const h = await connect(fake);
    try {
      const { tools } = await h.client.listTools();
      expect(tools.find((t) => t.name === "get_app_resource_usage")).toMatchObject({
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
          openWorldHint: true,
        },
        inputSchema: { additionalProperties: false },
      });
      expect(
        (
          await h.client.callTool({
            name: "get_app_resource_usage",
            arguments: { extra: true },
          })
        ).isError,
      ).toBe(true);
      expect(fake.calls).toEqual([]);
    } finally {
      await h.close();
    }
  });

  it("normalizes per-app container usage, screens credentials and skips malformed entries", async () => {
    const fake = new FakeZimaOs().raw("GET", "/v1/container/usage", {
      success: 200,
      message: "ok",
      data: [
        {
          icon: "https://example.test/icon.svg",
          title: "n8n",
          data: {
            read: "2026-11-30T16:59:25.788319832Z",
            cpu_stats: {
              cpu_usage: { total_usage: 2000 },
              system_cpu_usage: 20000,
              online_cpus: 2,
            },
            memory_stats: {
              usage: 500_000_000,
              limit: 1_000_000_000,
              stats: { inactive_file: 100_000_000 },
            },
            networks: {
              eth0: { rx_bytes: 1234, tx_bytes: 5678 },
            },
            blkio_stats: {
              io_service_bytes_recursive: [
                { op: "read", value: 1000 },
                { op: "write", value: 2000 },
              ],
            },
            pids_stats: { current: 20, limit: 4616 },
          },
          previous: {
            cpu_stats: {
              cpu_usage: { total_usage: 1000 },
              system_cpu_usage: 10000,
            },
          },
        },
        {
          title: "secret test-password app",
          data: {
            memory_stats: { usage: 1000, limit: 2000 },
          },
        },
        { malformed: true },
      ],
    });
    const h = await connect(fake);
    try {
      const res = await h.client.callTool({
        name: "get_app_resource_usage",
        arguments: {},
      });
      expect(res.isError).not.toBe(true);
      const body = parseText(res) as {
        apps: Array<Record<string, unknown>>;
        truncated: boolean;
        skippedEntries: number;
        caveat: string;
      };
      expect(body.truncated).toBe(false);
      expect(body.skippedEntries).toBe(1);
      expect(body.apps).toHaveLength(2);
      expect(body.apps[0]).toMatchObject({
        title: "[filtered]",
        memory: { usageBytes: 1000, limitBytes: 2000, usedPercent: 50 },
      });
      expect(body.apps[1]).toMatchObject({
        title: "n8n",
        cpuPercent: 20,
        memory: {
          usageBytes: 500_000_000,
          workingSetBytes: 400_000_000,
          limitBytes: 1_000_000_000,
          usedPercent: 40,
        },
        network: { rxBytes: 1234, txBytes: 5678 },
        blockIo: { readBytes: 1000, writeBytes: 2000 },
        pids: { current: 20, limit: 4616 },
      });
      expect(JSON.stringify(body)).not.toContain("test-password");
      expect(JSON.stringify(body)).not.toContain("icon.svg");
    } finally {
      await h.close();
    }
  });
});
