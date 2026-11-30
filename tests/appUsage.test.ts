import { describe, expect, it } from "vitest";
import { normalizeAppUsage } from "../src/zimaos/appUsage.js";

function sample() {
  return {
    title: "n8n",
    icon: "https://must-not-be-returned.invalid/secret",
    data: {
      read: "2026-11-30T16:59:25.788319832Z",
      cpu_stats: {
        cpu_usage: { total_usage: 150 },
        system_cpu_usage: 1000,
        online_cpus: 2,
      },
      memory_stats: { usage: 600, limit: 1000, stats: { inactive_file: 100 } },
      networks: {
        eth0: { rx_bytes: 100, tx_bytes: 20 },
        eth1: { rx_bytes: 40, tx_bytes: 10 },
      },
      blkio_stats: {
        io_service_bytes_recursive: [
          { op: "read", value: 10 },
          { op: "Read", value: 20 },
          { op: "write", value: 40 },
          { op: "Write", value: 50 },
          { op: "Total", value: 120 },
        ],
      },
      pids_stats: { current: 20, limit: 100 },
    },
    previous: {
      cpu_stats: { cpu_usage: { total_usage: 100 }, system_cpu_usage: 800 },
    },
  };
}

describe("application resource usage projection", () => {
  it.each([null, [], {}, { data: {} }, { data: null }, { success: false, data: [] }])(
    "rejects malformed envelopes without reflecting upstream content: %j",
    (raw) => {
      expect(() => normalizeAppUsage(raw)).toThrowError(
        expect.objectContaining({
          code: "ZIMAOS_UPSTREAM_ERROR",
          message: "The application resource usage response is malformed.",
        }),
      );
    },
  );

  it("returns a bounded empty result for no reported apps", () => {
    expect(normalizeAppUsage({ data: [] })).toMatchObject({
      apps: [],
      skippedEntries: 0,
      truncated: false,
    });
  });

  it("omits absent metrics rather than inventing zero values", () => {
    expect(normalizeAppUsage({ data: [{ title: " app ", data: {} }] }).apps).toEqual([
      { title: "app" },
    ]);
    expect(
      normalizeAppUsage({
        data: [
          {
            title: "app",
            data: {
              networks: null,
              blkio_stats: { io_service_bytes_recursive: null },
              memory_stats: null,
              pids_stats: {},
            },
          },
        ],
      }).apps,
    ).toEqual([{ title: "app" }]);
  });

  it.each([
    undefined,
    null,
    {},
    { cpu_stats: { cpu_usage: { total_usage: 151 }, system_cpu_usage: 800 } },
    { cpu_stats: { cpu_usage: { total_usage: 100 }, system_cpu_usage: 1000 } },
    { cpu_stats: { cpu_usage: { total_usage: 100 }, system_cpu_usage: 1001 } },
    { cpu_stats: { cpu_usage: { total_usage: -1 }, system_cpu_usage: 800 } },
  ])("omits CPU without usable monotonic previous counters: %j", (previous) => {
    const result = normalizeAppUsage({ data: [{ ...sample(), previous }] });
    expect(result.apps).toHaveLength(1);
    expect(result.apps[0]).not.toHaveProperty("cpuPercent");
  });

  it.each([undefined, 0])(
    "omits CPU when online CPU count is unavailable: %j",
    (online_cpus) => {
      const value = sample();
      const result = normalizeAppUsage({
        data: [
          {
            ...value,
            data: { ...value.data, cpu_stats: { ...value.data.cpu_stats, online_cpus } },
          },
        ],
      });
      expect(result.apps).toHaveLength(1);
      expect(result.apps[0]).not.toHaveProperty("cpuPercent");
    },
  );

  it("preserves genuine zero CPU usage", () => {
    const value = sample();
    value.data.cpu_stats.cpu_usage.total_usage = 100;
    expect(normalizeAppUsage({ data: [value] }).apps[0]?.cpuPercent).toBe(0);
  });

  it("rounds CPU percentages to two decimals without a 100 percent ceiling", () => {
    const value = sample();
    value.data.cpu_stats.cpu_usage.total_usage = 300;
    value.data.cpu_stats.system_cpu_usage = 1100;
    expect(normalizeAppUsage({ data: [value] }).apps[0]?.cpuPercent).toBe(133.33);
  });

  it.each([undefined, -1, 601, 1.5, "100", NaN, Infinity])(
    "falls back to reported memory usage for invalid inactive_file: %j",
    (inactive_file) => {
      expect(
        normalizeAppUsage({
          data: [
            {
              title: "app",
              data: {
                memory_stats: { usage: 600, limit: 900, stats: { inactive_file } },
              },
            },
          ],
        }).apps[0]?.memory,
      ).toEqual({
        usageBytes: 600,
        limitBytes: 900,
        usedPercent: 66.67,
      });
    },
  );

  it("keeps a genuine zero working set and omits percentages for zero limits", () => {
    expect(
      normalizeAppUsage({
        data: [
          {
            title: "app",
            data: {
              memory_stats: { usage: 600, limit: 1000, stats: { inactive_file: 600 } },
            },
          },
        ],
      }).apps[0]?.memory,
    ).toEqual({ usageBytes: 600, workingSetBytes: 0, limitBytes: 1000, usedPercent: 0 });
    expect(
      normalizeAppUsage({
        data: [{ title: "app", data: { memory_stats: { usage: 0, limit: 0 } } }],
      }).apps[0]?.memory,
    ).toEqual({ usageBytes: 0, limitBytes: 0 });
  });

  it("omits uncomputable percentages for partial memory evidence", () => {
    for (const memory_stats of [{ usage: 10 }, { limit: 100 }]) {
      const memory = normalizeAppUsage({
        data: [{ title: "app", data: { memory_stats } }],
      }).apps[0]?.memory;
      expect(memory).not.toHaveProperty("usedPercent");
    }
  });

  it("preserves empty reported network and block IO counters as genuine zeros", () => {
    expect(
      normalizeAppUsage({
        data: [
          {
            title: "app",
            data: {
              networks: {},
              blkio_stats: { io_service_bytes_recursive: [] },
              pids_stats: { current: 0 },
            },
          },
        ],
      }).apps[0],
    ).toEqual({
      title: "app",
      network: { rxBytes: 0, txBytes: 0 },
      blockIo: { readBytes: 0, writeBytes: 0 },
      pids: { current: 0 },
    });
  });

  it("sums own network entries only", () => {
    const networks: Record<string, unknown> = Object.create({
      inherited: { rx_bytes: 999, tx_bytes: 999 },
    }) as Record<string, unknown>;
    networks.eth0 = { rx_bytes: 2, tx_bytes: 3 };
    expect(
      normalizeAppUsage({ data: [{ title: "app", data: { networks } }] }).apps[0]
        ?.network,
    ).toEqual({ rxBytes: 2, txBytes: 3 });
  });

  it("omits overflowing aggregate counters instead of returning imprecise totals", () => {
    expect(
      normalizeAppUsage({
        data: [
          {
            title: "app",
            data: {
              networks: {
                a: { rx_bytes: Number.MAX_SAFE_INTEGER, tx_bytes: 0 },
                b: { rx_bytes: 1, tx_bytes: 0 },
              },
              blkio_stats: {
                io_service_bytes_recursive: [
                  { op: "Read", value: Number.MAX_SAFE_INTEGER },
                  { op: "read", value: 1 },
                ],
              },
            },
          },
        ],
      }).apps,
    ).toEqual([{ title: "app" }]);
  });

  it.each([
    null,
    [],
    {},
    { title: "", data: {} },
    { title: "  ", data: {} },
    { title: "x".repeat(257), data: {} },
    { title: "app", data: null },
    { title: "app", data: { networks: [] } },
  ])("skips individual malformed entries: %j", (bad) => {
    const result = normalizeAppUsage({ data: [bad, { title: "good", data: {} }] });
    expect(result.apps).toEqual([{ title: "good" }]);
    expect(result.skippedEntries).toBe(1);
  });

  it.each([-1, 1.5, "5", NaN, Infinity, Number.MAX_SAFE_INTEGER + 1])(
    "rejects invalid numeric evidence per entry: %j",
    (usage) => {
      const result = normalizeAppUsage({
        data: [
          { title: "bad", data: { memory_stats: { usage } } },
          { title: "good", data: {} },
        ],
      });
      expect(result.apps).toEqual([{ title: "good" }]);
      expect(result.skippedEntries).toBe(1);
    },
  );

  it("screens all returned metadata without leaking filtered titles or timestamps", () => {
    const result = normalizeAppUsage(
      { data: [{ title: "credential-canary", data: { read: "credential-canary" } }] },
      { acceptsMetadata: (text) => !text.includes("credential-canary") },
    );
    expect(result.apps).toEqual([{ title: "[filtered]" }]);
    expect(JSON.stringify(result)).not.toContain("credential-canary");
  });

  it.each(["", "x".repeat(129), 123, null])(
    "omits invalid sampledAt evidence: %j",
    (read) => {
      expect(
        normalizeAppUsage({ data: [{ title: "app", data: { read } }] }).apps,
      ).toEqual([{ title: "app" }]);
    },
  );

  it("sorts case-insensitively with exact-case tie breaking", () => {
    const titles = ["z", "app", "B", "App", "APP", "a"];
    const result = normalizeAppUsage({
      data: titles.map((title) => ({ title, data: {} })),
    });
    expect(result.apps.map((app) => app.title)).toEqual([
      "a",
      "APP",
      "App",
      "app",
      "B",
      "z",
    ]);
  });

  it("caps the inspected prefix at 128 items and marks truncation", () => {
    const data = Array.from({ length: 129 }, (_, index) => ({
      title: String(index).padStart(3, "0"),
      data: {},
    }));
    const result = normalizeAppUsage({ data });
    expect(result.apps).toHaveLength(128);
    expect(result.apps.at(-1)?.title).toBe("127");
    expect(result.truncated).toBe(true);
    expect(normalizeAppUsage({ data: data.slice(0, 128) }).truncated).toBe(false);
  });

  it("reports skipped entries within the inspected prefix independently of truncation", () => {
    const data: unknown[] = Array.from({ length: 130 }, () => ({
      title: "app",
      data: {},
    }));
    data[0] = null;
    data[129] = null;
    const result = normalizeAppUsage({ data });
    expect(result.apps).toHaveLength(127);
    expect(result.skippedEntries).toBe(1);
    expect(result.truncated).toBe(true);
  });

  it.each([
    { cpu_stats: { cpu_usage: { total_usage: -1 } } },
    { cpu_stats: { system_cpu_usage: Infinity } },
    { cpu_stats: { online_cpus: 1.5 } },
    { memory_stats: { limit: -1 } },
    { networks: { eth0: { rx_bytes: -1, tx_bytes: 0 } } },
    { networks: { eth0: { rx_bytes: 0 } } },
    { blkio_stats: { io_service_bytes_recursive: [{ op: "Read", value: -1 }] } },
    { pids_stats: { current: "0" } },
    { pids_stats: { limit: Number.MAX_SAFE_INTEGER + 1 } },
  ])("skips invalid counter evidence in each metric group: %j", (data) => {
    const result = normalizeAppUsage({ data: [{ title: "bad", data }] });
    expect(result.apps).toEqual([]);
    expect(result.skippedEntries).toBe(1);
  });

  it("accepts boundary-length metadata and partial PID evidence", () => {
    const title = "a".repeat(256);
    const read = "b".repeat(128);
    expect(
      normalizeAppUsage(
        { data: [{ title, data: { read, pids_stats: { limit: 0 } } }] },
        { acceptsMetadata: () => true },
      ).apps,
    ).toEqual([{ title, sampledAt: read, pids: { limit: 0 } }]);
  });

  it("uses valid zero baseline counters rather than treating zero as missing", () => {
    const value = sample();
    value.previous.cpu_stats.cpu_usage.total_usage = 0;
    value.previous.cpu_stats.system_cpu_usage = 0;
    expect(normalizeAppUsage({ data: [value] }).apps[0]?.cpuPercent).toBe(30);
  });

  it("projects reported numeric evidence without icon URLs or raw fields", () => {
    const result = normalizeAppUsage({ success: 200, data: [sample()] });
    expect(result).toEqual({
      apps: [
        {
          title: "n8n",
          sampledAt: "2026-11-30T16:59:25.788319832Z",
          cpuPercent: 50,
          memory: {
            usageBytes: 600,
            workingSetBytes: 500,
            limitBytes: 1000,
            usedPercent: 50,
          },
          network: { rxBytes: 140, txBytes: 30 },
          blockIo: { readBytes: 30, writeBytes: 90 },
          pids: { current: 20, limit: 100 },
        },
      ],
      truncated: false,
      skippedEntries: 0,
      caveat: expect.stringContaining("/v1/container/usage"),
    });
    expect(result.caveat).toContain("stopped or custom apps");
    expect(JSON.stringify(result)).not.toContain("must-not-be-returned");
  });
});
