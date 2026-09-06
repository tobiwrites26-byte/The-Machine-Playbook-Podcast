# Placeholder images in this snapshot

This repository is a **code snapshot** exported from the Lovable project
(`money-podcast-playbook`). Four binary image files could not be exported
through the Lovable API — it returns binary files as text, which corrupts
them — so they were replaced with 1×1 placeholder images purely so the
project still builds:

| File | What it should be |
| --- | --- |
| `public/favicon.png` | Site favicon (64×64) |
| `public/og-image.png` | Social share image (1200×630) |
| `src/assets/hosts/tobi-amure.jpg` | Host photo — Tobi Opeyemi Amure |
| `src/assets/hosts/damilola-esebame.png` | Host photo — Damilola Esebame |

**These four files are placeholders, not the real images.** Replace them with
the originals before deploying from this repository.

The real files live in the Lovable project. Connecting Lovable's own GitHub
integration (Lovable editor → GitHub) pushes the complete project, binaries
included, and keeps the repository in sync automatically — that is the
recommended source of truth. This snapshot exists as a backup and for reading
the code outside Lovable.

Also intentionally omitted from this snapshot:

- `src/components/ui/**` — 48 unmodified shadcn/ui components that nothing in
  this project imports. Re-add any of them with `npx shadcn@latest add <name>`.
- `bun.lock` — regenerate with `bun install` (or use `npm install`).
- `.env` — see `.env.example`. Real values live in the Lovable project settings.
