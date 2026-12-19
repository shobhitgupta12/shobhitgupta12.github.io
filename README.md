# Shobhit Gupta | Portfolio

React and TypeScript render the portfolio. An Express API running on Node.js reads its content from MongoDB. The project screenshots, illustration and downloadable PDFs are served as static files.

## Run locally

1. Use Node.js 22.18+ and run `npm ci`.
2. Start MongoDB locally or set `MONGODB_URI` in a root `.env` using `.env.example` as a guide. Include the database name in the URI. Keep credentials out of browser code.
3. Run `npm run dev`. Vite serves the React app and mounts the same Express API used in production.

For production, run `npm run build` followed by `npm start`. Express serves `dist` and `GET /api/portfolio` on http://127.0.0.1:3000 by default. Configure `HOST` and `PORT` for your hosting environment.

## Manage the content

The first API read initializes the `public-v1` document in the `portfolio` collection if missing. The default database is `shobhit_portfolio`. The API exposes no public write routes.

- Edit profile, roles and skills in `src/data/profile.ts`, projects in `src/data/projects.ts`, the reading list in `src/data/books.ts` and survey results and JARVIS examples in `src/data/portfolio.ts`.
- Run `npm run db:sync` to replace the public document’s data with those files. This overwrites any edits made directly in MongoDB. Refresh the page to see the update.
- Rebuild after editing the source files to update the static snapshot. If the API is unavailable React loads that snapshot.
- Keep the EV data consistent with `public/ev-adoption.pdf`. JARVIS uses scripted command examples only.
- The interactive portfolio links to [the separate Vercel deployment](https://shobhit-portfolio-plum.vercel.app/) built from [Shobhit_portfolio](https://github.com/shobhitgupta12/Shobhit_portfolio).
- Replace `public/resume.pdf` to update the résumé.

## Check and deploy

Run `npm test`, `npm run lint` and `npm run build` to check the API, types and production bundle. Tests use an isolated HTTP listener and do not modify a database.

The GitHub Pages workflow runs `npm run build:pages` and uploads `dist-pages` with the static content snapshot. It needs no database credentials. To serve changes from MongoDB, deploy the Node application on a host that runs `npm start` with access to MongoDB.
