"use client"

import { useEffect, useRef, useState } from "react"
import { AGENTS, cleanLikes, latestApp, MAX_ASK, type AgentId, type Change, type Work } from "@/lib/studio/agents"
import { forViewing, tryApp } from "@/lib/studio/try-out"
import css from "./studio.module.css"

interface Example {
  title: string
  work: Work
  seconds: Partial<Record<AgentId, number>>
  /** Changes that were asked for earlier and can be replayed without a key. */
  changes?: (Pick<Change, "ask" | "html" | "seconds"> & { like?: string })[]
}

const MEMORY = "infinityai-likes"

const IDEAS = [
  "Split a restaurant bill when everyone ate different things",
  "A timer that makes me take breaks while studying",
  "Keep track of who borrowed my books",
]
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`

async function askAgent(agent: AgentId | "change" | "learn", work: Work, more = {}) {
  const response = await fetch("/api/agent", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ agent, work, ...more }),
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error ?? "The server did not answer.")
  return data.result
}

export function Studio() {
  const [live, setLive] = useState<boolean>()
  const [examples, setExamples] = useState<Example[]>([])
  const [idea, setIdea] = useState("")
  const [work, setWork] = useState<Work>()
  const [now, setNow] = useState<AgentId>()
  const [seconds, setSeconds] = useState<Example["seconds"]>({})
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState("")
  const [view, setView] = useState<"app" | "first" | "code">("app")
  const [savedChanges, setSavedChanges] = useState<Example["changes"]>([])
  const [ask, setAsk] = useState("")
  const [changing, setChanging] = useState("")
  const [changeError, setChangeError] = useState("")
  const [likes, setLikes] = useState<string[]>([])
  const [offer, setOffer] = useState("")
  const run = useRef(0)
  const stage = useRef<HTMLElement>(null)

  useEffect(() => {
    fetch("/api/agent").then((r) => r.json()).then((d) => setLive(d.live)).catch(() => setLive(false))
    fetch("/studio/examples.json").then((r) => r.json()).then(setExamples).catch(() => {})
    try {
      setLikes(cleanLikes(JSON.parse(localStorage.getItem(MEMORY) ?? "[]")))
    } catch {} // Private windows can block storage. Then nothing is remembered.
    return () => void run.current++
  }, [])

  function keep(next: string[]) {
    const clean = cleanLikes(next)
    setLikes(clean)
    try {
      localStorage.setItem(MEMORY, JSON.stringify(clean))
    } catch {}
  }

  /** Runs the whole team. With an example, its saved answers are used and nothing is sent. */
  async function start(startWork: Work, example?: Example) {
    const id = ++run.current
    let w = { ...startWork }
    const times: Example["seconds"] = example ? {} : { ...seconds }
    setError("")
    setSaved(Boolean(example))
    setSavedChanges(example?.changes ?? (startWork.build ? savedChanges : []))
    setChanging("")
    setChangeError("")
    setOffer("")
    setView("app")
    setWork(w)
    setSeconds(times)
    window.scrollTo({ top: 0 })
    try {
      for (const { id: agent } of AGENTS) {
        if (w[agent]) continue
        if (agent === "fix" && !w.test?.problems.length && !w.tryOut?.errors.length) break
        setNow(agent)
        const began = Date.now()
        if (agent === "test" && !w.tryOut) {
          w = { ...w, tryOut: await tryApp(w.build!) }
          if (run.current !== id) return
          setWork(w)
        }
        const answer = example ? (await wait(1600), example.work[agent]) : await askAgent(agent, w)
        if (run.current !== id) return
        w = { ...w, [agent]: answer }
        if (agent === "fix") w.tryOutAfter = await tryApp(w.fix!)
        if (run.current !== id) return
        times[agent] = example?.seconds[agent] ?? Math.round((Date.now() - began) / 1000)
        setWork(w)
        setSeconds({ ...times })
      }
    } catch (e) {
      if (run.current === id) setError(e instanceof Error ? e.message : "Something went wrong.")
    }
    if (run.current === id) setNow(undefined)
  }

  /** Lets the engineer change the finished app, then uses it again. One more try if the change broke something. */
  async function change(text: string) {
    if (!work || changing || !text) return
    const id = ++run.current
    const savedChange = savedChanges?.find((c) => c.ask === text)
    const began = Date.now()
    setChanging(text)
    setChangeError("")
    setOffer("")
    try {
      // The notes of the other agents are not needed, so they are not sent.
      const base: Work = { idea: work.idea, design: work.design, build: latestApp(work) }
      let html: string = savedChange ? (await wait(1600), savedChange.html) : await askAgent("change", base, { ask: text })
      if (run.current !== id) return
      let tryOut = await tryApp(html)
      if (tryOut.errors.length && !savedChange && run.current === id) {
        html = await askAgent("change", { ...base, build: html }, { ask: text, errors: tryOut.errors })
        if (run.current !== id) return
        tryOut = await tryApp(html)
      }
      if (run.current !== id) return
      const seconds = savedChange?.seconds ?? Math.round((Date.now() - began) / 1000)
      setWork({ ...work, changes: [...(work.changes ?? []), { ask: text, html, tryOut, seconds }] })
      setAsk("")
      setView("app")
      // On a phone the app is above the form, out of sight.
      stage.current?.scrollIntoView({ block: "nearest" })
      // Only a suggestion. Nothing is remembered until the person agrees.
      const learn = savedChange ? Promise.resolve(savedChange.like ?? "") : askAgent("learn", { idea: work.idea, likes }, { ask: text })
      learn.then((like) => run.current === id && like && !likes.includes(like) && setOffer(like)).catch(() => {})
    } catch (e) {
      if (run.current === id) setChangeError(e instanceof Error ? e.message : "Something went wrong.")
    }
    if (run.current === id) setChanging("")
  }

  function undo() {
    setWork((w) => w && { ...w, changes: w.changes?.slice(0, -1) })
    setView("app")
    setOffer("")
  }

  function leave() {
    run.current++
    setWork(undefined)
    setNow(undefined)
    setSeconds({})
    setError("")
    setChanging("")
    setChangeError("")
    setAsk("")
    setOffer("")
  }

  if (!work)
    return (
      <main className={css.start}>
        <h1>Describe an app. Five agents build it.</h1>
        <p className={css.lede}>
          A lead, a product manager, a designer, an engineer and a tester each do their part. You get one working page you
          can use and download.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (idea.trim() && live) start({ idea: idea.trim(), likes })
          }}
        >
          <label htmlFor="idea">Your idea</label>
          <textarea
            id="idea"
            rows={3}
            maxLength={600}
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="An app that…"
          />
          <div className={css.row}>
            <button className={css.primary} disabled={!idea.trim() || !live}>
              Build it
            </button>
            {live === false && <p>New builds are off here because this copy has no AI key. The saved builds below work.</p>}
          </div>
        </form>
        {live && (
          <div className={css.ideas}>
            {IDEAS.map((i) => (
              <button key={i} type="button" onClick={() => setIdea(i)}>
                {i}
              </button>
            ))}
          </div>
        )}
        {likes.length > 0 && (
          <section className={css.likes}>
            <h2>What the team knows about you</h2>
            <p>New builds follow this. It is kept in this browser only.</p>
            <ul>
              {likes.map((l) => (
                <li key={l}>
                  {l}
                  <button type="button" aria-label={`Forget: ${l}`} onClick={() => keep(likes.filter((x) => x !== l))}>
                    Forget
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
        {examples.length > 0 && (
          <section className={css.examples}>
            <h2>Watch a saved build</h2>
            <ul>
              {examples.map((x) => (
                <li key={x.title}>
                  <button type="button" onClick={() => start({ idea: x.work.idea }, x)}>
                    <strong>{x.title}</strong>
                    <span>{x.work.idea}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    )

  const app = latestApp(work)
  const changes = work.changes ?? []
  const before = changes.length ? latestApp({ ...work, changes: changes.slice(0, -1) }) : work.fix && work.build
  const shown = view === "first" ? before : app
  const ready = savedChanges?.filter((c) => c.ask !== changing && !changes.some((done) => done.ask === c.ask)) ?? []
  const done = !now && !error
  const file = `${(work.lead?.name ?? "app").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.html`

  return (
    <main className={css.room}>
      <section className={css.team} aria-label="The team">
        <button type="button" className={css.back} onClick={leave}>
          New idea
        </button>
        <h1>{work.idea}</h1>
        {saved && <p className={css.saved}>Saved build. The answers were made earlier with Claude. The app and its test run now.</p>}
        {!!work.likes?.length && <p className={css.saved}>Following what you like: {work.likes.join(" · ")}</p>}
        <ol aria-live="polite">
          {AGENTS.map((a) => {
            const isDone = Boolean(work[a.id])
            const skipped = done && !isDone
            return (
              <li key={a.id} data-agent={a.id} data-state={isDone ? "done" : now === a.id ? "now" : skipped ? "skipped" : "next"}>
                <div className={css.who}>
                  <strong>{a.name}</strong>
                  {seconds[a.id] !== undefined && <span>{seconds[a.id]} s</span>}
                </div>
                {!isDone && <p className={css.job}>{skipped ? "Nothing to fix" : a.job}</p>}
                <Result agent={a.id} work={work} />
              </li>
            )
          })}
          {changes.map((c, i) => (
            <li key={i} data-state="done">
              <div className={css.who}>
                <strong>Your change</strong>
                <span>{c.seconds} s</span>
              </div>
              <p>{c.ask}</p>
              <p className={css.job}>
                Used the app again: {c.tryOut.errors.length ? plural(c.tryOut.errors.length, "error") : "no errors"}
              </p>
              {i === changes.length - 1 && !changing && (
                <button type="button" className={css.undo} onClick={undo}>
                  Undo
                </button>
              )}
            </li>
          ))}
          {changing && (
            <li data-state="now">
              <div className={css.who}>
                <strong>Your change</strong>
              </div>
              <p>{changing}</p>
              <p className={css.job}>The engineer is changing the app</p>
            </li>
          )}
        </ol>
        {offer && (
          <div className={css.offer} role="status">
            <p>Remember this for your next app?</p>
            <p>
              <b>{offer}</b>
            </p>
            <div>
              <button
                type="button"
                className={css.primary}
                onClick={() => {
                  keep([...likes, offer])
                  setOffer("")
                }}
              >
                Remember
              </button>
              <button type="button" className={css.undo} onClick={() => setOffer("")}>
                No
              </button>
            </div>
          </div>
        )}
        {done && app && (live || ready.length > 0) && (
          <form
            className={css.change}
            onSubmit={(e) => {
              e.preventDefault()
              change(ask.trim())
            }}
          >
            {live ? (
              <>
                <label htmlFor="ask">Ask for a change</label>
                <textarea
                  id="ask"
                  rows={2}
                  maxLength={MAX_ASK}
                  value={ask}
                  disabled={Boolean(changing)}
                  onChange={(e) => setAsk(e.target.value)}
                  placeholder="Add a button that…"
                />
              </>
            ) : (
              <p>Ask for a change</p>
            )}
            {ready.map((c) => (
              <button key={c.ask} type="button" className={css.idea} disabled={Boolean(changing)} onClick={() => change(c.ask)}>
                {c.ask}
              </button>
            ))}
            {changeError && (
              <p className={css.problem} role="alert">
                {changeError}
              </p>
            )}
            {live && (
              <button className={css.primary} disabled={!ask.trim() || Boolean(changing)}>
                {changing ? "Changing" : "Change it"}
              </button>
            )}
          </form>
        )}
        {error && (
          <div className={css.error} role="alert">
            <p>{error}</p>
            <button type="button" onClick={() => start(work)}>
              Continue from here
            </button>
          </div>
        )}
      </section>

      <section className={css.stage} aria-label="The app" ref={stage}>
        {app ? (
          <>
            <div className={css.bar}>
              <div role="group" aria-label="What to show">
                <button type="button" aria-pressed={view === "app"} onClick={() => setView("app")}>
                  App
                </button>
                {before && (
                  <button type="button" aria-pressed={view === "first"} onClick={() => setView("first")}>
                    {changes.length ? "Before the change" : "Before the fix"}
                  </button>
                )}
                <button type="button" aria-pressed={view === "code"} onClick={() => setView("code")}>
                  Code
                </button>
              </div>
              <a href={`data:text/html;charset=utf-8,${encodeURIComponent(app)}`} download={file}>
                Download
              </a>
            </div>
            {view === "code" ? (
              <pre tabIndex={0}>{app}</pre>
            ) : (
              <iframe
                key={view + (work.fix ? "2" : "1") + changes.length}
                title={work.lead?.name ?? "The app"}
                sandbox="allow-scripts allow-forms"
                style={{ background: work.design?.colors.background ?? "#fff" }}
                srcDoc={forViewing(shown!)}
              />
            )}
          </>
        ) : (
          <Sketch work={work} />
        )}
      </section>
    </main>
  )
}

function Result({ agent, work }: { agent: AgentId; work: Work }) {
  if (agent === "lead" && work.lead)
    return (
      <p>
        <b>{work.lead.name}.</b> {work.lead.pitch}
      </p>
    )
  if (agent === "product" && work.product)
    return (
      <ul>
        {work.product.features.map((f) => (
          <li key={f.title} title={f.detail}>
            {f.title}
          </li>
        ))}
      </ul>
    )
  if (agent === "design" && work.design)
    return (
      <>
        <p>{work.design.idea}</p>
        <div className={css.colors}>
          {Object.entries(work.design.colors).map(([name, color]) => (
            <i key={name} title={`${name} ${color}`} style={{ background: color }} />
          ))}
        </div>
      </>
    )
  if (agent === "build" && work.build) return <p>Wrote {work.build.split("\n").length} lines</p>
  if (agent === "test" && (work.tryOut || work.test))
    return (
      <>
        {work.tryOut && (
          <p>
            Filled {plural(work.tryOut.fields, "field")}, pressed {plural(work.tryOut.buttons, "button")}, saw{" "}
            {work.tryOut.errors.length ? plural(work.tryOut.errors.length, "error") : "no errors"}
          </p>
        )}
        {work.test && (
          <ul className={css.checks}>
            {work.test.checks.map((c) => (
              <li key={c.feature} data-pass={c.pass} title={c.note}>
                {c.feature}: {c.pass ? "works" : "has a problem"}
              </li>
            ))}
          </ul>
        )}
        {work.test?.problems.map((p) => (
          <p key={p} className={css.problem}>
            {p}
          </p>
        ))}
      </>
    )
  if (agent === "fix" && work.fix)
    return (
      <p>
        Sent a new version for {plural(work.test?.problems.length ?? 0, "problem")}.
        {work.tryOutAfter &&
          ` Used it again: ${work.tryOutAfter.errors.length ? plural(work.tryOutAfter.errors.length, "error") : "no errors"}.`}
      </p>
    )
  return null
}

/** The designer's plan drawn as a rough screen until the real app is ready. */
function Sketch({ work }: { work: Work }) {
  const d = work.design
  if (!d) return <p className={css.empty}>The app will appear here.</p>
  return (
    <div className={css.sketch} style={{ background: d.colors.background, color: d.colors.text }}>
      <p>The designer&apos;s plan</p>
      {d.parts.map((p) => (
        <div key={p.name} style={{ background: d.colors.surface, borderColor: d.colors.accent }}>
          <strong>{p.name}</strong>
          <span>{p.holds}</span>
        </div>
      ))}
    </div>
  )
}
