import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = { title: "How it works | InfinityAI" }

const STEPS = [
  ["Project lead", "Turns your sentence into a short brief: the name, who it is for and the one thing it must do well."],
  ["Product manager", "Picks the four features that matter most and writes down what is left out."],
  ["Designer", "Chooses the look, four colors and the parts of the screen."],
  ["Engineer", "Writes the app as one page with its styles and code inside."],
  ["Browser", "Fills the fields and presses the buttons in a sealed frame, and notes every error. No AI in this step."],
  ["Tester", "Reads the code and those errors, and checks each feature the product manager asked for."],
  ["Engineer again", "Fixes the problems. If there are none, this step is skipped."],
  ["You", "Ask for changes. If you agree, the team remembers what you like, such as a dark background, for your next app."],
]

export default function LearnPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 pb-24 pt-32">
      <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">How InfinityAI works</h1>
      <p className="mt-4 max-w-prose text-lg text-text-secondary">
        Each agent is a separate request to the AI model. It gets the work of the agents before it and hands its own to the
        next one.
      </p>
      <video
        className="mt-10 aspect-video w-full rounded-2xl border border-white/15 bg-black"
        controls
        preload="none"
        poster="https://jayeshrl.vercel.app/demos/infinityai.webp"
        src="https://jayeshrl.vercel.app/demos/infinityai.mp4"
      />
      <ol className="mt-14 divide-y divide-white/10">
        {STEPS.map(([who, what]) => (
          <li key={who} className="grid gap-1 py-5 md:grid-cols-[200px_1fr] md:gap-6">
            <strong className="text-lg text-white">{who}</strong>
            <span className="text-lg text-text-secondary">{what}</span>
          </li>
        ))}
      </ol>
      <h2 className="mt-14 text-2xl font-bold text-white">What it does not do</h2>
      <p className="mt-3 max-w-prose text-lg text-text-secondary">
        It builds small one-page apps. They have no server, no accounts and no database, and what you type into them is gone
        when you close them. AI can still miss a bug, so try the app yourself before you rely on it.
      </p>
      <Link href="/studio" className="mt-8 inline-block rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-950">
        Open the studio
      </Link>
    </main>
  )
}
