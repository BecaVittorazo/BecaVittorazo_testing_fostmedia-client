import type { StorybookConfig } from "@storybook/nextjs-vite"
import tailwindcss from "@tailwindcss/vite"
import remarkGfm from "remark-gfm"

const config: StorybookConfig = {
  framework: { name: "@storybook/nextjs-vite", options: {} },
  // Sidebar order follows this list.
  stories: [
    "../docs/Introduction.mdx",
    "../.storybook/website/Home.stories.tsx",
    "../.storybook/website/Blog.stories.tsx",
    "../.storybook/website/Article.stories.tsx",
    "../.storybook/website/Industry.stories.tsx",
    "../.storybook/website/Pulse.stories.tsx",
    "../docs/Foundations.mdx",
    "../docs/ComponentSpecs.mdx",
    "../docs/Icons.mdx",
    "../docs/Changelog.mdx",
    "../docs/Roadmap.mdx",
    "../docs/InteractionSpecs.mdx",
    "../app/components/ui/*.stories.tsx",
    "../app/components/content/*.stories.tsx",
    "../app/components/sections/*.stories.tsx",
  ],
  addons: [
    {
      name: "@storybook/addon-docs",
      options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } },
    },
    "@storybook/addon-a11y",
    "@storybook/addon-links",
    "@storybook/addon-themes",
  ],
  staticDirs: ["../public", "./public"],
  // Toolbar "Live Preview" link (.storybook/manager.ts). Set
  // STORYBOOK_LIVE_PREVIEW_URL to the dev/staging site; falls back to the
  // project's NEXT_PUBLIC_SITE_URL, then to its default (lib/site.ts).
  env: (config) => ({
    ...config,
    STORYBOOK_LIVE_PREVIEW_URL:
      process.env.STORYBOOK_LIVE_PREVIEW_URL ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://beat.joinfost.io",
  }),
  viteFinal: async (config) => {
    // Inlined into the bundle (Storybook's `env` option is not applied to
    // NEXT_PUBLIC_* reads with this framework).
    config.define = {
      ...config.define,
      // The mock CMS in .storybook/mocks/cms.ts answers requests to this URL.
      "process.env.NEXT_PUBLIC_API_URL": JSON.stringify("https://cms.preview/api"),
      "process.env.NEXT_PUBLIC_SITE_URL": JSON.stringify("https://beat.joinfost.io"),
      // Public files resolve relative to the static build, wherever it is hosted.
      "process.env.NEXT_PUBLIC_ASSET_PREFIX": JSON.stringify("."),
    }
    config.plugins = [...(config.plugins ?? []), tailwindcss()]
    // Relative asset URLs so the static build works from any sub-path.
    config.base = "./"
    return config
  },
}

export default config
