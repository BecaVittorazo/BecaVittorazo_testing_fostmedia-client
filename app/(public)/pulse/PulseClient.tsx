"use client"
import handleSearch from "@/utils/searchActions"
import { AskAssistant } from "../../components/sections/AskAssistant"

export default function PulseClient() {
  return (
    <AskAssistant
      mode="quotes"
      accent="pulse"
      title="Ask the conference anything"
      intro="An AI assistant trained on every talk, transcript and session across all FOST events. Every answer cites its source."
      action={handleSearch as never}
    />
  )
}
