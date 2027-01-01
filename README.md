# InfinityAI (FlowMaster) 🚀

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Next.js](https://img.shields.io/badge/Next.js-16.0-black?logo=next.js)
![Python](https://img.shields.io/badge/Python-3.11-3776AB?logo=python)

**Write one sentence. Five AI agents plan, design, write, test and fix a small web app.**

[![Watch the demo](Docs/cover.webp)](https://github.com/Aspect022/FlowMaster/releases/tag/demo-video)

[Try it](https://flow-master-six.vercel.app/studio) · [Watch the demo](https://github.com/Aspect022/FlowMaster/releases/tag/demo-video)

## What it does

| Step | Who | What happens |
|---|---|---|
| 1 | Project lead | Turns your sentence into a short brief |
| 2 | Product manager | Picks the four features that matter most |
| 3 | Designer | Chooses the look, the colors and the parts of the screen |
| 4 | Engineer | Writes the app as one HTML page |
| 5 | Your browser | Fills the fields and presses the buttons in a sealed frame, and notes every error (no AI) |
| 6 | Tester | Reads the code and those errors, and checks each feature |
| 7 | Engineer | Fixes the problems. Skipped if there are none |

Each agent is a separate request that gets the work of the agents before it. You can compare the app before and after the
fix, read its code and download it.

When the app is done, ask for changes in your own words, as often as you like. The engineer changes the app, and the
browser uses it again. If the change causes errors, the engineer gets one more try. You can undo each change.

After a change, the team asks if it should remember something about your taste, such as "Dark background". If you agree, the
designer and the engineer follow it in your next app. You can see the list on the first page and remove anything from it. It
is kept in your browser only.

The studio also has three saved builds that play without an AI key. Their answers were made earlier with Claude; the app
and its browser test run live.

## Limits

- It builds small one-page apps: no server, accounts or database, and nothing is kept after a reload.
- AI can still miss a bug. Try the app before you rely on it.
- The hourly limit per visitor is kept in memory, so it resets when the server restarts.

## How it is made

- `Frontend/lib/studio/agents.ts`: what each agent is asked, and the check on its answer
- `Frontend/lib/studio/try-out.ts`: the sealed frame and the robot that uses the app
- `Frontend/app/api/agent/route.ts`: one request to the AI model (Gemini by default)
- `Frontend/components/studio/`: the page

The first version, a simulated workflow with sample wireframes, is still in `Frontend/app/workflow` and `Backend/`. The
studio does not use it.

## Run it

```bash
cd Frontend
npm install
cp .env.example .env.local   # add GEMINI_API_KEY for new builds
npm run dev                  # http://localhost:3000/studio
npm test
```

## 🚢 Deployment

### ⚡ Frontend (Vercel)

The frontend is optimized for deployment on [Vercel](https://vercel.com).

1.  Fork this repository.
2.  Import the project to Vercel.
3.  Set the **Root Directory** to `Frontend`.
4.  Add your `GEMINI_API_KEY` to the Environment Variables.
5.  Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FAspect022%2FFlowMaster&env=GEMINI_API_KEY&root-directory=Frontend)

---

## 📚 Documentation

-   **[Contributing Guidelines](CONTRIBUTING.md)** - How to help build InfinityAI.
-   **[Code of Conduct](CODE_OF_CONDUCT.md)** - Our community standards.
-   **[Security Policy](SECURITY.md)** - Reporting vulnerabilities.
-   **[Changelog](CHANGELOG.md)** - Version history.
-   **[Frontend Docs](Frontend/README.md)** - Specific frontend documentation.

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details on how to get started.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Made with ❤️ by the InfinityAI Team**
