# InfinityAI (FlowMaster) 🚀

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Next.js](https://img.shields.io/badge/Next.js-16.0-black?logo=next.js)
![Python](https://img.shields.io/badge/Python-3.11-3776AB?logo=python)

**AI-Powered Multi-Agent Product Development System**

**InfinityAI** is an autonomous platform that simulates an entire engineering organization through specialized AI agents. Transform product ideas into complete deliverables including requirements documents, wireframes, functional code, and test reports—all in a single session.

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Architecture](#-architecture)
- [Getting Started](#-getting-started)
- [Deployment](#-deployment)
- [Documentation](#-documentation)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 Overview

Traditional product development requires coordinating multiple teams across design, engineering, and QA. InfinityAI orchestrates a team of specialized AI agents (CEO, Product Manager, Engineers, Designers, QA) that collaboratively produce complete product deliverables autonomously, reducing development cycles from **weeks to hours**.

### The Team

| Agent | Role | Responsibility |
|-------|------|----------------|
| **CEO** | Strategy | Defines product vision, target market, and success metrics. |
| **PM** | Requirements | Creates comprehensive Product Requirements Documents (PRDs). |
| **Designer** | UI/UX | Generates visual wireframes and data-driven user flows. |
| **Frontend** | Engineering | Writes production-ready Next.js/React code. |
| **Backend** | Engineering | Develops scalable FastAPI endpoints and logic. |
| **QA** | Testing | Writes automated test suites and validation scripts. |
| **Critic** | Review | Provides constructive feedback on all artifacts. |

---

## ✨ Key Features

-   **🎤 Multimodal Input**: Describe ideas via text, voice, or upload sketches.
-   **🤖 Hierarchical Orchestration**: Agents delegate tasks and collaborate efficiently.
-   **📊 Real-time Visualization**: Watch the agents "think" and work in a live workflow view.
-   **📦 Complete Deliverables**: Get PRDs, Code, Wireframes, and Tests in one go.
-   **🧠 Memory System**: Agents remember past context and improve over time (Vector DB).
-   **🔄 Iterative Refinement**: Built-in review loops to polish outputs before finalization.

---

## 🏗️ Architecture

The system consists of a **Next.js 16** frontend and a **FastAPI** backend, powered by **Google Gemini** LLMs.

```mermaid
graph TD
    User[User] -->|Input Idea| Frontend[Next.js Frontend]
    Frontend -->|API Request| Backend[FastAPI Backend]
    Backend -->|Orchestrate| Orchestra[FlowMaster Crew]
    Orchestra -->|Delegate| CEO[CEO Agent]
    Orchestra -->|Delegate| PM[PM Agent]
    Orchestra -->|Delegate| Devs[Dev Agents]
    Devs -->|Generate| Code[Code Artifacts]
    PM -->|Generate| PRD[PRD Document]
    Backend -->|Store/Retrieve| Chroma[ChromaDB (Memory)]
    Backend -->|LLM Calls| Gemini[Google Gemini API]
```

---

## 🚀 Getting Started

### Prerequisites

-   **Node.js** 20+
-   **Python** 3.11+
-   **Google API Key** (for LLM access)

### Frontend Setup

1.  Navigate to `Frontend/`:
    ```bash
    cd Frontend
    pnpm install
    ```
2.  Setup Environment:
    ```bash
    cp .env.example .env.local
    # Edit .env.local with your keys
    ```
3.  Run Dev Server:
    ```bash
    pnpm dev
    ```

### Backend Setup

1.  Navigate to `Backend/`:
    ```bash
    cd Backend
    python -m venv venv
    source venv/bin/activate  # or .\venv\Scripts\activate on Windows
    pip install -r ../requirements.txt
    ```
2.  Setup Environment:
    Create `.env` file with `GOOGLE_API_KEY`.
3.  Run Server:
    ```bash
    python main.py
    ```

---

## 🚢 Deployment

### ⚡ Frontend (Vercel)

The frontend is optimized for deployment on [Vercel](https://vercel.com).

1.  Fork this repository.
2.  Import the project to Vercel.
3.  Set the **Root Directory** to `Frontend`.
4.  Add your `GOOGLE_API_KEY` to the Environment Variables.
5.  Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyour-username%2FSoloPrenturner&env=GOOGLE_API_KEY&root-directory=Frontend)

### 🔙 Backend (Cloud Run / Render)

The backend can be containerized using the provided `Dockerfile` (in `Backend/`) and deployed to services like Google Cloud Run, Render, or Railway.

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
