# Aakash Rajput Portfolio

A premium, responsive developer portfolio built with React and Vite.

## Technology

- React.js
- JavaScript / JSX
- Vite
- Tailwind CSS
- Framer Motion
- React Router
- Lucide React
- React Helmet Async

## Run locally

```bash
npm install
npm run dev
```

Open the local URL displayed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Update portfolio information

Edit `src/data/portfolio.js` for personal details, experience, projects, skills, social URLs, resume path, and project links.

Add the original resume PDF as `public/resume/Aakash-Rajput-Resume.pdf`. The download link checks that the file is served as a PDF before downloading, so a missing file cannot result in an HTML page being downloaded as a PDF.

The contact section uses direct email and phone links. LinkedIn and GitHub buttons remain hidden until real URLs are added to `personal.linkedinUrl` and `personal.githubUrl`.

## Deploy on Vercel

1. Push this repository to GitHub.
2. Import the repository at https://vercel.com/new.
3. Use `npm run build` as the build command and `dist` as the output directory.
4. Deploy.
