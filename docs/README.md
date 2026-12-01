# FALLEN-01 portfolio maintenance

The repository contains Jeffin Basil’s GitHub profile and a static React portfolio. The root `README.md` is the public GitHub profile. This guide covers the portfolio source, content, local preview, and deployment.

## Run the portfolio locally

Use regular PowerShell. On a fresh checkout, install Node.js and npm, then install the dependencies from the lockfile.

```powershell
Set-Location -LiteralPath 'D:\FALLEN-01'
npm.cmd ci
npm.cmd run dev
```

Open the URL printed by the server. The default is [the local portfolio](http://127.0.0.1:5000). The server watches source edits and rebuilds the bundle. Refresh the browser to see the result. Press **Ctrl+C** in the terminal running the server when you are finished.

## Find the source

| What you want to edit | Where it lives |
| --- | --- |
| GitHub profile and its artwork | [Root README](../README.md) and the assets it references |
| Browser title, SEO description, favicon, and no-JavaScript fallback | [index.html](../index.html) |
| Page sections, header, profile content, filters, and dialogs | [src/app.jsx](../src/app.jsx) |
| Site and responsive styles | [src/styles.css](../src/styles.css) |
| Swarm Rebuild integration | [src/swarm.jsx](../src/swarm.jsx) |
| Selected Work content | [src/data/projects.json](../src/data/projects.json) |
| Updates cards | [src/data/updates.json](../src/data/updates.json) |
| Project artwork and Updates photos | [Asset/img/projects/](../Asset/img/projects/) and [Asset/img/updates/](../Asset/img/updates/) |
| Tech Stack logos and résumé | [Asset/svg/tech/](../Asset/svg/tech/) and [Asset/cv/](../Asset/cv/) |
| Local and deploy builds | [scripts/build.mjs](../scripts/build.mjs) and [vercel.json](../vercel.json) |

The portfolio uses React for rendering, Framer Motion for page motion, Lucide for interface icons, and esbuild for the static bundle. Edit the source and assets. `Asset/dist/` and `dist/` contain generated output.

## Maintain Selected Work

Each entry in `projects.json` creates a card. The order of the array controls the default display order. Keep titles unique and keep `stack` and `details` as arrays.

- The thumbnail displays `category`, `year`, `title`, and `summary` over `cover`. Use a 4:3 WebP where practical. The caption below the cover displays the title and tech stack.
- The whole card opens the original popup. It shows the summary, details, and tech tags. Set `source` to show **View on GitHub**. A visitor still needs repository access if the link points to a private repository.
- Add a screenshot through `image` or a direct video through `video` when there is real project media to share. A video takes precedence inside the popup. A screenshot can serve as the cover when `cover` is empty.
- Add or update a category in the project JSON and check its filter. Search matches project titles, categories, and technology names.

Use the sample entry and asset-path guide when adding a project. [Project cards and thumbnails](projects.md)

## Publish an update

Add a new object near the top of `updates.json`. The array is rendered in file order. Supply a unique `title`, a publication `date` in `YYYY-MM-DD` format, and a short `summary`. `href`, `linkLabel`, `thumbnail`, and `thumbnailAlt` are optional.

```json
{
  "title": "A short update about a project",
  "date": "2026-12-01",
  "summary": "Describe what changed and what you learned.",
  "href": "https://github.com/FALLEN-01/example-project",
  "linkLabel": "View on GitHub",
  "thumbnail": "./Asset/img/updates/example-photo.jpg",
  "thumbnailAlt": "A short description if the photo adds information"
}
```

Use the post’s original link for LinkedIn or link to a demo, release, or article. Omit `href` for a standalone note. The four initial cards use locally stored photos from their original LinkedIn posts. To add another photo, reuse one you can publish and place it under `Asset/img/updates/`. Omit `thumbnail` for a text-only card. Photos are cropped by the layout, so check that the subject is visible both beside the desktop text and above the mobile text.

Updates appears when `sectionVisibility.updates` is `true` and the data contains at least one entry. The desktop and mobile nav links follow the same rule.

## Update the profile and Tech Stack

Edit the profile content in `src/app.jsx`. The `experience` array uses a `details` array for bullet points. Education and certifications are grouped separately. The languages and frameworks lists power both the moving Tech Stack logos and the related skills entries under About. Add each logo to `Asset/svg/tech/` with the filename stem used in the corresponding array. Check arrows, pause, and **View All** after a Tech Stack change.

To update the résumé, replace the PDF at its existing path, or change the `resume` path and the no-JavaScript link together. Check that the download still works. [Profile and shared content](profile.md)

## Show or hide optional sections

Edit `sectionVisibility` in `src/app.jsx`. These are the current defaults.

| Flag | Default | Content and navigation |
| --- | --- | --- |
| `updates` | On | Cards come from `src/data/updates.json`. Its nav item is automatic. |
| `recognition` | Off | Populate `media.awards`. An Awards nav item is optional. |
| `breakdown` | Off | Set `media.breakdownBefore` and `media.breakdownAfter` for the comparison slider. A Breakdown nav item is optional. |
| `reel` | Off | Set `media.reel` to a direct video path. The card appears inside Let’s Talk. |

Provide the actual content before enabling a hidden section. When adding an optional nav item, use the section ID and check the destination in the desktop header and mobile menu. [Section flags and media examples](hidden-sections.md)

## Check motion and responsive behavior

Swarm Rebuild uses a pinned third-party script. With Motion on, scroll through the preview and check that sections build as they come into view. In Selected Work, check that each completed thumbnail shows its photo during the build and after the live page takes over.

Use **Skip animation** to inspect the live page quickly. The Motion toggle remembers the setting in browser storage, and the site respects the device’s reduced-motion preference. Check the edited section at desktop and phone widths. For a card change, test its image, text wrapping, link or dialog, and keyboard focus.

## Verify and deploy

Run the same staged build as Vercel and check lint.

```powershell
npm.cmd run lint
npm.cmd run build -- --stage
git diff --check
git status --short
```

The build creates `Asset/dist/app.js` and `Asset/dist/app.css`. With `--stage`, it also copies `index.html` and `Asset/` into `dist/`. Confirm that new media files are tracked and that filename capitalization matches each URL. Git ignores the generated directories.

Commit the relevant source files, content, and media. When ready to publish, push `main`. Vercel’s Git integration can then run the deployment from the settings in `vercel.json`. Check the deployment for the pushed commit in Vercel and open its site URL to confirm the affected section.

```powershell
git push origin main
```

Keep maintenance notes here and project content in its data files. For edits with an AI assistant, use the repo instructions alongside the relevant guide. [AI-assisted maintenance](AGENTS.md)
