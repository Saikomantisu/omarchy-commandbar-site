/** Site name. Appended to every page title and used as `og:site_name`. */
export const SITE_NAME = "Command Bar for Omarchy";

/** Fallback meta description for pages that don't set their own. */
export const SITE_DESCRIPTION =
  "A Spotlight-style command bar for Omarchy. Launch apps, switch windows, search file names and bookmarks, calculate and run keyword commands with Super + Period.";

/**
 * Canonical origin. Resolves canonical URLs, social images, and the sitemap.
 * Set the `SITE_URL` environment variable in your host's build settings to the
 * production origin to override the default domain.
 */
export const SITE_URL =
  (typeof process !== "undefined" && process.env?.SITE_URL) ||
  "https://commandbar.ravinath.dev";

/** BCP 47 locale tag used to format dates and numbers. */
export const SITE_LOCALE = "en-US";

/** Default social image, 1200 x 630. Rename the file whenever it changes so caches refresh. */
export const SITE_IMAGE = "/og-image-v2.jpg";

/** Alt text for the default social image. */
export const SITE_IMAGE_ALT =
  "Command Bar for Omarchy, a Spotlight-style launcher opened over the desktop.";

/** Routes excluded from search and the sitemap. Surrounding slashes are ignored. */
export const NOINDEX_ROUTES: string[] = ["/404"];

/** Author's site and X profile, linked in the footer. */
export const AUTHOR_URL = "https://ravinath.dev";
export const AUTHOR_X_URL = "https://x.com/ravdotdev";

/** Repository that holds the plugin. */
export const GITHUB_URL = "https://github.com/Saikomantisu/omarchy-commandbar";

/** One-line install command shown across the site. */
/** Command Bar's listing on the Omarchy plugin marketplace. */
export const MARKETPLACE_URL =
  "https://plugins.omarchy.org/plugin.html?id=io.github.saikomantisu.commandbar";

export const INSTALL_COMMAND = `omarchy plugin add ${GITHUB_URL} --enable`;

/** Plugin manifest read at build time for the current version. */
export const PLUGIN_MANIFEST_URL =
  "https://raw.githubusercontent.com/Saikomantisu/omarchy-commandbar/main/manifest.json";

/**
 * Version shown when the manifest can't be read during a build, so the build
 * never fails on a network error. The live value comes from `PLUGIN_MANIFEST_URL`.
 */
export const COMMAND_BAR_VERSION_FALLBACK = "1.4.1";
