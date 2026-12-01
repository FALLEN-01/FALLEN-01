# Working on FALLEN-01

Start with the [portfolio maintenance README](README.md) for the project structure, local workflow, and deployment checks.

## Make content changes in the source files

- Read [Project cards and thumbnails](projects.md) before adding, editing, reordering, or removing projects.
- Read [Profile and shared content](profile.md) before changing the hero, résumé, experience, contact links, or the tech stack.
- Read [Enable or hide portfolio sections](hidden-sections.md) before changing section visibility.
- For project text and media paths, edit `src/data/projects.json`. Keep titles unique and keep `stack` and `details` as arrays. Use `cover` for the thumbnail, `image` for a dialog screenshot, and `video` for a direct video file.
- For Updates, edit `src/data/updates.json` and use `YYYY-MM-DD` for dates. Reuse an existing photo under `Asset/img/updates/` only when one is available and can be published. Omit `thumbnail` for a text-only card.
- Add static media under `Asset/` and use paths relative to `index.html`, including the exact letter case. Use the established data files and flags for content updates.
- Leave sections marked hidden until the user asks to show them. Use verified project details, links, and media.

## Preserve the site while updating content

- Update `README.md` when the user requests a GitHub profile change. Put maintenance guides in `docs/`.
- Preserve the existing layout, filters, dialogs, and original Swarm Rebuild integration during content-only changes. The integration is in `src/swarm.jsx`. For thumbnail changes, check that an image appears in the swarm's rendered card before the transition back to the portfolio.
- Edit source files rather than generated output. The build regenerates files in `Asset/dist/`. Vercel stages the deployable files in `dist/`.
- Work in regular PowerShell. Use `npm.cmd run dev` to preview changes, then run `npm.cmd run build` and `npm.cmd run lint` for changes that affect the site.
- Check the edited section at desktop and phone widths. For projects, check the cover, filter, and dialog. For Updates, check the date, link, and photo crop when present. For hidden sections, check the visibility flag and the related media or navigation link.
- Keep changes local when the user asks to review them first. Push only when requested, and leave unrelated changes out of the commit.
