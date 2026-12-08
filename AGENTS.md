# DAVCOM Mining Resources — Project Guidance

## Architecture
- Keep the existing React + Vite application as the frontend.
- Build the backend as a separate Laravel application in `backend/`.
- Use MySQL for persistent data and Laravel Sanctum for authenticated admin API access.
- Keep API calls in the frontend API client; do not hardcode backend URLs in page components.
- Use `/api/v1` as the API prefix and configure the frontend API base URL through environment variables.

## Visual direction
- Brand direction: industrial cinematic, black/charcoal surfaces, restrained gold accents, strong typography, real mining/industrial imagery.
- Use polished, purposeful motion: reveal-on-scroll, restrained parallax, animated counters only for verified figures, image zoom, magnetic/underline hover details, and clear focus/active states.
- Respect `prefers-reduced-motion`; never make essential content depend on animation.
- Keep interactions responsive, accessible, keyboard-operable, and usable on mobile.
- Avoid fake statistics, invented certifications, invented projects, and unverified company claims.

## UI/UX Pro Max
- Use the UI/UX Pro Max skill during design and implementation when available.
- Official project: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
- Local setup (from the repository root):
  `npx skills add https://github.com/nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max`
- Do not claim the skill is installed unless the command has actually been run in the developer's environment.

## Quality gates
- Run frontend lint and production build before release.
- Run Laravel tests and migrations against a non-production database before release.
- Never commit `.env`, credentials, API keys, database dumps, or real customer data.
- Keep secrets in environment variables and document required variables in example files.
- Do not deploy schema changes or publish a new production version without explicit release approval.
