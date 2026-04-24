# Project goal

Rebuild the uploaded industrial AI marketing portal as a high-fidelity web portal.
Treat the reference images in `/public/reference/` as the source of truth.

## Non-negotiables

- Do not redesign, simplify, or improvise.
- Match layout hierarchy, spacing rhythm, card structure, border weight, radius, shadows, icon stroke style, chart style, and motion tone.
- Desktop first. Then tablet and mobile based on artboard 17.
- Use Chinese copy exactly where it is legible.
- If any text from the image is unreadable, mark it as `TODO_UNREADABLE_xx` instead of inventing copy.
- Prioritize visual fidelity before data integration.
- Use reusable components. Avoid duplicated section markup.
- Prefer static SVG, CSS, and local assets for charts and illustrations before wiring live APIs.

## Required workflow

1. Read all files in `/public/reference/` and `/docs/`.
2. First output/update specs in `/docs/` before large UI changes.
3. Implement in small focused batches.
4. After every batch:
   - run lint
   - run build
   - generate screenshots at desktop/tablet/mobile
   - compare against reference
   - list remaining visual gaps
5. Fix the highest-impact mismatches first.

## Build order

1. design tokens
2. shared layout shell
3. shared components
4. home hero
5. remaining sections/pages
6. motion
7. responsive behavior
8. screenshot QA

## Tech constraints

- Use Next.js + TypeScript.
- Use Tailwind or CSS variables for tokens.
- Use SVG or CSS for charts, dividers, and iconography where practical.
- Avoid adding heavy UI libraries unless necessary.
- Keep code easy to hand off and maintain.

## Definition of done

The result should feel like the same design system as the reference board, not “inspired by” it.

## Engineering discipline

- Keep changes surgical and directly traceable to the current request.
- Default to TDD for features and bug fixes (red -> green -> verify).
- Do not refactor unrelated files while fixing one issue.
- Run relevant tests and build before claiming completion.
