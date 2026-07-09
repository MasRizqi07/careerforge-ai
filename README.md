# CareerForge AI 🚀

> **Enterprise-grade AI-powered Resume Optimization & ATS Simulator.**

CareerForge AI is a high-performance web application designed to help job seekers analyze, optimize, and audit their resumes against specific job descriptions. By parsing resumes and simulating Applicant Tracking System (ATS) parsing algorithms via OpenAI, the platform delivers surgical, actionable feedback to guarantee higher interview rates.

---

## ⚡ Tech Stack & Architecture

- **Frontend Framework:** [Next.js 16](https://nextjs.org/) (App Router, Server Actions, Server Components)
- **UI & State Library:** [React 19](https://react.dev/)
- **Database & Authentication:** [Supabase](https://supabase.com/) via `@supabase/ssr` (Cookie-based session management, Row Level Security)
- **Styling & Theme:** [Tailwind CSS v3](https://tailwindcss.com/) with an unified design system built on **OKLCH** color spaces (see [Design.md](file:///d:/MY%20CODE/ANTIGRAVITY/careerforge-ai/Design.md))
- **Component Primitives:** [@base-ui/react](https://base-ui.com/) & [shadcn/ui](https://ui.shadcn.com/)
- **AI Engine:** [OpenAI API](https://openai.com/) (Resume keyword extraction, syntactic parsing, match rating)
- **Test Runner:** [Vitest](https://vitest.dev/) (Unit and integration testing with DOM support via `jsdom`)

---

## 🛠️ Getting Started

### Prerequisites

Ensure you have **Node.js** (v18.x or v20.x recommended) and **npm** installed.

### Installation

1. **Clone the Repository:**
   ```bash
   git clone <repository-url>
   cd careerforge-ai
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Copy the example environment variables file and fill in your Supabase and OpenAI API keys:
   ```bash
   cp .env.local.example .env.local
   ```
   Modify [`.env.local`](file:///d:/MY%20CODE/ANTIGRAVITY/careerforge-ai/.env.local) to include your actual API keys:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   OPENAI_API_KEY=your-openai-api-key
   ```

4. **Run the Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) with your browser to view the application.

5. **Run the Test Suite:**
   To run unit and integration tests via Vitest:
   ```bash
   npm run test
   ```

6. **Format & Linting:**
   ```bash
   npm run lint
   ```

---

## 📂 Project Structure

The project follows a standard Next.js App Router structure under the [`src`](file:///d:/MY%20CODE/ANTIGRAVITY/careerforge-ai/src) directory:

```plaintext
careerforge-ai/
├── src/
│   ├── app/                    # Next.js App Router Pages and API Handlers
│   │   ├── auth/
│   │   │   └── callback/       # Supabase OAuth/Authentication callback route
│   │   ├── dashboard/          # Protected resume analysis dashboard
│   │   ├── login/              # Login & authentication screen
│   │   ├── globals.css         # Global stylesheets & design tokens
│   │   ├── layout.tsx          # Root HTML/Body wrapper and fonts
│   │   └── page.tsx            # Landing/Marketing page
│   ├── components/             # Reusable React components
│   │   └── ui/                 # Atomic UI primitives (Buttons, Inputs, etc.)
│   ├── lib/                    # Shared libraries and utility wrappers
│   │   └── utils.ts            # Tailwind CSS class merging helper
│   ├── utils/                  # Project utility helper scripts
│   │   └── supabase/           # Supabase SSR server, client, and middleware hooks
│   │       ├── client.ts       # Browser-side Supabase client
│   │       ├── middleware.ts   # Edge/Routing Session Middleware
│   │       └── server.ts       # Server-side Supabase client
│   └── middleware.ts           # App routing protection middleware
├── public/                     # Static assets (images, icons)
├── tailwind.config.js          # Tailwind CSS style configuration
├── tsconfig.json               # strict TypeScript configurations
├── vitest.config.ts            # Test suite setup configuration
└── vitest.setup.ts             # Vitest mocks (e.g. Supabase client mocks)
```

---

## 💻 Developer Workflow & Standards

To maintain clean and audit-ready code, follow these principles:

1. **State Isolation:**
   - Prefer **React Server Components (RSC)** for data-fetching and initial loading.
   - Use Client Components (`"use client"`) only when user interactivity (state, handlers, animations) is required.

2. **Supabase Instantiation:**
   - **Server Components & Actions:** Always import `createClient` from `@/utils/supabase/server`.
   - **Client Components:** Import `createClient` from `@/utils/supabase/client`.
   - **Middleware:** Use the specialized client from `@/utils/supabase/middleware`.

3. **Styling and Tokens:**
   - Do not write raw colors (e.g. `bg-[#121212]`). Use Tailwind classes tied to variables defined in [`globals.css`](file:///d:/MY%20CODE/ANTIGRAVITY/careerforge-ai/src/app/globals.css) (e.g., `bg-background`, `text-foreground`, `border-border`).
   - Standard transitions should use `transition-all duration-200 ease-in-out` or equivalents.

4. **Testing Strategy:**
   - When adding new business logic or utility scripts, create matching test files under a `.test.ts` suffix.
   - Mock all network boundaries (Supabase, OpenAI) in [`vitest.setup.ts`](file:///d:/MY%20CODE/ANTIGRAVITY/careerforge-ai/vitest.setup.ts).

For a detailed analysis of the underlying systems, schemas, and AI pipeline, refer to the [Design.md](file:///d:/MY%20CODE/ANTIGRAVITY/careerforge-ai/Design.md) document.
