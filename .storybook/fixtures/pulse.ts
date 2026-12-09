import type { Quote, State } from "@/app/components/sections/AskAssistant"

/**
 * Real answers captured from the live Pulse search on 7 Dec 2026 ("MCP best
 * practices"). The live API needs a server-side secret, so the preview plays
 * these back for any question instead of calling it.
 */
export const SAMPLE_QUOTES: Quote[] = [
  {
    quote:
      "Target broad applicability that multiple MCP clients use. I think this is really going to go and depend on the type of MCP server that you're building. If you think about why you have applications, you have applications to formalise your business process. They're not there to act as credit. If you're providing a data product, by all means, build your services to context. If you're providing it as a way to run processes, think about it as building MCP servers to take action. And you only need to provide the context for the decisions that action can be taken. Do not build a single MCP server that does everything it's a bit of an anti-pattern.",
    firstName: "Keith",
    lastName: "Guttridge",
    role: "Vice President, Analyst",
    company: "Gartner",
    conference: "Apidays Amsterdam 2026",
  },
  {
    quote:
      "So you need to test for different use cases. You need to provide samples for people to use. You also want to build in consistencies. If you're building multiple MCP servers for your product you need to have the same folder structure, programming languages all of these consistencies that are needed to basically build something at scale.",
    firstName: "Roy",
    lastName: "Dirks",
    role: "Principal Product Manager",
    company: "IMB",
    conference: "Apidays New York 2026",
  },
  {
    quote:
      "If you have APIs that need to be rewritten, I would design an MCP server for use cases. If you have 40 parameters and they're all required, then it's gonna be hard to get a large language model to collect all 40 parameters based on a single prompt. So it also depends on the complexity of those APIs.",
    firstName: "Roy",
    lastName: "Dirks",
    role: "Principal Product Manager",
    company: "IMB",
    conference: "Apidays New York 2026",
  },
]

export const sampleAction = async (_prev: State, form: FormData): Promise<State> => {
  await new Promise((r) => setTimeout(r, 1500))
  return { query: String(form.get("question") ?? ""), results: { answer: SAMPLE_QUOTES } }
}

