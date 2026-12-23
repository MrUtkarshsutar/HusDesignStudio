# HUS Design Studio Portfolio

A 3D portfolio for Shreyas Sutar and HUS Design Studio. The home page opens with a scroll-driven walkthrough of the flat renders, then shows the other project folders.

## Setup

```bash
npm install
npm run dev
npm run build
```

## Content

- Studio identity: `src/data/studio.json`
- Flat walkthrough frames: `src/data/flatWalkthrough.ts` from `public/flat`
- Projects: `src/data/projects.ts` from the project folders in `public`
- Banquet hall images: `public/bounquet hall`
- Garva hotel images: `public/garva hotel`

Add a new project by placing its images in a folder under `public` and adding that folder to `src/data/projects.ts`.
