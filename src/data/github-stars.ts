import { GITHUB_URL } from "@/consts.ts";

/** GitHub API address of the plugin repository. */
export const REPOSITORY_API_URL = `https://api.github.com/repos${new URL(GITHUB_URL).pathname}`;

let cached: Promise<number | undefined> | undefined;

async function readStars(): Promise<number | undefined> {
  try {
    // Unauthenticated requests are limited to 60 an hour per IP address, which shared CI runners use up.
    const token = process.env.GITHUB_TOKEN;
    const response = await fetch(REPOSITORY_API_URL, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const { stargazers_count: stars } = (await response.json()) as {
      stargazers_count?: unknown;
    };
    if (!Number.isSafeInteger(stars) || (stars as number) < 0) {
      throw new Error(`unexpected star count ${JSON.stringify(stars)}`);
    }
    return stars as number;
  } catch (error) {
    console.warn(
      `[github-stars] Could not read ${REPOSITORY_API_URL} (${error}). The count shows only if the browser can load it.`,
    );
    return undefined;
  }
}

/** Star count of the plugin repository, read once per build. */
export function getStars(): Promise<number | undefined> {
  cached ??= readStars();
  return cached;
}
