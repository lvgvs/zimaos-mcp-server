import { AppError } from "../src/errors.js";
import { describe, expect, it } from "vitest";
import {
  normalizeZeroTierStatus,
  unavailableZeroTierStatus,
  normalizeNetworkInterfaces,
  normalizeNetworkInterfaceSettings,
  unavailableNetworkInterfaceSettings,
  validateInterfaceName,
} from "../src/zimaos/networkDiagnostics.js";

function expectUpstreamError(action: () => unknown): void {
  expect(action).toThrow(AppError);
  expect(action).toThrow(expect.objectContaining({ code: "ZIMAOS_UPSTREAM_ERROR" }));
}

describe("bounded network projections", () => {
  it("projects all interface fields with explicit bit/sec units and no unknown properties", () => {
    expect(
      normalizeNetworkInterfaces([
        {
          name: "eth0",
          index: 0,
          order: 1,
          model: "Intel",
          connect_type: "Ethernet",
          ip: "192.0.2.2",
          mac: "02:00:00:00:00:01",
          method: "DHCP",
          product: "NIC",
          vendor: "Vendor",
          theoretical_speed: 10000000000,
          negotiated_speed: 0,
          password: "not-projected",
        },
      ]).interfaces,
    ).toEqual([
      {
        name: "eth0",
        isSlotOnly: false,
        index: 0,
        order: 1,
        model: "Intel",
        connectType: "Ethernet",
        ip: "192.0.2.2",
        mac: "02:00:00:00:00:01",
        method: "DHCP",
        product: "NIC",
        vendor: "Vendor",
        theoreticalSpeedBitsPerSecond: 10000000000,
        negotiatedSpeedBitsPerSecond: 0,
      },
    ]);
  });

  it.each([0, 128, 129])("bounds interface count for %s entries", (count) => {
    const result = normalizeNetworkInterfaces(
      Array.from({ length: count }, () => ({ name: "eth0" })),
    );
    expect(result.interfaces).toHaveLength(Math.min(count, 128));
    expect(result.truncated).toBe(count > 128);
  });

  it("does not inspect or project entries beyond the output cap", () => {
    expect(
      normalizeNetworkInterfaces([
        ...Array.from({ length: 128 }, () => ({ name: "eth0" })),
        null,
      ]).truncated,
    ).toBe(true);
  });

  it.each([null, undefined, {}, { data: [] }, "interfaces", [null], [{}], [{ name: 1 }]])(
    "rejects malformed interface payload %#",
    (raw) => {
      expectUpstreamError(() => normalizeNetworkInterfaces(raw));
    },
  );

  it.each(["name", "model", "connect_type", "ip", "mac", "method", "product", "vendor"])(
    "rejects unsafe %s strings",
    (field) => {
      for (const value of [
        "x".repeat(257),
        "bad\u0000value",
        "bad\nvalue",
        "bad\u007fvalue",
        "bad\u0085value",
        42,
        null,
      ]) {
        expectUpstreamError(() =>
          normalizeNetworkInterfaces([{ name: "eth0", [field]: value }]),
        );
      }
    },
  );

  it.each(["index", "order", "theoretical_speed", "negotiated_speed"])(
    "rejects malformed numeric %s",
    (field) => {
      for (const value of [
        -1,
        0.5,
        NaN,
        Infinity,
        Number.MAX_SAFE_INTEGER + 1,
        "100",
        null,
      ]) {
        expectUpstreamError(() =>
          normalizeNetworkInterfaces([{ name: "eth0", [field]: value }]),
        );
      }
    },
  );

  it("accepts boundary-length strings and screens every projected interface string", () => {
    expect(
      normalizeNetworkInterfaces([{ name: "eth0", model: "x".repeat(256) }]).interfaces[0]
        ?.model,
    ).toHaveLength(256);
    const result = normalizeNetworkInterfaces(
      [
        {
          name: "secret",
          model: "secret",
          connect_type: "secret",
          ip: "secret",
          mac: "secret",
          method: "secret",
          product: "secret",
          vendor: "secret",
        },
      ],
      (value) => value !== "secret",
    );
    expect(result.interfaces).toEqual([{ isSlotOnly: false }]);
  });

  it.each([
    "",
    " ",
    " eth0",
    "eth0 ",
    "a".repeat(65),
    "eth0/../../",
    "eth0?x",
    "eth0&x",
    "eth0\n",
    "éth0",
  ])("rejects invalid input name %# with a safe error", (name) => {
    expect(() => validateInterfaceName(name)).toThrow(
      expect.objectContaining({ code: "INPUT_INVALID" }),
    );
    expect(() => unavailableNetworkInterfaceSettings(name, "not_found")).toThrow(
      expect.objectContaining({ code: "INPUT_INVALID" }),
    );
  });

  it.each([
    "eth0",
    "thunderboltbr0",
    "ztzk7rdexz",
    "eth0.1",
    "veth_0-1:2",
    "a".repeat(64),
  ])("preserves valid name %s", (name) => {
    expect(validateInterfaceName(name)).toBe(name);
  });

  it("bounds DNS and projects nonempty IP configuration without fabricating defaults", () => {
    const dns = Array.from({ length: 20 }, (_, n) => `192.0.2.${n}`);
    const result = normalizeNetworkInterfaceSettings({
      data: {
        interface_name: "eth0",
        ipv4: { dns: ["", " ", ...dns], gateway_address: "192.0.2.254" },
        ipv6: {},
      },
    });
    expect(result).toEqual({
      interfaceName: "eth0",
      status: "available",
      ipv4: { dns: dns.slice(0, 16), gatewayAddress: "192.0.2.254" },
      caveat: expect.any(String),
    });
    expect(
      normalizeNetworkInterfaceSettings({
        data: { interface_name: "eth0", ipv4: { ip: "", method: "", dns: [] } },
      }),
    ).toEqual({ interfaceName: "eth0", status: "available", caveat: expect.any(String) });
  });

  it("projects IPv6 configuration independently", () => {
    expect(
      normalizeNetworkInterfaceSettings({
        data: {
          interface_name: "eth0",
          ipv6: {
            method: "Manual",
            ip: "2001:db8::1",
            subnet_mask: "64",
            gateway_address: "fe80::1",
            dns: ["2001:db8::53"],
          },
        },
      }),
    ).toMatchObject({
      ipv6: {
        method: "Manual",
        ip: "2001:db8::1",
        subnetMask: "64",
        gatewayAddress: "fe80::1",
        dns: ["2001:db8::53"],
      },
    });
  });

  it("screens settings metadata and rejects screened identifiers", () => {
    const acceptsMetadata = (value: string) => value !== "secret";
    expect(
      normalizeNetworkInterfaceSettings(
        {
          data: {
            interface_name: "eth0",
            ipv4: {
              method: "secret",
              ip: "secret",
              subnet_mask: "secret",
              gateway_address: "secret",
              dns: ["secret", "192.0.2.53"],
            },
          },
        },
        acceptsMetadata,
      ),
    ).toMatchObject({ ipv4: { dns: ["192.0.2.53"] } });
    expectUpstreamError(() =>
      normalizeNetworkInterfaceSettings(
        { data: { interface_name: "secret" } },
        acceptsMetadata,
      ),
    );
  });

  it.each([
    null,
    [],
    {},
    { interface_name: "eth0" },
    { data: null },
    { data: { interface_name: "" } },
    { data: { interface_name: "eth0", ipv4: null } },
    { data: { interface_name: "eth0", ipv6: [] } },
  ])("rejects malformed settings %#", (raw) => {
    expectUpstreamError(() => normalizeNetworkInterfaceSettings(raw));
  });

  it.each(["method", "ip", "subnet_mask", "gateway_address"])(
    "rejects invalid settings field %s",
    (field) => {
      for (const value of [1, null, "x".repeat(257), "bad\nvalue"]) {
        expectUpstreamError(() =>
          normalizeNetworkInterfaceSettings({
            data: { interface_name: "eth0", ipv4: { [field]: value } },
          }),
        );
      }
    },
  );

  it.each(
    ["dns", [42], [null], ["bad\nvalue"], ["x".repeat(257)]].map((dns) => ({ dns })),
  )("rejects malformed DNS %#", ({ dns }) => {
    expectUpstreamError(() =>
      normalizeNetworkInterfaceSettings({
        data: { interface_name: "eth0", ipv6: { dns } },
      }),
    );
  });

  it.each(["not_found", "upstream_settings_unavailable"] as const)(
    "represents unavailable settings reason %s",
    (reason) => {
      expect(unavailableNetworkInterfaceSettings("ztzk7rdexz", reason)).toEqual({
        interfaceName: "ztzk7rdexz",
        status: "unavailable",
        reason,
        caveat: expect.any(String),
      });
    },
  );

  it("keeps offline explicit and omits empty ZeroTier metadata", () => {
    expect(
      normalizeZeroTierStatus({
        id: "",
        ip: "",
        name: "",
        status: "offline",
        password: "not-projected",
      }),
    ).toEqual({ status: "offline", caveat: expect.any(String) });
    expect(normalizeZeroTierStatus({})).toEqual({
      status: "unknown",
      caveat: expect.any(String),
    });
  });

  it("screens all ZeroTier display metadata", () => {
    expect(
      normalizeZeroTierStatus(
        { id: "secret", ip: "secret", name: "secret", status: "online" },
        () => false,
      ),
    ).toEqual({ status: "online", caveat: expect.any(String) });
  });

  it.each([null, [], "online", 1])("rejects malformed ZeroTier root %#", (raw) => {
    expectUpstreamError(() => normalizeZeroTierStatus(raw));
  });

  it.each(["id", "ip", "name", "status"])(
    "rejects malformed ZeroTier %s without reflection",
    (field) => {
      for (const value of [null, 1, "x".repeat(257), "bad\u001bvalue"]) {
        expectUpstreamError(() => normalizeZeroTierStatus({ [field]: value }));
      }
    },
  );

  it("carries evidence limitations in every result, including unavailable results", () => {
    expect(normalizeNetworkInterfaces([]).caveat).toMatch(
      /not exhaustive OS addresses or measured link throughput/,
    );
    expect(
      normalizeNetworkInterfaceSettings({ data: { interface_name: "eth0" } }).caveat,
    ).toMatch(/not proven kernel routing/);
    expect(unavailableNetworkInterfaceSettings("eth0", "not_found").caveat).toMatch(
      /not proven kernel routing/,
    );
    expect(normalizeZeroTierStatus({}).caveat).toMatch(/not proof of peer reachability/);
    expect(unavailableZeroTierStatus().caveat).toMatch(/not proof of peer reachability/);
  });
});

describe("ZeroTier status", () => {
  it("projects reported state and screens metadata", () => {
    expect(
      normalizeZeroTierStatus(
        { id: "22349ce88b8d7a72", ip: "10.147.16.1", name: "secret", status: "online" },
        (value) => value !== "secret",
      ),
    ).toEqual({
      networkId: "22349ce88b8d7a72",
      ip: "10.147.16.1",
      status: "online",
      caveat: expect.any(String),
    });
    expect(unavailableZeroTierStatus()).toEqual({
      status: "unavailable",
      caveat: expect.any(String),
    });
  });
  it.each([undefined, "", "unexpected", "ONLINE"])(
    "does not infer healthy state from %s",
    (status) => {
      expect(normalizeZeroTierStatus({ status }).status).toBe("unknown");
    },
  );
});

describe("network interface settings", () => {
  it("validates names without silently repairing identifiers", () => {
    expect(validateInterfaceName("eth0:1")).toBe("eth0:1");
    expect(() => validateInterfaceName(" eth0 ")).toThrowError();
    expect(() => validateInterfaceName("")).toThrowError();
  });

  it("projects available IPv4/IPv6 settings and omits empty fields", () => {
    expect(
      normalizeNetworkInterfaceSettings({
        data: {
          interface_name: "eth0",
          ipv4: {
            method: "DHCP",
            ip: "192.0.2.1",
            subnet_mask: "255.255.255.0",
            gateway_address: "",
            dns: ["", "192.0.2.53"],
          },
          ipv6: { method: "Close", ip: "", dns: [] },
        },
        message: "Success",
      }),
    ).toMatchObject({
      interfaceName: "eth0",
      status: "available",
      ipv4: {
        method: "DHCP",
        ip: "192.0.2.1",
        subnetMask: "255.255.255.0",
        dns: ["192.0.2.53"],
      },
      ipv6: { method: "Close" },
    });
    expect(
      unavailableNetworkInterfaceSettings("ztzk7rdexz", "upstream_settings_unavailable"),
    ).toMatchObject({
      interfaceName: "ztzk7rdexz",
      status: "unavailable",
      reason: "upstream_settings_unavailable",
    });
  });
});

describe("normalizeNetworkInterfaces", () => {
  it("projects named interfaces and empty-name hardware slots", () => {
    const result = normalizeNetworkInterfaces([
      { name: "eth0", ip: "192.0.2.1", negotiated_speed: 1000000000 },
      { name: "", model: "Ethernet", ip: "" },
    ]);
    expect(result.interfaces).toEqual([
      {
        name: "eth0",
        isSlotOnly: false,
        ip: "192.0.2.1",
        negotiatedSpeedBitsPerSecond: 1000000000,
      },
      { isSlotOnly: true, model: "Ethernet" },
    ]);
    expect(result.truncated).toBe(false);
    expect(result.caveat).toMatch(/reported ZimaOS/i);
  });
});
