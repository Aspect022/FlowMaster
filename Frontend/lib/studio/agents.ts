// What each agent is asked to do. Every agent is a separate AI call that reads the work before it.

export type AgentId = "lead" | "product" | "design" | "build" | "test" | "fix"

export interface Brief {
  name: string
  pitch: string
  who: string
  goal: string
}
export interface Plan {
  features: { title: string; detail: string }[]
  later: string[]
}
export interface Design {
  idea: string
  colors: { background: string; surface: string; text: string; accent: string }
  parts: { name: string; holds: string }[]
}
/** What happened when the browser really used the app. */
export interface TryOut {
  buttons: number
  fields: number
  errors: string[]
}
export interface Review {
  checks: { feature: string; pass: boolean; note: string }[]
  problems: string[]
}

/** Something the person asked for after the app was finished. */
export interface Change {
  ask: string
  html: string
  tryOut: TryOut
  seconds: number
}

export interface Work {
  idea: string
  lead?: Brief
  product?: Plan
  design?: Design
  build?: string
  test?: Review
  fix?: string
  tryOut?: TryOut
  tryOutAfter?: TryOut
  changes?: Change[]
  /** What the person likes, learned from earlier apps and approved by them. */
  likes?: string[]
}

export const MAX_LIKES = 12
export const MAX_LIKE = 160

/** Keeps only usable preferences. They come from the browser, so they are not trusted. */
export const cleanLikes = (likes: unknown): string[] =>
  Array.isArray(likes)
    ? [...new Set(likes.filter((l): l is string => typeof l === "string").map((l) => l.trim().slice(0, MAX_LIKE)))].filter(Boolean).slice(0, MAX_LIKES)
    : []

/** The newest version of the app. */
export const latestApp = (work: Work) => work.changes?.at(-1)?.html ?? work.fix ?? work.build

export const AGENTS: { id: AgentId; name: string; job: string }[] = [
  { id: "lead", name: "Project lead", job: "Decides what the product is" },
  { id: "product", name: "Product manager", job: "Picks the features" },
  { id: "design", name: "Designer", job: "Plans the screen and colors" },
  { id: "build", name: "Engineer", job: "Writes the app" },
  { id: "test", name: "Tester", job: "Uses the app and checks each feature" },
  { id: "fix", name: "Engineer", job: "Fixes what the tester found" },
]

const APP_RULES = `Write one complete HTML file with its CSS and JavaScript inside.
- It must really work: every button and field does what it says.
- Use plain JavaScript. No libraries, no links to other files, no fonts or images from the internet.
- Keep data in memory. localStorage, cookies and network requests are blocked and throw errors.
- Start with a little realistic sample data so the app does not look empty.
- It must look good and work from 360 to 1200 pixels wide, with readable contrast and visible keyboard focus.
- Do not use alert, confirm or prompt.
- Keep it under 350 lines.
Answer with the HTML only, starting with <!doctype html>.`

const json = (shape: string) => `Answer with one JSON object only, in this shape: ${shape}. Use short, plain sentences.`

export function promptFor(agent: AgentId, work: Work): { system: string; user: string; html: boolean } {
  const before = [
    `The idea: ${work.idea}`,
    work.lead && `Brief from the project lead:\n${JSON.stringify(work.lead)}`,
    work.product && `Features from the product manager:\n${JSON.stringify(work.product)}`,
    work.design && `Plan from the designer:\n${JSON.stringify(work.design)}`,
    (agent === "design" || agent === "build" || agent === "fix") &&
      work.likes?.length &&
      `What this person liked in earlier apps. Follow it unless the idea says otherwise:\n${work.likes.map((l) => `- ${l}`).join("\n")}`,
  ]
    .filter(Boolean)
    .join("\n\n")

  switch (agent) {
    case "lead":
      return {
        html: false,
        user: before,
        system: `You lead a small product team. Turn the idea into a brief for an app that fits on one screen. ${json(
          '{"name": "one or two words", "pitch": "one sentence", "who": "who it is for", "goal": "the one thing it must do well"}',
        )}`,
      }
    case "product":
      return {
        html: false,
        user: before,
        system: `You are the product manager. Choose the 4 features that matter most for a first version. Each one must be possible in a single page without a server, and a tester must be able to check it. The page cannot save anything after it is closed or reloaded, so do not promise that. ${json(
          '{"features": [{"title": "2 to 5 words", "detail": "what the person can do"}], "later": ["up to 3 things left out on purpose"]}',
        )}`,
      }
    case "design":
      return {
        html: false,
        user: before,
        system: `You are the designer. Plan one screen with a look that fits this product and not a generic dashboard. Choose colors with strong contrast. ${json(
          '{"idea": "the look in one sentence", "colors": {"background": "#hex", "surface": "#hex", "text": "#hex", "accent": "#hex"}, "parts": [{"name": "part of the screen, top to bottom", "holds": "what is in it"}]}',
        )}`,
      }
    case "build":
      return { html: true, user: before, system: `You are the engineer. Build the app from the brief, features and design below.\n${APP_RULES}` }
    case "test":
      return {
        html: false,
        user: `${before}\n\nA browser opened the app, filled ${work.tryOut?.fields ?? 0} fields and pressed ${work.tryOut?.buttons ?? 0} buttons. Errors it reported: ${
          work.tryOut?.errors.length ? work.tryOut.errors.join(" | ") : "none"
        }\n\nThe app:\n${work.build}`,
        system: `You are the tester. Read the code closely and check every feature the product manager asked for. Follow what happens when each control is used, with empty fields, repeated use and small screens. Report only problems you can point to in the code. Every browser error is a problem. ${json(
          '{"checks": [{"feature": "title from the product manager", "pass": true, "note": "what you saw"}], "problems": ["what is wrong and where, most serious first, at most 5"]}',
        )}`,
      }
    case "fix":
      return {
        html: true,
        user: `${before}\n\nProblems from the tester:\n${[...(work.test?.problems ?? []), ...(work.tryOut?.errors ?? [])].map((p) => `- ${p}`).join("\n")}\n\nThe app now:\n${work.build}`,
        system: `You are the engineer. Fix every problem the tester found and keep everything that works.\n${APP_RULES}`,
      }
  }
}

export const MAX_ASK = 400

/** Asks the engineer to change the finished app. `errors` is what the browser reported about a first try. */
export function promptForChange(work: Work, ask: string, errors: string[] = []): { system: string; user: string; html: boolean } {
  return {
    html: true,
    user: [
      `The idea: ${work.idea}`,
      work.design && `Plan from the designer:\n${JSON.stringify(work.design)}`,
      `The app now:\n${latestApp(work)}`,
      `The person using the app asks for this change: ${ask}`,
      errors.length > 0 && `The change is already in, but the browser reports these errors. Fix them:\n${errors.map((e) => `- ${e}`).join("\n")}`,
    ]
      .filter(Boolean)
      .join("\n\n"),
    system: `You are the engineer. Make the change the person asks for. Keep everything else working and looking as it does now.\n${APP_RULES}`,
  }
}

/** Asks what a change says about the person's taste. Most changes are about one app only, and then the answer is empty. */
export function promptForLearning(ask: string, likes: string[] = []): { system: string; user: string; html: boolean } {
  return {
    html: false,
    user: `The person asked for this change to an app: ${ask}\n\nAlready known about them:\n${likes.map((l) => `- ${l}`).join("\n") || "nothing"}`,
    system: `You keep notes on how a person likes their apps to look and work. Decide if the change would also be welcome in a completely different app. If so, write it as one general wish, without the topic of this app. If it only makes sense here, or is already known, answer with an empty text. ${json(
      '{"like": "one wish in at most 12 words, or empty"}',
    )}`,
  }
}

/** Turns the model's answer into data, or throws if it has the wrong shape. */
export function readAnswer(agent: AgentId | "change" | "learn", text: string): unknown {
  if (agent === "build" || agent === "fix" || agent === "change") {
    const start = text.search(/<!doctype html|<html/i)
    const end = text.toLowerCase().lastIndexOf("</html>")
    if (start < 0 || end < 0) throw new Error("The engineer's answer was cut off.")
    return text.slice(start, end + 7)
  }
  const data = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1))
  if (agent === "learn") return typeof data.like === "string" ? data.like.trim().slice(0, MAX_LIKE) : ""
  const ok = {
    lead: () => data.name && data.pitch && data.goal,
    product: () => Array.isArray(data.features) && data.features.length > 0,
    design: () => data.colors && Array.isArray(data.parts),
    test: () => Array.isArray(data.checks) && Array.isArray(data.problems),
  }[agent]
  if (!ok()) throw new Error("The answer was missing some parts.")
  return data
}
