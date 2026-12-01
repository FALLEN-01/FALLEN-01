# Project cards and thumbnails

Edit [src/data/projects.json](../src/data/projects.json). Each entry creates one card in Selected Work. The list order controls the card order and numbering in the All view.

## Add a project

1. Add the cover image to [Asset/img/projects/](../Asset/img/projects/). A 4:3 WebP works well with the current card layout. The existing covers are 960 × 720.
2. Add an object to the JSON array. Replace the example text and file paths with your own.
3. Keep each title unique. Separate objects with commas and leave the last object without a trailing comma.
4. Open the [local preview](#preview-locally) and check the card, category filter, and project dialog.

```json
{
  "title": "Example Project",
  "category": "Web",
  "year": "2026",
  "summary": "Describe what the project does and what you built.",
  "stack": ["React", "FastAPI"],
  "details": ["Add one specific contribution or feature."],
  "cover": "./Asset/img/projects/example-project.webp",
  "image": "",
  "video": "",
  "source": "https://github.com/FALLEN-01/example-project"
}
```

| Field | Where it appears |
| --- | --- |
| `title` | Thumbnail, card caption, and dialog heading |
| `category`, `year` | Card label. New categories automatically get a filter. |
| `summary` | Short description on the thumbnail and in the popup |
| `details` | Popup bullet points. Use `[]` when there are no additional details. |
| `stack` | Card caption and dialog tags. Search matches the title, category, and stack. |
| `cover` | Thumbnail. Put illustration or cover art here. |
| `image` | Optional screenshot or still in the dialog. It also serves as the thumbnail when `cover` is empty. |
| `video` | Optional video in the dialog. When set, it takes precedence over `image` in the dialog. Use a direct video path such as an MP4. |
| `source` | Optional GitHub repository link. Omit the field if you do not want to share the repository URL. A private repository still requires GitHub access. |

Use browser paths relative to the root [index.html](../index.html), such as `./Asset/img/projects/my-cover.webp`. Match the capitalization of `Asset` and the filename.

## Update, reorder, or remove a project

- Edit the existing entry to change its text or links. Update `cover` to use a different thumbnail file.
- Move an entire object within the JSON array to change the order.
- Remove an object from the JSON array to remove its card. Check whether another entry uses its image before removing the asset.
- Leave `image` and `video` empty when you only have cover artwork.

## Preview locally

Run these commands in regular PowerShell from the project root. Install dependencies once on a fresh checkout.

```powershell
Set-Location -LiteralPath 'D:\FALLEN-01'
npm.cmd ci
npm.cmd run dev
```

Open [the local portfolio](http://127.0.0.1:5000). Refresh after saving changes. With Swarm Rebuild running, scroll to Selected Work and check that each completed card shows its cover before the animation ends. Use **Skip animation** or press **Escape** to inspect the live cards.

Press **Ctrl+C** to stop the preview, then verify the production bundle and lint checks.

```powershell
npm.cmd run build
npm.cmd run lint
```

The build regenerates `Asset/dist/app.js` and `Asset/dist/app.css` from the source files.

See [Profile and shared content](profile.md) and [Hidden sections](hidden-sections.md) for the rest of the site.
