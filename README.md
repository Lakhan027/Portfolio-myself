# Lakhan Sharma — Portfolio

Personal developer portfolio built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Includes an AI chat assistant (Gemini), a working contact form (Resend), dark/light mode, Hindi/English i18n, and a blog.

---

## Prerequisites

Make sure these are installed before you begin:

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)
- A code editor (VS Code recommended)

---

## Installation

**1. Clone the repository**

```bash
git clone https://github.com/your-username/portfolio.git
cd portfolio
```

**2. Install dependencies**

```bash
npm install
```

**3. Create the environment file**

Create a file named `.env.local` in the project root and add the following keys:

```env
# AI Chat (Google Gemini)
GEMINI_API_KEY=your_gemini_api_key_here

# Contact Form (Resend)
RESEND_API_KEY=your_resend_api_key_here
RESEND_FROM=onboarding@resend.dev
CONTACT_EMAIL=your_email@example.com
```

See the [Environment Variables](#environment-variables) section below for how to get each key.

**4. Start the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | Yes | Google Gemini API key for the AI chat widget |
| `RESEND_API_KEY` | Yes | Resend API key for the contact form emails |
| `RESEND_FROM` | No | Sender email address (default: `onboarding@resend.dev`) |
| `CONTACT_EMAIL` | Yes | Your email — contact form submissions are delivered here |

### How to get each key

**GEMINI_API_KEY**
1. Go to [aistudio.google.com](https://aistudio.google.com/)
2. Sign in with your Google account
3. Click **Get API key** → **Create API key**
4. Copy the key and paste it as `GEMINI_API_KEY`

**RESEND_API_KEY**
1. Sign up at [resend.com](https://resend.com/) (free — 3,000 emails/month)
2. Go to **API Keys** → **Create API Key**
3. Copy the key and paste it as `RESEND_API_KEY`
4. Set `CONTACT_EMAIL` to the same email you used to register on Resend (free plan restriction)

---

## Customizing Your Content

All personal content lives in `src/lib/data/` and `src/lib/gemini.ts`. Edit these files to make the portfolio your own.

### Personal information — `src/lib/data/personal.ts`

```ts
export const personalInfo = {
  name: 'Your Name',
  title: 'Full Stack Engineer',
  email: 'your@email.com',
  phone: '+91 00000 00000',
  location: 'City, State, Country',
  linkedin: 'https://linkedin.com/in/your-profile',
  github: 'https://github.com/your-username',
  nationality: 'Indian',
  dob: 'January 1, 2000',
  languages: ['English', 'Hindi'],
  currentCompany: 'Your Company',
};
```

### Work experience — `src/lib/data/experience.ts`

Add or remove jobs by editing the array. Each entry looks like:

```ts
{
  id: 1,
  company: 'Company Name',
  role: 'Your Role',
  location: 'City, Country',
  period: 'Jan 2024 – Present',
  current: true,
  description: 'What you did here.',
  stack: ['React', 'Node.js', 'PostgreSQL'],
  highlights: ['Achievement 1', 'Achievement 2'],
}
```

### Projects — `src/lib/data/projects.ts`

```ts
{
  id: 1,
  title: 'Project Name',
  description: 'What this project does.',
  stack: ['Next.js', 'TypeScript'],
  github: 'https://github.com/you/project',
  live: 'https://project.com',
  featured: true,
}
```

### Skills — `src/lib/data/skills.ts`

Organized by category. Add or remove skills from any category array.

### Services — `src/lib/data/services.ts`

The four service cards. Edit `title`, `description`, and `items` (bullet points).

### Stats — `src/lib/data/stats.ts`

The numbers shown in the hero section (years of experience, users served, etc.).

### AI chat context — `src/lib/gemini.ts`

Update `LAKHAN_CONTEXT` with your own name, title, experience, and skills so the AI answers correctly about you.

---

## Blog Posts

Blog posts are Markdown files located in `src/content/posts/`. Create a new `.md` file with this frontmatter:

```markdown
---
title: "Your Post Title"
date: "2024-01-15"
excerpt: "A short description shown on the blog listing."
tags: ["Next.js", "React"]
---

Your post content here...
```

---

## Translations

The portfolio supports **English** and **Hindi**. Translation files are in the `messages/` folder:

- `messages/en.json` — English
- `messages/hi.json` — Hindi

Update section titles, labels, and UI text in these files. The hero subtitle and navigation labels are all translated here.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

---

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com/) and import your repository
3. Add your environment variables in **Project Settings → Environment Variables**
4. Deploy — Vercel handles the rest automatically

### Other platforms (Render, Railway, etc.)

```bash
npm run build
npm run start
```

Set the environment variables on your platform and expose port `3000`.

---

## Project Structure

```
src/
├── app/                  # Next.js App Router pages and API routes
│   ├── [locale]/         # Locale-aware pages (en/hi)
│   └── api/              # API routes (chat, contact)
├── components/
│   ├── layout/           # Header, Footer, Nav
│   ├── sections/         # Page sections (Hero, Skills, Projects…)
│   ├── chat/             # AI chat widget
│   └── ui/               # Reusable UI components
├── lib/
│   ├── data/             # All your personal content (edit these!)
│   ├── gemini.ts         # AI chat logic and context
│   ├── mail.ts           # Contact form email sending
│   └── validations.ts    # Zod schemas
├── content/
│   └── posts/            # Blog posts (Markdown files)
└── messages/             # i18n translation files (en.json, hi.json)
```

---

## Tech Stack

- **Framework** — Next.js 15 (App Router)
- **Language** — TypeScript
- **Styling** — Tailwind CSS
- **Animations** — Framer Motion
- **i18n** — next-intl (English + Hindi)
- **Forms** — React Hook Form + Zod
- **Email** — Resend
- **AI Chat** — Google Gemini
- **Icons** — Lucide React
- **Theme** — next-themes (dark/light)
