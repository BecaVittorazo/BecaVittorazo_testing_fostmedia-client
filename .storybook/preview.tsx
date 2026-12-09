import type { Preview } from "@storybook/nextjs-vite"
import { withThemeByDataAttribute } from "@storybook/addon-themes"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { useState } from "react"
import { installCmsMock } from "./mocks/cms"
import { withSiteNavigation } from "./website/navigation"
import "../app/globals.css"

installCmsMock()

const preview: Preview = {
  parameters: {
    layout: "padded",
    nextjs: { appDirectory: true },
    backgrounds: { disable: true },
    controls: { expanded: true },
    a11y: { test: "todo" },
    options: {
    },
  },
  decorators: [
    withSiteNavigation,
    (Story) => {
      // Fresh cache per story so every story shows real loading behaviour.
      const [client] = useState(
        () => new QueryClient({ defaultOptions: { queries: { retry: false, staleTime: 60_000 } } }),
      )
      return (
        <QueryClientProvider client={client}>
          <Story />
        </QueryClientProvider>
      )
    },
    withThemeByDataAttribute({
      themes: { Light: "light", Dark: "dark" },
      defaultTheme: "Light",
      attributeName: "data-theme",
      parentSelector: "html",
    }),
  ],
}

export default preview
