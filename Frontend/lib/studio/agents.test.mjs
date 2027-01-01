import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { AGENTS, latestApp, promptFor, promptForChange, readAnswer } from "./agents.ts"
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
test("every saved build is complete", () => {
  for (const { work } of JSON.parse(readFileSync(new URL("../../public/studio/examples.json", import.meta.url))))
    for (const { id } of AGENTS) if (id !== "fix" || work.test.problems.length) assert.ok(work[id], id)
})
