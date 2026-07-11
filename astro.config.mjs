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
