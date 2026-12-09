# Editing guide

All text lives in `src/data/`. You rarely need to touch components.

| File | What it controls |
| --- | --- |
| `profile.ts` | name, email, links, story, "what I can do", hobbies |
| `projects.ts` | every project (commented template at the top) |
| `journey.ts` | timeline + certifications |
| `skills.ts` | tech stack groups |

## Common tasks
- **Change text:** edit the quoted strings in the data file, save.
- **Add / remove / reorder a project:** copy or delete a block in `projects.ts`; order in the file = order on the site. Add a folder `public/projects/<slug>/`.
- **Replace images:** overwrite `public/projects/<slug>/1.svg…` (or use .png/.jpg and update the `images` list). Keep names in sync.
- **YouTube demo:** set `videoUrl: 'https://youtu.be/XXXXXXXXXXX'`.
- **Before/after slider:** set `before` and `after` image names on a project.
- **Resume:** replace `public/Muhammed-Suhaid-Bin-Sideequ-Resume.pdf` with the new file (same name, so the saved file keeps this name), commit and push; Vercel redeploys. Or set `resume` in `profile.ts` to a Google Drive link.
- **Photo:** put `photo.jpg` in `public/`.
- **Accent colour:** change `--color-accent` in `src/index.css` (also the `#B9FF8A` in the favicon and range slider).
- **Social links:** `linkedin` and `github` in `profile.ts` are placeholders — replace them.

## Run, build, deploy
```
npm install
npm run dev      # local preview
npm run build    # outputs dist/
```
Deploy `dist/` to any static host (Netlify / Vercel drag-and-drop, or GitHub Pages). Hash routing (`#/work/slug`) needs no server config.
