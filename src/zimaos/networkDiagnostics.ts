import * as z from "zod";
import { AppError } from "../errors.js";

const settingsCaveat =
  "Reported ZimaOS interface configuration, not proven kernel routing, active OS addresses or external reachability.";
const interfaceNameSchema = z
  .string()
  .min(1)
  .max(64)
  .regex(/^[A-Za-z0-9._:-]+$/);
const interfacesCaveat =
  "Reported ZimaOS interface configuration/slot state, not exhaustive OS addresses or measured link throughput.";
const text = z
  .string()
  .max(256)
  .refine((value) => !/\p{Cc}/u.test(value));
const integer = z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER);
const interfaceEntry = z.object({
  name: text,
  index: integer.optional(),
  order: integer.optional(),
  model: text.optional(),
  connect_type: text.optional(),
  ip: text.optional(),
  mac: text.optional(),
  method: text.optional(),
  product: text.optional(),
  vendor: text.optional(),
  theoretical_speed: integer.optional(),
  negotiated_speed: integer.optional(),
});

export interface NetworkInterface {
  name?: string;
  isSlotOnly: boolean;
  index?: number;
  order?: number;
  model?: string;
  connectType?: string;
  ip?: string;
  mac?: string;
  method?: string;
  product?: string;
  vendor?: string;
  theoreticalSpeedBitsPerSecond?: number;
  negotiatedSpeedBitsPerSecond?: number;
}

export interface NetworkInterfaces {
  interfaces: NetworkInterface[];
  truncated: boolean;
  caveat: string;
}

const ipConfig = z.object({
  method: text.optional(),
  ip: text.optional(),
  subnet_mask: text.optional(),
  gateway_address: text.optional(),
  dns: z.array(text).optional(),
});
const settings = z.object({
  data: z.object({
    interface_name: interfaceNameSchema,
    ipv4: ipConfig.optional(),
    ipv6: ipConfig.optional(),
  }),
});

export interface IpConfig {
  method?: string;
  ip?: string;
  subnetMask?: string;
  gatewayAddress?: string;
  dns?: string[];
}

export type NetworkInterfaceSettings = {
  interfaceName: string;
  caveat: string;
} & (
  | { status: "available"; ipv4?: IpConfig; ipv6?: IpConfig }
  | { status: "unavailable"; reason: "upstream_settings_unavailable" | "not_found" }
);

/** Reject empty, untrimmed or unsafe interface identifiers. */
export function validateInterfaceName(name: string): string {
  const parsed = interfaceNameSchema.safeParse(name);
  if (!parsed.success) {
    throw new AppError(
      "INPUT_INVALID",
      "The interface name must be 1–64 letters, digits, dots, underscores, colons or hyphens.",
    );
  }
  return parsed.data;
}

function normalizeIpConfig(
  value: z.infer<typeof ipConfig>,
  acceptsMetadata: (value: string) => boolean,
): IpConfig | undefined {
  const result: IpConfig = {};
  for (const [source, target] of [
    ["method", "method"],
    ["ip", "ip"],
    ["subnet_mask", "subnetMask"],
    ["gateway_address", "gatewayAddress"],
  ] as const) {
    const field = value[source];
    if (field && acceptsMetadata(field)) result[target] = field;
  }
  const dns = value.dns
    ?.filter((entry) => entry.trim().length > 0 && acceptsMetadata(entry))
    .slice(0, 16);
  if (dns?.length) result.dns = dns;
  return Object.keys(result).length ? result : undefined;
}

/** Missing configuration stays absent; reported settings do not prove reachability. */
export function normalizeNetworkInterfaceSettings(
  raw: unknown,
  acceptsMetadata: (value: string) => boolean = () => true,
): NetworkInterfaceSettings {
  const parsed = settings.safeParse(raw);
  if (!parsed.success || !acceptsMetadata(parsed.data.data.interface_name)) {
    throw new AppError(
      "ZIMAOS_UPSTREAM_ERROR",
      "The network settings response is malformed.",
    );
  }
  const d = parsed.data.data;
  const result: NetworkInterfaceSettings = {
    interfaceName: d.interface_name,
    status: "available",
    caveat: settingsCaveat,
  };
  const ipv4 = d.ipv4 && normalizeIpConfig(d.ipv4, acceptsMetadata);
  const ipv6 = d.ipv6 && normalizeIpConfig(d.ipv6, acceptsMetadata);
  if (ipv4) result.ipv4 = ipv4;
  if (ipv6) result.ipv6 = ipv6;
  return result;
}

/** Represent per-interface upstream failure without fabricating configuration. */
export function unavailableNetworkInterfaceSettings(
  interfaceName: string,
  reason: "upstream_settings_unavailable" | "not_found",
): NetworkInterfaceSettings {
  return {
    interfaceName: validateInterfaceName(interfaceName),
    status: "unavailable",
    reason,
    caveat: settingsCaveat,
  };
}

const zeroTierCaveat =
  "Reported ZimaOS ZeroTier service state, not proof of peer reachability or Internet health.";
const zeroTier = z.object({
  id: text.optional(),
  ip: text.optional(),
  name: text.optional(),
  status: text.optional(),
});

export interface ZeroTierStatus {
  status: "online" | "offline" | "unknown" | "unavailable";
  networkId?: string;
  ip?: string;
  name?: string;
  caveat: string;
}

/** Unknown/missing service state never implies connectivity. */
export function normalizeZeroTierStatus(
  raw: unknown,
  acceptsMetadata: (value: string) => boolean = () => true,
): ZeroTierStatus {
  const parsed = zeroTier.safeParse(raw);
  if (!parsed.success) {
    throw new AppError("ZIMAOS_UPSTREAM_ERROR", "The ZeroTier response is malformed.");
  }
  const d = parsed.data;
  const result: ZeroTierStatus = {
    status: d.status === "online" || d.status === "offline" ? d.status : "unknown",
    caveat: zeroTierCaveat,
  };
  for (const [source, target] of [
    ["id", "networkId"],
    ["ip", "ip"],
    ["name", "name"],
  ] as const) {
    const value = d[source];
    if (value && acceptsMetadata(value)) result[target] = value;
  }
  return result;
}

/** Represent unavailable evidence without assuming offline or healthy state. */
export function unavailableZeroTierStatus(): ZeroTierStatus {
  return { status: "unavailable", caveat: zeroTierCaveat };
}

/** Project at most 128 reported interfaces/slots; omit empty metadata. */
export function normalizeNetworkInterfaces(
  raw: unknown,
  acceptsMetadata: (value: string) => boolean = () => true,
): NetworkInterfaces {
  if (!Array.isArray(raw)) {
    throw new AppError(
      "ZIMAOS_UPSTREAM_ERROR",
      "The network interface response is malformed.",
    );
  }
  const interfaces = raw.slice(0, 128).map((item): NetworkInterface => {
    const parsed = interfaceEntry.safeParse(item);
    if (!parsed.success) {
      throw new AppError(
        "ZIMAOS_UPSTREAM_ERROR",
        "The network interface response is malformed.",
      );
    }
    const d = parsed.data;
    const result: NetworkInterface = { isSlotOnly: d.name === "" };
    for (const [source, target] of [
      ["name", "name"],
      ["model", "model"],
      ["connect_type", "connectType"],
      ["ip", "ip"],
      ["mac", "mac"],
      ["method", "method"],
      ["product", "product"],
      ["vendor", "vendor"],
    ] as const) {
      const value = d[source];
      if (value && acceptsMetadata(value)) result[target] = value;
    }
    if (d.index !== undefined) result.index = d.index;
    if (d.order !== undefined) result.order = d.order;
    if (d.theoretical_speed !== undefined)
      result.theoreticalSpeedBitsPerSecond = d.theoretical_speed;
    if (d.negotiated_speed !== undefined)
      result.negotiatedSpeedBitsPerSecond = d.negotiated_speed;
    return result;
  });
  return { interfaces, truncated: raw.length > 128, caveat: interfacesCaveat };
}
