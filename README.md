# Specialist.travel

An independent frontend concept by Vedansh Joshi. Demo courses, lessons and scenarios are illustrative. The site is not affiliated with Specialist.travel.

## Local preview

From the directory containing this README, run:

```bash
python3 -m http.server 8080 --directory public
```

Open http://localhost:8080 in your browser. Press Ctrl+C to stop the preview.

## Deploy on Vercel

1. Push the contents of this directory to GitHub. The repository root should contain README.md, vercel.json and the public directory.
2. In Vercel, choose Add New, then Project. Import that GitHub repository.
3. Choose the Other framework preset. Keep the root directory at the repository root. The output directory is public. No install command, build command or environment variables are needed.
4. Choose a project name and deploy. Open the production address in a private browser window before sharing it.

## Project structure

- public/index.html contains the page and the small script that sets the theme before the first paint.
- public/styles.css contains the layout, responsive styles and light and dark palettes.
- public/app.js contains the catalogue, lessons, practice questions, filters and controls.
- Images, logos and fonts are included in public. Keep the font licence files with the project.

The header toggle follows the device setting until the visitor chooses a theme. The theme, saved courses and sample completion are stored in the visitor’s browser when available. Registration, login, newsletter and commercial enquiries use the official website. There is no backend or analytics service in this demo.

The page uses a noindex directive while it is a proposal. It is still accessible to anyone with a public deployment URL.
