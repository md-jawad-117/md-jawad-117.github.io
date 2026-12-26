# Md. Jawadul Karim — research and robotics portfolio

This static Astro and Tailwind CSS site presents research, publications, engineering projects, experience, education, and contact information. GitHub Pages serves the generated files without a backend or paid domain.

## Local development

Use Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
npm run check
npm run build
```

The development server prints its local address. After building, `npm run preview` serves the production output in `dist/`.

Update profile details, publications, work history, and education in `src/data/profile.ts`. Project records and their stable URL slugs live in `src/data/projects.json`. Site images live in `public/media/`.

## First release

Publish the project as the public repository `md-jawad-117/md-jawad-117.github.io` and select **GitHub Actions** under **Settings → Pages → Source**. The included workflow checks, builds, and publishes changes pushed to `main`. Treat merges to `main` as release approval. The intended URL is [md-jawad-117.github.io](https://md-jawad-117.github.io/).

## Content review

- The [Google Sites portfolio](https://sites.google.com/view/jawad117/home) supplied the biography, thesis topic, work and education history, four selected publications, project descriptions, figures, and public contact links. The RTDRNet-lite result is reported in the [published paper](https://doi.org/10.1016/j.wasman.2025.115164).
- Confirm the current MSc and thesis status and the Samsung role’s end date or ongoing status before release. The source lists an expected defense date alongside a thesis marked ongoing. The draft uses the confirmed MSc start date.
- Academic history links to course grades and grading scales transcribed from the existing Grade Page. Work experience links to a local gallery with the original award and certificate images.
- Project cards and detail pages use the original GIF where one exists. Still previews are used for reduced-motion settings and when animations are paused.
- A public CV can be added when the current release copy is available.
