# Akshay Kumar Gupta Portfolio

Interactive OS-inspired portfolio site for [akshaygupta.me](https://akshaygupta.me), built with **ProzillaOS**, React, TypeScript, and Vite for GitHub Pages.

## Modes

- **OS Desktop (`/`)**: ProzillaOS desktop environment with virtual file system, Resume PDF viewer, Projects markdown docs, Images folder, Terminal, Contact app, and system-aware Dark/Light theme toggle.
- **Lite Version (`/lite.html`)**: Clean single-page portfolio layout.
- **3D Intro (`/intro.html`)**: Interactive Three.js 3D showcase.

## Adding Images Later

1. Drop image files (`.png`, `.jpg`, `.webp`, `.svg`) into `public/assets/images/`.
2. Register them inside `home.createFolder("Pictures", ...)` in `src/data/virtualDrive.ts`, for example:

```ts
folder.createFile("my-photo", "png", (file) => {
  file.setSource("/assets/images/my-photo.png");
});
```

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## GitHub Pages Deployment

Pushing to `main` triggers `.github/workflows/pages.yml`, which builds `dist/` via Vite and deploys to GitHub Pages with `public/CNAME` keeping `akshaygupta.me` attached.
