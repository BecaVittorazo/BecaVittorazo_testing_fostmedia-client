import { QueryClient } from "@tanstack/react-query"

// Server-side QueryClient for prefetching. staleTime matches app/providers.tsx
// so hydrated data isn't immediately refetched on the client.
export default function getServerQueryClient() {
  return new QueryClient({
    defaultOptions: { queries: { staleTime: 60 * 1000 } },
  })
}
