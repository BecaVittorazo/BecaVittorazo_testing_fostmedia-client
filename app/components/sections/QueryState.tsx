import type { ReactNode } from "react"
import { StateMessage } from "../ui"

type QueryStateProps<T> = {
  data: T[] | undefined
  isPending: boolean
  isError: boolean
  /** Shown while loading: usually skeleton cards with the final layout. */
  loading: ReactNode
  emptyTitle?: string
  errorTitle?: string
  children: (data: T[]) => ReactNode
}

/** Consistent loading / error / empty handling for every data-driven section. */
export function QueryState<T>({
  data,
  isPending,
  isError,
  loading,
  emptyTitle = "Nothing here yet",
  errorTitle = "We couldn't load this section",
  children,
}: QueryStateProps<T>) {
  if (isPending) return <>{loading}</>
  if (isError)
    return (
      <StateMessage kind="error" title={errorTitle}>
        Please refresh the page or try again in a few minutes.
      </StateMessage>
    )
  if (!data?.length) return <StateMessage kind="empty" title={emptyTitle} />
  return <>{children(data)}</>
}
