"use client"
import { handleReportSearch } from "@/utils/searchActions"
import { AskAssistant } from "../../components/sections/AskAssistant"

export default function ApieconomyClient() {
  return (
    <AskAssistant
      mode="markdown"
      title="Ask the report anything"
      intro="An AI assistant trained on the FOST API Economy research reports."
      action={handleReportSearch as never}
    />
  )
}
