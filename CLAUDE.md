# LifeOS

A personal life-management dashboard. The owner is learning Claude Code, so explain decisions in beginner-friendly language.

## Progress and decisions
Read this first, and keep it up to date as work is finished:
@PROGRESS.md

## Current scope
Homepage with five cards: Fitness, Gaming, Career Development, Job, Habits.
The Career Development card opens its own page at `/career-development`, with career goals, current courses and freelance projects.
Pages are connected with React Router in `src/App.tsx`. A card becomes a link when its category has a `path`.
Goals, activities and progress are sample content in `src/data/categories.ts`; the career page content is in `src/data/careerDevelopment.ts`.

## Do not add
- Sidebar, dropdown menus or unnecessary widgets
- Authentication, backend or database
- Pages for the other four categories, until the owner asks for them
- New dependencies, unless the owner agrees first

## How the code is organised
- React + TypeScript + Vite, styled with CSS Modules
- One folder per component in `src/components`, holding its `.tsx` and `.module.css`
- Shared colours, spacing and fonts come from `src/styles/tokens.css`; do not hard-code them in components
- Visual reference: `design-references/dashboard-reference.png`

## Commands
- `npm run dev` starts the site locally
- `npm run build` checks types and builds the site
- `npm run lint` checks for common mistakes
