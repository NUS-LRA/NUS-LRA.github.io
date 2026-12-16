# NUS Learning and Reasoning Agent Group (LRA)

Website for the Learning and Reasoning Agent Group (LRA) at the Department of
Computer Science, School of Computing, National University of Singapore.

It is a static single-page site built with **React**, **Vite**, and
**Tailwind CSS**.

## Development

```bash
npm install
npm run dev        # start the dev server (http://localhost:5173)
```

## Build

```bash
npm run build      # output static files to dist/
npm run preview    # preview the production build locally
```

## Add a research project

1. Create a folder such as `src/research/my-project/`. Use a short, unique
   folder name with lowercase letters, numbers, and hyphens.
2. Copy the [project template](src/research/project.template.ts) into your
   folder as `project.ts`. Fill in the title, abstract, and date
   (`YYYY-MM-DD`). Add a venue, tags, or resource links as available.
3. To include a cover image, GIF, or video, put the file in your project
   folder and uncomment the matching import and `media` line in the template.
   Update the import to match your filename. Use `{ video, poster }` if you
   also import a still image to show before the video loads.

Use [VET-Bench](src/research/vet-bench/project.ts) as a working example.
Resource links use a label and an HTTPS URL. The site adds arXiv, GitHub,
and Hugging Face logos automatically. For another service, you can set
`logo` to a path relative to `public/`.

Run `npm run dev` to preview your card in **Highlighted Research**, then run
`npm run build` before committing. The site discovers each `project.ts`
automatically and lists projects newest first, showing the month and year
of each `date`. With more than 9 projects the grid uses three columns on wide
screens instead of two. Card titles and abstracts are
shortened on display after 80 and 240 characters, respectively. Keep videos
short and compressed because they play muted on the page.

## Add or update your member profile

Edit your entry in `MEMBERS` in [`src/data.ts`](src/data.ts), or copy an
existing one to add yourself. Only `id`, `name`, `role`, and `title` are
required; `avatar`, `email`, `website`, `googleScholar` (full profile URL), `github`
(username), `bio`, and `researchInterests` are optional.

## Deployment (GitHub Pages)

Deployment is already set up. You only need to push to the `main` branch, and
the site at https://nus-lra.github.io/ updates automatically within a few
minutes.
