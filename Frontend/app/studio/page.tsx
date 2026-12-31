import type { Metadata } from "next"
import { Studio } from "@/components/studio/studio"

export const metadata: Metadata = {
  title: "Studio | InfinityAI",
  description: "Describe an app and watch five AI agents plan, build, test and fix it.",
}

export default function StudioPage() {
  return <Studio />
}
