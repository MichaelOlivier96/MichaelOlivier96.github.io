# Michael S. Olivier — Cloud Engineering Portfolio

Static portfolio website hosted on GitHub Pages at **https://michaelolivier96.github.io/**.

Built with zero-dependency HTML, CSS, and vanilla JavaScript and deployed automatically via GitHub Actions (`.github/workflows/deploy.yml`).

## Featured Project

- **[Two-Tier Azure VNet with Terraform](https://github.com/MichaelOlivier96/azure-two-tier-vnet)** — Modular Azure infrastructure deploying a public Nginx web tier and a private VNet-delegated PostgreSQL 16 Flexible Server with zero public SSH exposure.

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Enabling the Unlisted YouTube Walkthrough

1. Upload your walkthrough video to YouTube as **Unlisted** (not *Private*, so portfolio visitors can play it).
2. Open `index.html` and locate the `VIDEO WALKTHROUGH` comment inside the `#featured-project` section.
3. Uncomment the block and replace `YOUR_YOUTUBE_VIDEO_ID` with your video's ID (the characters after `v=` or `youtu.be/`).
4. Commit and push to `main` — GitHub Actions redeploys automatically.

## Adding Future Projects

Add a new project card or deep-dive `<article>` section in `index.html`, place any screenshots under `assets/screenshots/`, and push to `main`.
