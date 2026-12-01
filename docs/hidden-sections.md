# Enable or hide portfolio sections

Open [src/app.jsx](../src/app.jsx) and find `sectionVisibility`. Each flag controls one part of the page.

| Flag | What it controls | Content to add first |
| --- | --- | --- |
| `recognition` | The Recognition & Awards section | Entries in `media.awards` |
| `breakdown` | The Behind the Work section | Two images in `media.breakdownBefore` and `media.breakdownAfter` |
| `reel` | The showreel card inside Let’s Talk | A video path in `media.reel` |
| `updates` | The Updates section and its navigation link | Entries in `src/data/updates.json` |

Set the flag you want to `true`. This example enables Awards alongside Updates.

```js
const sectionVisibility = { recognition: true, breakdown: false, reel: false, updates: true }
```

Set a flag back to `false` to hide it again. The `reel` flag affects the video card. The rest of Let’s Talk remains visible.

## Recognition & Awards

Add an object to the existing `media.awards` array for each award. The array order is the display order.

```js
awards: [
  { title: 'Award title', event: 'Event name', year: '2026' },
],
```

Enable `recognition` and check that the award title, event, and year appear.

## Behind the Work

Place two images under `Asset/img/`. Use the same dimensions and framing so the slider lines up. Set these fields inside the existing `media` object.

```js
breakdownBefore: './Asset/img/project-before.webp',
breakdownAfter: './Asset/img/project-after.webp',
```

Enable `breakdown` and drag the Before / After slider in the preview.

## Showreel in Let’s Talk

Place the video under `Asset/`, such as `Asset/video/showreel.mp4`. Set `media.reel` to its direct path.

```js
reel: './Asset/video/showreel.mp4',
```

Enable `reel` and test playback in Let’s Talk.

## Updates

Add new entries at the top of `src/data/updates.json`. Set a unique `title`, a `date` in `YYYY-MM-DD` format, and a `summary`. The optional `href` and `linkLabel` fields can link to a LinkedIn post, GitHub release, demo, or article.

Reuse a publishable photo by saving it under `Asset/img/updates/` and setting `thumbnail` to a path such as `./Asset/img/updates/my-photo.jpg`. Set `thumbnailAlt` when the image adds information. Leave `thumbnail` out for a text-only card. The section and nav links appear when `updates` is enabled and there is at least one entry. [Updates example](README.md#publish-an-update)

## Add an optional navigation link

The header reads the `nav` array in `src/app.jsx`. If you want a header link for an enabled section, add `['recognition', 'Awards']` or `['breakdown', 'Breakdown']` to that array. The first value is the section ID. The reel sits inside the existing `contact` section and uses the Let’s Talk link. If you hide a section later, remove its navigation item so the link still points to visible content.

Review the result on desktop and mobile with the [local preview](projects.md#preview-locally).
