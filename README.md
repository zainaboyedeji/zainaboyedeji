# Zainab Oyedeji — Portfolio

A personal portfolio highlighting Zainab's software engineering experience,
public health education, and focus on responsible health AI.

## Stack

- Next.js 16 with the App Router
- React 19 and TypeScript
- Tailwind CSS 4
- No backend or external service dependencies

## Requirements

- Node.js 20.9 or newer
- npm

## Getting started

Install dependencies and start the development server:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run typecheck` | Check TypeScript types |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |

## Project structure

- `app/page.tsx` — portfolio content and experience/certification data
- `app/components/navigation.tsx` — responsive navigation
- `app/globals.css` — Tailwind setup, theme, and global styles
- `app/layout.tsx` — root layout and page metadata

The portfolio is designed to deploy on platforms that support Next.js, such as
Vercel. The home page is statically rendered at build time.
