import type { TryOut } from "./agents"

// Generated apps run in a sandboxed frame. They cannot reach this site, its cookies or the network.
const RULES = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:">`

const withHead = (html: string, extra: string) =>
  /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, (h) => h + extra) : html.replace(/<html[^>]*>/i, (h) => `${h}<head>${extra}</head>`)

export const forViewing = (html: string) => withHead(html, RULES)

/** Fills every field and presses every button, like an impatient visitor, and notes the errors. */
const ROBOT = `<script>(() => {
  const errors = [], note = (m) => { m = String(m).slice(0, 200); if (!errors.includes(m)) errors.push(m) };
  addEventListener('error', (e) => note(e.message || 'A file did not load'), true);
  addEventListener('unhandledrejection', (e) => note((e.reason && e.reason.message) || e.reason));
  window.alert = window.prompt = () => null; window.confirm = () => true;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  addEventListener('load', async () => {
    await wait(400);
    let fields = 0, buttons = 0;
    const fill = () => { for (const f of document.querySelectorAll('input,textarea,select')) {
      if (f.disabled || f.dataset.tried || !f.getClientRects().length) continue; f.dataset.tried = 1; fields++;
      if (f.type === 'checkbox' || f.type === 'radio') { f.click(); continue }
      if (f.tagName === 'SELECT') f.selectedIndex = f.options.length - 1;
      else { const v = { number: '3', date: '2027-01-15', time: '10:30', range: f.max || '50', color: '#336699', email: 'a@example.com', month: '2027-01' }[f.type] || 'Test entry'; try { f.value = v } catch {} }
      f.dispatchEvent(new Event('input', { bubbles: true })); f.dispatchEvent(new Event('change', { bubbles: true }));
    } };
    for (let turn = 0; turn < 3; turn++) {
      fill();
      for (const b of [...document.querySelectorAll('button,[role=button]')]) {
        if (buttons >= 40 || b.dataset.tried || b.disabled || !b.isConnected || !b.getClientRects().length) continue;
        b.dataset.tried = 1; buttons++; b.click(); await wait(25);
      }
    }
    await wait(300);
    parent.postMessage({ tryOut: { fields, buttons, errors: errors.slice(0, 8) } }, '*');
  });
})()</script>`

export function tryApp(html: string): Promise<TryOut> {
  return new Promise((resolve) => {
    const frame = document.createElement("iframe")
    frame.setAttribute("sandbox", "allow-scripts allow-forms")
    frame.setAttribute("aria-hidden", "true")
    frame.tabIndex = -1
    frame.style.cssText = "position:fixed;left:-2000px;top:0;width:1000px;height:800px;border:0"
    const done = (result: TryOut) => {
      clearTimeout(timer)
      removeEventListener("message", hear)
      frame.remove()
      resolve(result)
    }
    const hear = (e: MessageEvent) => {
      if (e.source === frame.contentWindow && e.data?.tryOut) done(e.data.tryOut)
    }
    const timer = setTimeout(
      () => done({ buttons: 0, fields: 0, errors: ["The app stopped responding while it was being used."] }),
      15_000,
    )
    addEventListener("message", hear)
    frame.srcdoc = withHead(html, RULES + ROBOT)
    document.body.append(frame)
  })
}
