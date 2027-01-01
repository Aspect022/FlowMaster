import { AGENTS, cleanLikes, latestApp, MAX_ASK, promptFor, promptForChange, promptForLearning, readAnswer, type AgentId, type Work } from "@/lib/studio/agents"

export const maxDuration = 120

// Any service with the OpenAI chat format works. Gemini is the default.
const URL_BASE = process.env.AI_BASE_URL || "https://generativelanguage.googleapis.com/v1beta/openai"
const KEY = process.env.AI_API_KEY || process.env.GEMINI_API_KEY
const MODEL = process.env.AI_MODEL || "gemini-helium"

// A small limit per visitor, so one person cannot use up the key. It resets when the server restarts.
const HOUR = 3_600_000
const LIMIT = 24
const calls = new Map<string, number[]>()
function allowed(who: string) {
  const now = Date.now()
  const recent = (calls.get(who) ?? []).filter((t) => now - t < HOUR)
  if (recent.length >= LIMIT) return false
  calls.set(who, [...recent, now])
  if (calls.size > 5000) calls.clear()
  return true
}

/** Tells the page if new builds are possible here. */
export async function GET() {
  return Response.json({ live: Boolean(KEY) })
}

export async function POST(request: Request) {
  if (!KEY) return Response.json({ error: "New builds need an AI key, and this copy does not have one." }, { status: 503 })

  const body = await request.text()
  if (body.length > 200_000) return Response.json({ error: "That is too much text." }, { status: 413 })
  let agent: AgentId | "change" | "learn", work: Work, ask: string, errors: unknown
  try {
    ;({ agent, work, ask, errors } = JSON.parse(body))
  } catch {
    return Response.json({ error: "The request could not be read." }, { status: 400 })
  }
  if ((agent !== "change" && agent !== "learn" && !AGENTS.some((a) => a.id === agent)) || typeof work?.idea !== "string" || !work.idea.trim() || work.idea.length > 600)
    return Response.json({ error: "Describe your idea in up to 600 characters." }, { status: 400 })
  if (agent === "change" && (typeof ask !== "string" || !ask.trim() || ask.length > MAX_ASK || !latestApp(work)))
    return Response.json({ error: `Describe the change in up to ${MAX_ASK} characters.` }, { status: 400 })
  if (agent === "learn" && (typeof ask !== "string" || !ask.trim() || ask.length > MAX_ASK))
    return Response.json({ error: "There is no change to learn from." }, { status: 400 })
  work.likes = cleanLikes(work.likes)
  if (!allowed(request.headers.get("x-forwarded-for")?.split(",")[0] ?? "local"))
    return Response.json({ error: "You have reached the limit for this hour. Try again later." }, { status: 429 })

  const { system, user, html } =
    agent === "change"
      ? promptForChange(work, ask, Array.isArray(errors) ? errors.slice(0, 8).map(String) : [])
      : agent === "learn"
        ? promptForLearning(ask, work.likes)
        : promptFor(agent, work)
  let reason = ""
  // One more try if the answer is cut off or has the wrong shape.
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(`${URL_BASE}/chat/completions`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${KEY}` },
        body: JSON.stringify({
          model: MODEL,
          messages: [
            { role: "system", content: system },
            { role: "user", content: user },
          ],
          ...(!process.env.AI_BASE_URL && { reasoning_effort: html ? "low" : "minimal" }),
          max_tokens: html ? 16_000 : 2_000,
          ...(!html && { response_format: { type: "json_object" } }),
        }),
      })
      if (response.status === 429) return Response.json({ error: "The AI service is busy. Wait a minute and try again." }, { status: 429 })
      if (!response.ok) throw new Error(`AI service answered ${response.status}`)
      const data = await response.json()
      return Response.json({ result: readAnswer(agent, data.choices?.[0]?.message?.content ?? "") })
    } catch (e) {
      reason = e instanceof Error ? e.message : String(e)
      console.error(`[agent ${agent}]`, reason)
    }
  }
  return Response.json({ error: "The agent could not finish its part. Try again." }, { status: 502 })
}
