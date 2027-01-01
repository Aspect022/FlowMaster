import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { AGENTS, cleanLikes, latestApp, promptFor, promptForChange, promptForLearning, readAnswer } from "./agents.ts"
import { forViewing } from "./try-out.ts"

const page = "<!doctype html><html><head><title>A</title></head><body>Hi</body></html>"

test("takes the page out of a fenced answer", () => {
  assert.equal(readAnswer("build", "Here it is:\n```html\n" + page + "\n```"), page)
})
test("refuses a page that was cut off", () => {
  assert.throws(() => readAnswer("build", page.slice(0, 40)), /cut off/)
})
test("refuses an answer without the needed parts", () => {
  assert.throws(() => readAnswer("lead", '{"name": "A"}'))
  assert.throws(() => readAnswer("product", '{"features": []}'))
  assert.equal(readAnswer("test", 'ok {"checks": [], "problems": []}').problems.length, 0)
})
test("the tester sees the code and the browser errors", () => {
  const { user } = promptFor("test", { idea: "x", build: page, tryOut: { fields: 2, buttons: 3, errors: ["total is not defined"] } })
  assert.ok(user.includes(page) && user.includes("total is not defined") && user.includes("pressed 3"))
})
test("generated pages cannot reach the network", () => {
  for (const html of [page, "<!doctype html><html><body></body></html>"]) assert.match(forViewing(html), /<head><meta[^>]+default-src 'none'/)
})
test("a change starts from the newest version", () => {
  const work = { idea: "x", build: "first", fix: "second" }
  assert.equal(latestApp(work), "second")
  const { user } = promptForChange({ ...work, changes: [{ html: "third" }] }, "make it blue", ["total is not defined"])
  assert.ok(user.includes("third") && !user.includes("second"))
  assert.ok(user.includes("make it blue") && user.includes("total is not defined"))
  assert.equal(readAnswer("change", page), page)
})
test("every saved change is a complete page", () => {
  for (const { changes } of JSON.parse(readFileSync(new URL("../../public/studio/examples.json", import.meta.url))))
    for (const { ask, html } of changes ?? []) assert.ok(ask && readAnswer("change", html) === html)
})
test("the designer and the engineer follow what the person likes, the lead does not need it", () => {
  const work = { idea: "x", build: page, likes: ["Large numbers"] }
  for (const id of ["design", "build", "fix"]) assert.ok(promptFor(id, work).user.includes("- Large numbers"), id)
  assert.ok(!promptFor("lead", work).user.includes("Large numbers"))
  assert.ok(!promptFor("build", { ...work, likes: [] }).user.includes("earlier apps"))
})
test("only short, different texts are remembered", () => {
  assert.deepEqual(cleanLikes(["a", " a ", "", 3, null, "b"]), ["a", "b"])
  assert.deepEqual(cleanLikes("a"), [])
  assert.equal(cleanLikes(["x".repeat(500)])[0].length, 160)
  assert.equal(cleanLikes(Array.from({ length: 30 }, (_, i) => `wish ${i}`)).length, 12)
  assert.equal(readAnswer("learn", '{"like": " Large text "}'), "Large text")
  assert.equal(readAnswer("learn", '{"like": ""}'), "")
  assert.ok(promptForLearning("bigger", ["Dark colors"]).user.includes("- Dark colors"))
})
test("every saved build is complete", () => {
  for (const { work } of JSON.parse(readFileSync(new URL("../../public/studio/examples.json", import.meta.url))))
    for (const { id } of AGENTS) if (id !== "fix" || work.test.problems.length) assert.ok(work[id], id)
})
