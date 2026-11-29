# Profile and shared content

Most profile copy lives in [src/app.jsx](../src/app.jsx). Use the table to find the part you want to edit.

| Content | Where to edit |
| --- | --- |
| Name, role, location, and short introduction | The header wordmark and the `home` section in `src/app.jsx` |
| About Me introduction | The `about` section in `src/app.jsx` |
| Currently exploring | The `exploring` array of strings |
| Technical skills | The `skills` array. Each row is `[label, description]`. |
| Work experience | The `experience` array. Each entry has `date`, `title`, `organization`, and `details`. |
| Education and certifications | The `education` and `certifications` arrays. Each row is `[name, description, date]`. |
| Contact links | The `contacts` array. Each row is `[label, visible text, URL]`. Email links use `mailto:`. |
| Footer attribution | The footer in `src/app.jsx` |
| Browser title and description | The `<title>` and description meta tag in [index.html](../index.html) |
| Browser tab icon | The favicon link in [index.html](../index.html) and the file under [Asset/img/](../Asset/img/) |

## Replace the hero portrait

1. Put the image in `Asset/img/`, for example `portrait.webp`.
2. Set the `portrait` field in the existing `media` object in `src/app.jsx` to `'./Asset/img/portrait.webp'`.
3. Refresh the [local preview](projects.md#preview-locally) and check the crop at both desktop and phone widths.

An empty `portrait` shows the existing portrait placeholder.

## Replace the résumé PDF

Replace [Asset/cv/Jeffin_Basil_Resume.pdf](../Asset/cv/Jeffin_Basil_Resume.pdf) to keep the current download link. If you change the filename, update the `resume` path in `src/app.jsx` and the fallback résumé link in the `<noscript>` block in `index.html`. Test the download locally.

## Add a collaborator logo

1. Place the logo under `Asset/svg/brand/`. You can create the folder if it is missing in a fresh checkout.
2. Add an entry to [src/data/brands.json](../src/data/brands.json). The file currently starts as an empty array.

```json
[
  {
    "name": "Example Collaborator",
    "image": "./Asset/svg/brand/example.svg"
  }
]
```

The `name` is used as the image description. Keep it unique and match the filename exactly. An empty array shows the existing collaborator placeholder.

Use the [local preview](projects.md#preview-locally) to check your updates. For awards, comparison media, or the reel, see [Hidden sections](hidden-sections.md).
