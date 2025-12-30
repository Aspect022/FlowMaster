# InfinityAI Frontend

This directory contains the frontend application for InfinityAI (FlowMaster), built with **Next.js 16**, **React 19**, and **Tailwind CSS 4**.

## 🚀 Getting Started

### Prerequisites

- **Node.js** 20.x or higher
- **pnpm** (recommended) or npm
- **Google API Key** (for Gemini AI features)

### Installation

1.  **Navigate to the frontend directory:**

    ```bash
    cd Frontend
    ```

2.  **Install dependencies:**

    ```bash
    pnpm install
    # or
    npm install
    ```

3.  **Configure Environment Variables:**

    Copy the example environment file:
    ```bash
    cp .env.example .env.local
    ```

    Open `.env.local` and add your keys:
    ```env
    GOOGLE_API_KEY=your_google_api_key_here
    NEXT_PUBLIC_API_URL=http://localhost:8000 # Optional: for backend connection
    ```

4.  **Run the development server:**

    ```bash
    pnpm dev
    # or
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📦 Deployment

### Deploy on Vercel (Recommended)

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

1.  Push your code to a GitHub repository.
2.  Import your project into Vercel.
3.  **Root Directory:** Select `Frontend` as your root directory.
4.  **Environment Variables:** Add your `GOOGLE_API_KEY` in the Vercel dashboard.
5.  Click **Deploy**.

The `vercel.json` file in this directory handles the specific configuration needed for deployment.

## 🛠️ Tech Stack

-   **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
-   **UI Components**: [Radix UI](https://www.radix-ui.com/)
-   **Animations**: [Framer Motion](https://www.framer.com/motion/) & [GSAP](https://greensock.com/gsap/)
-   **AI Integration**: [Google Gemini](https://deepmind.google/technologies/gemini/)

## 📂 Project Structure

-   `/app`: App Router pages and layouts
-   `/components`: Reusable UI components
-   `/lib`: Utility functions and configuration
-   `/hooks`: Custom React hooks
-   `/public`: Static assets

## 🤝 Contributing

Please read [CONTRIBUTING.md](../CONTRIBUTING.md) for details on our code of conduct, and the process for submitting pull requests.
