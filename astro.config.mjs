// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

// https://astro.build/config
export default defineConfig({
  site: "https://docs.lopload.com",
  integrations: [
    starlight({
      title: "Lopload",
      description:
        "Documentation for Lopload — a desktop file manager for S3-compatible storage.",
      logo: {
        light: "./public/logo-light.svg",
        dark: "./public/logo-dark.svg",
      },
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/baronunread/lopload",
        },
      ],
      editLink: {
        baseUrl: "https://github.com/baronunread/lopload-docs/edit/main/",
      },
      // Starlight emits og:title/description/url per page by itself; this
      // adds the shared social card (public/og.png, regenerated from
      // lopload-site/og/og.html).
      head: [
        {
          tag: "meta",
          attrs: {
            property: "og:image",
            content: "https://docs.lopload.com/og.png",
          },
        },
        { tag: "meta", attrs: { property: "og:image:width", content: "1200" } },
        { tag: "meta", attrs: { property: "og:image:height", content: "630" } },
        {
          tag: "meta",
          attrs: {
            property: "og:image:alt",
            content:
              "Lopload — S3 storage, actually simple. Free & open source on Windows, macOS, and Linux.",
          },
        },
        {
          tag: "meta",
          attrs: { name: "twitter:card", content: "summary_large_image" },
        },
        {
          tag: "meta",
          attrs: {
            name: "twitter:image",
            content: "https://docs.lopload.com/og.png",
          },
        },
      ],
      customCss: [
        "@fontsource/nunito/700.css",
        "@fontsource/inter/400.css",
        "@fontsource/inter/500.css",
        "./src/styles/custom.css",
      ],
      sidebar: [
        {
          label: "Start here",
          items: [
            { label: "Installation", slug: "guides/installation" },
            { label: "Getting started", slug: "guides/getting-started" },
          ],
        },
        {
          label: "Guides",
          items: [
            { label: "Transfers & verification", slug: "guides/transfers" },
            { label: "Trash & recovery", slug: "guides/trash" },
            { label: "Share links", slug: "guides/share-links" },
          ],
        },
        {
          label: "Reference",
          items: [
            { label: "Security model", slug: "reference/security" },
            { label: "Auto-updates", slug: "reference/auto-updates" },
            { label: "Troubleshooting", slug: "reference/troubleshooting" },
          ],
        },
      ],
    }),
  ],
});
