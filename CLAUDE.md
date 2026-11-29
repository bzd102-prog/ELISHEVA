# ELISHEVA — donation landing page

Express server (`server.js`) serving `public/index.html` (Hebrew, RTL, with an `/en` English version) and an admin panel in `views/`.

## Design skills (`.claude/skills/`)

Any change to the look or feel of the site goes through these skills:

| When | Skill |
|---|---|
| Building or redesigning a page or section | `taste-skill` (design-taste-frontend) + `impeccable` |
| Final pass before shipping a visual change | `/impeccable polish`, then `/impeccable audit` |
| Too busy / unclear copy or UI | `/impeccable distill`, `/impeccable clarify` |
| Typography | `/impeccable typeset` |
| Motion, hover/press states, transitions | `emil-design-eng`, `animate`, `review-animations` |
| Mobile feel (most donors are on phones) | `mobile-native`, `/impeccable adapt` |
| Edge cases (long names, many donations, empty states) | `break-ui` |

Sources (vendored, keep their LICENSE files): Impeccable (pbakaus/impeccable, Apache-2.0), Taste Skill (Leonxlnx/taste-skill, MIT), Emil Kowalski's skills (emilkowalski/skill, MIT).

## House rules

- Hebrew is the primary language: `dir="rtl"`, use logical CSS properties (`margin-inline-start`, `inset-inline-end`), and check that every change also works on the `/en` LTR page.
- Check every visual change at phone width (390px) as well as desktop.
- Respect `prefers-reduced-motion` for any animation.
- Don't touch the admin panel's data format (`data/config.json`) without updating both the admin and the public page.
