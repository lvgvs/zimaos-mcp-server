import * as z from "zod";
import { AppError } from "../errors.js";

const counter = z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER);
const cpu = z.object({
  cpu_usage: z.object({ total_usage: counter.optional() }).optional(),
  system_cpu_usage: counter.optional(),
  online_cpus: counter.optional(),
});
const entry = z.object({
  title: z.string().trim().min(1).max(256),
  data: z.object({
    read: z.string().min(1).max(128).optional().catch(undefined),
    cpu_stats: cpu.optional(),
    memory_stats: z
      .object({
        usage: counter.optional(),
        limit: counter.optional(),
        stats: z
          .object({ inactive_file: counter.optional().catch(undefined) })
          .optional()
          .nullable(),
      })
      .optional()
      .nullable(),
    networks: z
      .record(z.string(), z.object({ rx_bytes: counter, tx_bytes: counter }))
      .optional()
      .nullable(),
    blkio_stats: z
      .object({
        io_service_bytes_recursive: z
          .array(z.object({ op: z.string(), value: counter }))
          .optional()
          .nullable(),
      })
      .optional()
      .nullable(),
    pids_stats: z
      .object({ current: counter.optional(), limit: counter.optional() })
      .optional()
      .nullable(),
  }),
  previous: z.object({ cpu_stats: cpu.optional() }).optional().catch(undefined),
});
const payload = z.object({
  success: z.union([z.literal(200), z.literal(true)]).optional(),
  data: z.array(z.unknown()),
});

export interface AppResourceUsage {
  title: string;
  sampledAt?: string;
  cpuPercent?: number;
  memory?: {
    usageBytes?: number;
    workingSetBytes?: number;
    limitBytes?: number;
    usedPercent?: number;
  };
  network?: { rxBytes: number; txBytes: number };
  blockIo?: { readBytes: number; writeBytes: number };
  pids?: { current?: number; limit?: number };
}

export interface AppUsage {
  apps: AppResourceUsage[];
  truncated: boolean;
  /** Malformed entries skipped within the bounded inspected prefix. */
  skippedEntries: number;
  caveat: string;
}

/** Bounded reported telemetry only; unavailable metrics never default to zero. */
export function normalizeAppUsage(
  raw: unknown,
  options: { acceptsMetadata?: (value: string) => boolean } = {},
): AppUsage {
  const parsed = payload.safeParse(raw);
  if (!parsed.success) {
    throw new AppError(
      "ZIMAOS_UPSTREAM_ERROR",
      "The application resource usage response is malformed.",
    );
  }
  const result: AppUsage = {
    apps: [],
    truncated: parsed.data.data.length > 128,
    skippedEntries: 0,
    caveat:
      "Reported ZimaOS per-app container usage from /v1/container/usage; this may omit stopped or custom apps not tracked by ZimaOS usage reporting.",
  };
  for (const rawEntry of parsed.data.data.slice(0, 128)) {
    const parsedEntry = entry.safeParse(rawEntry);
    if (!parsedEntry.success) {
      result.skippedEntries++;
      continue;
    }
    const { title, data, previous } = parsedEntry.data;
    const app: AppResourceUsage = {
      title: options.acceptsMetadata?.(title) === false ? "[filtered]" : title,
    };
    if (data.read && options.acceptsMetadata?.(data.read) !== false)
      app.sampledAt = data.read;
    const currentCpu = data.cpu_stats?.cpu_usage?.total_usage;
    const previousCpu = previous?.cpu_stats?.cpu_usage?.total_usage;
    const currentSystem = data.cpu_stats?.system_cpu_usage;
    const previousSystem = previous?.cpu_stats?.system_cpu_usage;
    const processors = data.cpu_stats?.online_cpus;
    if (
      currentCpu !== undefined &&
      previousCpu !== undefined &&
      currentSystem !== undefined &&
      previousSystem !== undefined &&
      processors !== undefined &&
      processors >= 1 &&
      currentCpu >= previousCpu &&
      currentSystem > previousSystem
    ) {
      app.cpuPercent = Math.max(
        0,
        Math.round(
          ((currentCpu - previousCpu) / (currentSystem - previousSystem)) *
            processors *
            10000,
        ) / 100,
      );
    }
    const memory = data.memory_stats;
    if (memory && (memory.usage !== undefined || memory.limit !== undefined)) {
      app.memory = {};
      if (memory.usage !== undefined) app.memory.usageBytes = memory.usage;
      if (memory.limit !== undefined) app.memory.limitBytes = memory.limit;
      const inactive = memory.stats?.inactive_file;
      if (
        memory.usage !== undefined &&
        inactive !== undefined &&
        inactive <= memory.usage
      )
        app.memory.workingSetBytes = memory.usage - inactive;
      const used = app.memory.workingSetBytes ?? app.memory.usageBytes;
      if (used !== undefined && memory.limit !== undefined && memory.limit > 0)
        app.memory.usedPercent = Math.round((used / memory.limit) * 10000) / 100;
    }
    if (data.networks) {
      let rxBytes = 0;
      let txBytes = 0;
      for (const network of Object.values(data.networks)) {
        rxBytes += network.rx_bytes;
        txBytes += network.tx_bytes;
      }
      if (Number.isSafeInteger(rxBytes) && Number.isSafeInteger(txBytes))
        app.network = { rxBytes, txBytes };
    }
    const io = data.blkio_stats?.io_service_bytes_recursive;
    if (io) {
      let readBytes = 0;
      let writeBytes = 0;
      for (const stat of io) {
        if (stat.op.toLowerCase() === "read") readBytes += stat.value;
        if (stat.op.toLowerCase() === "write") writeBytes += stat.value;
      }
      if (Number.isSafeInteger(readBytes) && Number.isSafeInteger(writeBytes))
        app.blockIo = { readBytes, writeBytes };
    }
    const pids = data.pids_stats;
    if (pids && (pids.current !== undefined || pids.limit !== undefined)) app.pids = pids;
    result.apps.push(app);
  }
  result.apps.sort((a, b) => {
    const lowerA = a.title.toLowerCase();
    const lowerB = b.title.toLowerCase();
    return lowerA < lowerB
      ? -1
      : lowerA > lowerB
        ? 1
        : a.title < b.title
          ? -1
          : a.title > b.title
            ? 1
            : 0;
  });
  return result;
}
