# cv

Resume page for [Achmad Anshori](https://anshori.com). Print to PDF with Ctrl/Cmd+P or the Print button; print styles turn it into a plain one-column resume.

Built with TanStack Start, Tailwind CSS v4 and Plus Jakarta Sans. Follows the OS light/dark theme on screen; print is always light.

Content lives in `src/data/resume.ts`.

The link-preview image is rendered at `/og.png` from that data. Social sites cache it by URL, so after changing the name, title or description bump `?v=` on `OG_IMAGE` in `src/routes/__root.tsx`.

```bash
pnpm install
pnpm dev     # local dev server
pnpm build   # production build in .output/
pnpm start   # serve the build
```

Deploy: `Dockerfile` builds and serves `.output` on port 3000 (`/health` for checks).
