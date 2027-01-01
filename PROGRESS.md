# LifeOS progress

Working memory for this project. Update it whenever a step is finished or a decision changes.

## Status (1 January 2027)
The homepage is built and has been adjusted with the owner. The Career Development page is built with sample content, and the owner has not reviewed it yet.
The build and lint checks passed in a cloud workspace. The dev server now starts on the owner's PC with `npm run dev` (no new `npm install` was needed).

## Done
- Vite + React + TypeScript project, styled with CSS Modules
- Design tokens: almost-black sky, charcoal cards, indigo and coral accents
- Header with the LifeOS name and today's date
- Responsive grid: three cards above two on desktop, two columns on tablet, one column on phone
- Five category cards with a picture, goal, activities and progress bar

## Decisions made with the owner
- The owner decided to make the GitHub repository public so the site can use GitHub Pages at `https://srinu1209-mungamuri.github.io/lifeos/`. `.github/workflows/deploy.yml` builds and publishes it on every push to `master`. The owner commits and pushes changes themselves. It is not live until the owner makes the repository public, turns on Pages and pushes.
- Tiles open their own pages, one category at a time, starting with Career Development: career goals, current courses and freelance projects.
- React Router was added to move between pages; the owner agreed.
- The sky was darkened to almost black so it is less distracting.
- The whole card and its activity tags grow on hover, and the card also gets an indigo border and soft glow. The owner asked for a stronger effect than the first version.
- Card order (owner's choice): Career Development, Job, Fitness on top; Gaming, Habits below.
- The owner approved the plan before any files were created.
- Gym was renamed to Fitness.
- The page background is an animated night sky (`src/components/NightSky`): canvas stars that twinkle and slowly drift, a still crescent moon, and faint blue and purple light. The owner approved the approach first. It stays still when the device asks for reduced motion. It replaced the gaming-symbols and wireframe city pictures, whose originals are in `images`. The owner did not want symbols inside the tiles.
- The owner asked for cinematic photographs in place of the illustrations. Claude chose them from Unsplash (see `src/assets/categories/CREDITS.md`). The old `.svg` files are still there, unused.
- Work is kept in `D:\learnings\projects`.

## Choices Claude made (open to change)
- CSS Modules instead of Tailwind, to avoid an extra dependency and practise real CSS
- Plus Jakarta Sans font
- Goals, activities and percentages are sample content; nothing is tracked or saved
- Only Career Development is clickable, because the other categories have no page yet

## Left out of the reference screenshot on purpose
Side menu, dropdown arrow, three-dot menus, calendar and "Go Pro" box.

## Next
1. Get the owner's feedback on the Career Development page, and replace the sample entries in `src/data/careerDevelopment.ts` with their real ones.
2. If the owner wants their own pictures, add them to `src/assets/categories` and change the imports at the top of `src/data/categories.ts`.

Not decided yet: pages for the other four categories, and real goal and progress tracking. Ask the owner before starting either.
