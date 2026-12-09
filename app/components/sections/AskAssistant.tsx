"use client";
import { useActionState, useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import {
  Document,
  Image,
  PDFDownloadLink,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import { Button, Spinner, StateMessage, TextField, buttonClasses } from "../ui";

export type Quote = {
  quote: string;
  firstName: string;
  lastName: string | null;
  conference: string;
  role: string;
  company: string;
};

export type State = {
  query: string;
  results: { answer?: Quote[] | string } | unknown[];
};
type Action = (prev: State, formData: FormData) => Promise<State>;

const LOADING_MESSAGES = [
  "Searching the archive",
  "Finding speakers",
  "Collecting quotes",
];

function RotatingMessage() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(
      () => setI((n) => (n + 1) % LOADING_MESSAGES.length),
      2000,
    );
    return () => clearInterval(t);
  }, []);
  return <p className="text-body-lg text-fg-muted">{LOADING_MESSAGES[i]}…</p>;
}

const pdfStyles = StyleSheet.create({
  page: { backgroundColor: "#0b0f1c", color: "#ffffff", padding: 20 },
  box: {
    backgroundColor: "#161a29",
    padding: 10,
    borderRadius: 5,
    border: "1px solid #a18eff",
    marginBottom: 10,
  },
  meta: { color: "#b2b2b2", fontSize: 10, marginTop: 6 },
});

function QuotesPdf({ quotes }: { quotes: Quote[] }) {
  return (
    <Document>
      <Page size="A4" style={pdfStyles.page}>
        <Image
          src={`${window.location.origin}/logo_fost.png`}
          style={{ width: 120, height: 40, marginBottom: 20 }}
        />
        {quotes.map((q, i) => (
          <View key={i} style={pdfStyles.box}>
            <Text>{q.quote}</Text>
            <Text style={pdfStyles.meta}>
              {q.firstName}{" "}
              {q.lastName && q.lastName !== "Unknown" ? q.lastName : ""} ·{" "}
              {q.role} at {q.company} · {q.conference}
            </Text>
          </View>
        ))}
      </Page>
    </Document>
  );
}

/** Quote icon from the Tech Pulse mockup: a square in the label colour with the
 *  quote marks cut out in the page background colour. */
function QuoteIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" className="shrink-0">
      <rect width="18" height="18" rx="1" fill="currentColor" />
      <path
        transform="translate(3.496 18.289)"
        fill="var(--color-canvas)"
        d="M6.767-12.885h3.317V-10.5A8.024,8.024,0,0,1,9.83-8.233,3.49,3.49,0,0,1,8.886-6.74,4.806,4.806,0,0,1,7.144-5.7L6.5-7.076A2.787,2.787,0,0,0,7.918-8a2.661,2.661,0,0,0,.443-1.57H6.767Zm-5.572,0H4.512V-10.5a8.205,8.205,0,0,1-.248,2.267A3.439,3.439,0,0,1,3.325-6.74,4.792,4.792,0,0,1,1.572-5.7L.923-7.076A2.756,2.756,0,0,0,2.351-8,2.749,2.749,0,0,0,2.8-9.567H1.194Z"
      />
    </svg>
  )
}

/**
 * One speaker quote (Pulse answer box), same as the live site: a purple outline
 * (1px trace, no fill change), the quote in the main text colour (white in dark
 * mode), then the speaker on two grey lines: name, and "role at company - event".
 */
export function QuoteCard({ quote }: { quote: Quote }) {
  const last =
    quote.lastName && quote.lastName !== "Unknown" ? quote.lastName : "";
  const roleAt = [quote.role, quote.company].filter(Boolean).join(" at ");
  const meta = [roleAt, quote.conference].filter(Boolean).join(" - ");
  return (
    <figure className="rounded-card border border-accent-pulse bg-surface p-card">
      <blockquote className="text-body-lg font-medium text-fg">
        {quote.quote}
      </blockquote>
      <figcaption className="mt-stack flex flex-col gap-1 text-left text-body-lg not-italic text-fg-muted">
        <span>
          {quote.firstName} {last}
        </span>
        {meta && <span>{meta}</span>}
      </figcaption>
    </figure>
  );
}

type AskAssistantProps = {
  title: string;
  intro: string;
  action: Action;
  /** quotes: Pulse returns speaker quotes; markdown: reports return a written answer. */
  mode: "quotes" | "markdown";
  /** Main colour of the page: orange (default) or Pulse purple. */
  accent?: "brand" | "pulse";
  /** Start with an answer already shown (Storybook / previews). */
  initialState?: State;
};

/** Shared UI for /pulse and /apieconomy (two near-identical copies before). */
export function AskAssistant({
  title,
  intro,
  action,
  mode,
  accent = "brand",
  initialState,
}: AskAssistantProps) {
  const [state, dispatch, isPending] = useActionState(
    action,
    initialState ?? { query: "", results: [] },
  );
  const isPulse = accent === "pulse";
  const buttonVariant = isPulse ? "pulse" : "primary";
  const answer = (state.results as { answer?: Quote[] | string })?.answer;
  const quotes = mode === "quotes" && Array.isArray(answer) ? answer : [];
  const markdown =
    mode === "markdown" && typeof answer === "string" ? answer : "";
  const asked = state.query !== "";

  return (
    <div className={isPulse ? "bg-pulse-canvas dark:bg-transparent" : undefined}>
      <div className="container-page pt-block pb-section">
        <h1 className="mb-stack text-h1 font-bold text-fg md:text-display">
          {title}
        </h1>
        <p className="max-w-2xl text-body-lg text-fg-muted">{intro}</p>

        <form
          action={dispatch}
          className="mt-block flex flex-col gap-stack sm:flex-row sm:items-end"
        >
          <TextField
            label="Your question"
            hideLabel
            name="question"
          accent={accent}
            required
            defaultValue={state.query}
            placeholder="e.g. What did speakers say about agent reliability?"
          />
          <Button
            type="submit"
            variant={buttonVariant}
            disabled={isPending}
            className="h-12 shrink-0"
          >
            {isPending ? "Searching…" : "Ask →"}
          </Button>
        </form>

        <div aria-live="polite" className="mt-block">
          {isPending && (
            <div className="flex flex-col items-center gap-stack py-card">
              <Spinner label="Searching" />
              <RotatingMessage />
            </div>
          )}

          {!isPending && asked && !quotes.length && !markdown && (
            <StateMessage
              kind="empty"
              title="No answers found for this question"
            >
              Try rephrasing it, or ask about a specific topic or speaker.
            </StateMessage>
          )}

          {!isPending && quotes.length > 0 && (
            <>
              <h2
                className={`mb-stack flex items-center gap-inline text-body font-semibold uppercase tracking-wider ${isPulse ? "text-pulse-to dark:text-accent-pulse" : "text-brand-text"}`}
              >
              <QuoteIcon />
                Quotes
              </h2>
              <div className="flex flex-col gap-grid">
                {quotes.map((q, i) => (
                  <QuoteCard key={i} quote={q} />
                ))}
              </div>
              <PDFDownloadLink
                document={<QuotesPdf quotes={quotes} />}
                fileName="FostPulseQuotes.pdf"
                className={
                  buttonClasses({
                    variant: isPulse ? "pulse" : "outline",
                    size: "md",
                  }) + " mt-block"
                }
              >
                {({ loading }) =>
                  loading ? "Preparing PDF…" : "Download PDF →"
                }
              </PDFDownloadLink>
            </>
          )}

          {!isPending && markdown && (
            <div className="prose-answer rounded-card bg-surface p-card shadow-card text-fg">
              <ReactMarkdown>{markdown}</ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
