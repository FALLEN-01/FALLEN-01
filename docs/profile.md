# Profile and shared content

Most profile copy lives in [src/app.jsx](../src/app.jsx). Use the table to find the part you want to edit.

| Content | Where to edit |
| --- | --- |
| Name, role, location, and short introduction | The header wordmark and the `home` section in `src/app.jsx` |
| About Me introduction | The `about` section in `src/app.jsx` |
| Currently exploring | The `exploring` array of strings |
| Tech Stack and technical skills | Edit the `languages` and `frameworks` arrays to update both views. Edit the other rows in `skills` for additional skill categories. |
| Work experience | The `experience` array. Each entry has `date`, `title`, `organization`, and a `details` array. Each item in that array renders as one bullet. |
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

## Update the Tech Stack

Add, edit, or reorder names in the `languages` and `frameworks` arrays in `src/app.jsx`. Each entry is a pair such as `['React', 'react']`. The first value also appears in About Me. The second is the filename stem of a matching SVG in `Asset/svg/tech/`.

Preview the strip on desktop and mobile. Check that the arrows, Pause, and View All work. With Motion off, you can still scroll the rail or open the grid.

Use the [local preview](projects.md#preview-locally) to check your updates. For Updates, awards, comparison media, or the reel, see [Section visibility](hidden-sections.md).
