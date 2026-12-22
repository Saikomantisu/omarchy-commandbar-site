import { COMMAND_BAR_VERSION_FALLBACK, PLUGIN_MANIFEST_URL } from "@/consts.ts";

const VERSION_PATTERN = /^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/;

let cached: Promise<string> | undefined;

async function readManifestVersion(): Promise<string> {
  try {
    const response = await fetch(PLUGIN_MANIFEST_URL, {
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const { version } = (await response.json()) as { version?: unknown };
    if (typeof version !== "string" || !VERSION_PATTERN.test(version)) {
      throw new Error(`unexpected version ${JSON.stringify(version)}`);
    }
    return version;
  } catch (error) {
    console.warn(
      `[plugin-version] Could not read ${PLUGIN_MANIFEST_URL} (${error}). Using ${COMMAND_BAR_VERSION_FALLBACK}.`,
    );
    return COMMAND_BAR_VERSION_FALLBACK;
  }
}

/** Plugin version from the upstream manifest.json, read once per build. */
export function getPluginVersion(): Promise<string> {
  cached ??= readManifestVersion();
  return cached;
}
