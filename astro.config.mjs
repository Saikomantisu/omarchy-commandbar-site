// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { SITE_URL } from "./src/consts.ts";
import { isNoindexRoute } from "./src/utils/seo.ts";

const base = process.env.SITE_BASE_PATH || "/";

export default defineConfig({
  site: SITE_URL,
  base,
  integrations: [
    sitemap({
      filter: (page) => !isNoindexRoute(new URL(page).pathname, base),
    }),
  ],
  fonts: [
    {
      name: "IBM Plex Sans",
      cssVariable: "--font-plex-sans",
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            weight: 400,
            style: "normal",
            src: ["./src/assets/fonts/ibm-plex-sans-400.woff2"],
          },
          {
            weight: 500,
            style: "normal",
            src: ["./src/assets/fonts/ibm-plex-sans-500.woff2"],
          },
          {
            weight: 700,
            style: "normal",
            src: ["./src/assets/fonts/ibm-plex-sans-700.woff2"],
          },
        ],
      },
    },
    {
      name: "JetBrainsMono Nerd Font Mono",
      cssVariable: "--font-jetbrains-nerd-mono",
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            weight: 400,
            style: "normal",
            src: ["./src/assets/fonts/jetbrains-nerd-mono-regular.woff2"],
          },
          {
            weight: 500,
            style: "normal",
            src: ["./src/assets/fonts/jetbrains-nerd-mono-medium.woff2"],
          },
          {
            weight: 700,
            style: "normal",
            src: ["./src/assets/fonts/jetbrains-nerd-mono-bold.woff2"],
          },
        ],
      },
    },
  ],
  vite: { build: { cssTarget: "safari15.4" } },
});
