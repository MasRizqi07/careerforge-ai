# CareerForge AI - System & Design Architecture

This document outlines the architecture, design system, data model, AI pipelines, and security mechanisms of the CareerForge AI platform. It serves as the single source of truth for developing, analyzing, and auditing the codebase.

---

## 🗺️ System Architecture

CareerForge AI utilizes a modern hybrid architecture built on Next.js 16 (React 19) and Supabase (BaaS). The separation between client, server-side execution, storage, and AI processing is detailed below.

### Architectural Blueprint

```mermaid
sequenceDiagram
    autonumber
    actor User as Client (Browser)
    participant NextJS as Next.js Server (RSC & Server Actions)
    participant Supabase as Supabase (Auth, DB & Storage)
    participant OpenAI as OpenAI API (LLM)

    User->>NextJS: Access Landing Page / Login
    NextJS->>Supabase: Validate Session Cookie (Middleware)
    Supabase-->>NextJS: Session Active
    NextJS-->>User: Render Dashboard

    User->>NextJS: Upload PDF Resume & Job Description Text
    Note over NextJS: Parse PDF binary and extract raw text contents

    NextJS->>Supabase: Save Raw Resume & Job Description
    Supabase-->>NextJS: Return database record IDs

    NextJS->>OpenAI: Send extracted text + job description (Prompt Engineering)
    OpenAI-->>NextJS: Return structured JSON analysis payload

    NextJS->>Supabase: Save analysis details (scores, keyword gaps, improvements)
    Supabase-->>NextJS: Acknowledge save

    NextJS-->>User: Render real-time ATS feedback and insights
```

### Server vs. Client Boundary Rules

- **Server-Side Operations (RSCs, Server Actions, Route Handlers):**
  - Parsing PDF resumes (prevents client bundle bloat).
  - Executing network calls to the OpenAI API (secures API keys).
  - Writing/reading database tables (direct queries using authenticated Supabase instances).
- **Client-Side Operations (RSCs with `"use client"` directive):**
  - State management for file uploads, drop zones, text input fields.
  - Interactive dashboards, charts showing score progression, and toggling history.
  - Execution of micro-animations and animations.

---

## 🎨 Design System & Visual Aesthetics

The project design focuses on a premium, dark-mode-first aesthetic (utilizing OKLCH color spaces in CSS variables) to provide a visually stunning, immersive developer and user experience.

### Color System (OKLCH Tokens)

Defined in [`globals.css`](file:///d:/MY%20CODE/ANTIGRAVITY/careerforge-ai/src/app/globals.css), colors adapt automatically to dark mode classes:

| Token Name | Light Mode Value | Dark Mode Value | Semantic Purpose |
| :--- | :--- | :--- | :--- |
| `--background` | `oklch(1 0 0)` | `oklch(0.145 0 0)` | Base viewport color |
| `--foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` | Primary text readability |
| `--primary` | `oklch(0.205 0 0)` | `oklch(0.922 0 0)` | CTA, active indicators |
| `--muted-foreground`| `oklch(0.556 0 0)` | `oklch(0.708 0 0)` | Helper texts, subtitles |
| `--border` | `oklch(0.922 0 0)` | `oklch(1 0 0 / 10%)`| Thin borders, separators |
| `--destructive` | `oklch(0.577 0.245 27.32)` | `oklch(0.704 0.191 22.21)`| Errors, alerts, danger states |

### Typography

- **Font Family:** `Geist Sans` (sans-serif) for high-precision text sizing.
- **Font Weight Hierarchy:**
  - `font-bold` (`700`) for headers (H1-H3).
  - `font-medium` (`500`) for navigation, form labels, buttons.
  - `font-normal` (`400`) for descriptive copy.

### Micro-Animations & Interactivity

To feel responsive and alive:
- **Hover effects:** Buttons translate upwards slightly and glow using CSS transitions: `transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:shadow-lg`.
- **Active state:** Subtle scale down on click: `active:scale-[0.98]`.
- **Loading states:** Shimmer background effects for skeleton load templates.

---

## 🤖 AI Analysis & Parsing Pipeline

The pipeline is split into three functional layers: PDF extraction, LLM prompt orchestration, and score algorithms.

```plaintext
[PDF File Upload] ──> [Text Extractor Engine] ──> [Prompt Compiler] ──> [OpenAI LLM] ──> [JSON Schema Validator] ──> [DB Persistence]
```

### 1. PDF Extraction
The file is processed in memory. Utilizing lightweight PDF parsing utilities, text content is extracted sequentially by line, stripping any unreadable non-UTF-8 characters before sending to the processing queues.

### 2. Prompt Engineering Schema
To guarantee structural reliability, OpenAI is called using JSON schema enforcement:

```json
{
  "overallMatchScore": 78,
  "matchedKeywords": ["Next.js", "TypeScript", "Tailwind CSS"],
  "missingKeywords": ["GraphQL", "Vitest", "Row Level Security"],
  "structuralRating": {
    "contactInfo": "Good",
    "workHistory": "Detailed but lacks numeric metrics",
    "education": "Good"
  },
  "suggestedRephrasing": [
    {
      "original": "Worked on Next.js projects.",
      "replacement": "Architected high-scale web apps using Next.js 16, resulting in a 30% reduction in page load times.",
      "impact": "Introduces concrete metrics and business-oriented outcomes."
    }
  ]
}
```

### 3. Match Scoring Algorithm
The match score is calculated as a composite metric:
- **Keyword Density & Gap Weight (50%):** Percentage of critical target keywords present in the resume.
- **Structural Integrity (20%):** Completeness of essential sections (contact information, history, education, skills).
- **Semantics Match (30%):** LLM-calculated relevance score of previous positions relative to the target role's duties.

---

## 🗄️ Database Schema & Security (Supabase)

Supabase PostgreSQL manages user sessions, profiles, raw inputs, and analysis history.

### Database Schema Definition

#### `profiles` Table
Stores extended user profile metadata linking directly to Supabase Auth (`auth.users`).

```sql
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

#### `resumes` Table
Maintains historical records of uploaded files and their parsed textual summaries.

```sql
CREATE TABLE public.resumes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    file_name TEXT NOT NULL,
    storage_path TEXT NOT NULL, -- Path pointer to Supabase Storage Bucket
    extracted_text TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

#### `analyses` Table
Stores the results of AI resume optimizations.

```sql
CREATE TABLE public.analyses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    resume_id UUID NOT NULL REFERENCES public.resumes(id) ON DELETE CASCADE,
    job_title TEXT NOT NULL,
    job_description TEXT NOT NULL,
    score INTEGER NOT NULL CHECK (score >= 0 AND score <= 100),
    feedback JSONB NOT NULL, -- Holds the complete structured JSON analysis response
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

### Row Level Security (RLS) Policies

To protect candidate PII, strict RLS is enforced at the database level:

```sql
-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resumes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analyses ENABLE ROW LEVEL SECURITY;

-- Profiles Policies
CREATE POLICY "Users can view their own profile only"
ON public.profiles FOR SELECT
USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile only"
ON public.profiles FOR UPDATE
USING (auth.uid() = id);

-- Resumes Policies
CREATE POLICY "Users can select their own resumes only"
ON public.resumes FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own resumes only"
ON public.resumes FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Analyses Policies
CREATE POLICY "Users can select their own analyses only"
ON public.analyses FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own analyses only"
ON public.analyses FOR INSERT
WITH CHECK (auth.uid() = user_id);
```

---

## 🔒 Security, Compliance & Safety

1. **Authentication:**
   - Handled exclusively via Supabase OAuth (Google Provider) using PKCE flow.
   - Session tokens are stored in secure, `HttpOnly`, `SameSite=Lax` cookies, protecting against Cross-Site Scripting (XSS) and Session Hijacking.
2. **Personal Data Privacy:**
   - Raw resumes are saved in private Supabase Storage Buckets. Storage files are accessible only via authenticated, time-limited signed URLs.
3. **API Rate Limiting:**
   - Strict rate-limiting on the `/dashboard` analysis trigger page limits API consumption to 5 calls per minute per authenticated user to prevent OpenAI API abuse.

---

## 🔍 Development Audit & Review Checklist

This checklist ensures code remains audit-ready and aligns with optimal coding standards.

### Code Quality & Patterns
- [ ] No direct client-side DB updates; mutations go through Next.js Server Actions or dedicated API Route Handlers.
- [ ] All database schemas and queries use lowercase names and strict type parameters mapped via auto-generated types.
- [ ] Mocks exist in [`vitest.setup.ts`](file:///d:/MY%20CODE/ANTIGRAVITY/careerforge-ai/vitest.setup.ts) for any external services or clients.

### Accessibility (a11y)
- [ ] Form controls are wrapped in native `<label>` elements or possess corresponding `aria-label` tags.
- [ ] Keyboard navigation is fully supported (focus boundaries, tab-index ordering).
- [ ] Color contrast passes WCAG AA requirements (using high-contrast shades of grey and pure white/black accents).

### Security
- [ ] Row Level Security (RLS) is active on every database table.
- [ ] No production secrets or service role keys are exposed in client bundles (no `NEXT_PUBLIC_` prefix for secrets).
- [ ] Uploaded files are validated for MIME type (`application/pdf` only) and file size (max 5MB).

### Performance
- [ ] Core Web Vitals targets: Largest Contentful Paint (LCP) under 2.5s, First Input Delay (FID) under 100ms.
- [ ] Images and fonts optimized using `next/image` and `next/font` local bundling.
- [ ] Avoid importing heavy dependencies inside React Server Components.
