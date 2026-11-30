/**
 * System domain service: normalized ZimaOS device/system summary.
 */

import type { DeviceRestartResult, ZimaOsClient } from "./client.js";
import { normalizeSystemInfo, type SystemInfo } from "../domain/models.js";
import { AppError } from "../errors.js";
import { normalizeSystemResources, type SystemResources } from "./systemResources.js";
import type { OsUpdateStatus } from "./osUpdate.js";
import {
  normalizeNetworkInterfaceSettings,
  normalizeNetworkInterfaces,
  normalizeZeroTierStatus,
  unavailableNetworkInterfaceSettings,
  unavailableZeroTierStatus,
  validateInterfaceName,
  type NetworkInterfaceSettings,
  type NetworkInterfaces,
  type ZeroTierStatus,
} from "./networkDiagnostics.js";

export class SystemService {
  constructor(private readonly client: ZimaOsClient) {}

  async restartDevice(): Promise<DeviceRestartResult> {
    return this.client.restartDeviceOnce();
  }

  async getOsUpdateStatus(): Promise<OsUpdateStatus> {
    return this.client.getOsUpdateStatus();
  }

  async getSystemResources(): Promise<SystemResources> {
    return normalizeSystemResources(await this.client.getSystemResources());
  }

  async getNetworkInterfaces(): Promise<NetworkInterfaces> {
    const raw = await this.client.getNetworkInterfaces();
    return normalizeNetworkInterfaces(raw, (v) => this.client.isAppMetadataSafe(v));
  }

  async getNetworkInterfaceSettings(
    interfaceName: string,
  ): Promise<NetworkInterfaceSettings> {
    const validName = validateInterfaceName(interfaceName);
    let raw: unknown;
    try {
      raw = await this.client.getNetworkInterfaceSettings(validName);
    } catch (err) {
      if (err instanceof AppError) {
        if (err.code === "ZIMAOS_NOT_FOUND") {
          return unavailableNetworkInterfaceSettings(validName, "not_found");
        }
        if (err.code === "ZIMAOS_UPSTREAM_ERROR") {
          return unavailableNetworkInterfaceSettings(
            validName,
            "upstream_settings_unavailable",
          );
        }
      }
      throw err;
    }
    return normalizeNetworkInterfaceSettings(raw, (v) =>
      this.client.isAppMetadataSafe(v),
    );
  }

  async getZeroTierStatus(): Promise<ZeroTierStatus> {
    let raw: unknown;
    try {
      raw = await this.client.getZeroTierInfo();
    } catch (err) {
      if (
        err instanceof AppError &&
        (err.code === "ZIMAOS_NOT_FOUND" || err.code === "ZIMAOS_UPSTREAM_ERROR")
      ) {
        return unavailableZeroTierStatus();
      }
      throw err;
    }
    return normalizeZeroTierStatus(raw, (v) => this.client.isAppMetadataSafe(v));
  }

  /** Small normalized system summary (Phase 1 scope; not full hardware mgmt). */
  async getSystemInfo(): Promise<SystemInfo> {
    const raw = await this.client.getDeviceInfo();
    return normalizeSystemInfo(raw);
  }
}
