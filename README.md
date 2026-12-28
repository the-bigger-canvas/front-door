# front-door

The code behind **thebiggercanvas.com**.

## What's live

A single "Coming soon" page, from the design approved on Dec 27, 2026. The Bigger Canvas isn't registered yet, so the
page never says "LLC". Nothing else goes on it until the real front page is designed.

GitHub Pages publishes it from the `main` branch through GitHub Actions (`.github/workflows/deploy.yml`). A push to
`main` updates the live site. GitHub Pages must be set to **Source: GitHub Actions** (Settings › Pages), with the custom
domain `thebiggercanvas.com` and Enforce HTTPS. This repo stays public because free GitHub Pages needs a public repo.

## Template

This site is the template **Gold Frame**. A one-page holding page: a thin gold frame on a dark page, Fraunces and Inter. Its full description (look, colors, fonts, parts, motion, what to change to reuse it) is in the Template library: Bigger Canvas Drive › Sort › 6 · Runbooks › "Template library · websites and stores (Dec 27 2026).docx".

## How it's built

- [Astro](https://astro.build) 7 with TypeScript. Static, no server.
- `src/pages/index.astro`: the page. `src/pages/404.astro`: any other address shows the same card.
- `src/layouts/Base.astro`: head tags and fonts. `src/components/ComingSoon.astro`: the gold-framed card.
- `src/styles/tokens.css`: colors, fonts and spacing. `src/data/site.ts`: the words.
- The "Coming soon" label breathes slowly; it stops when Reduce Motion is on.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # type-check, then build into dist/
```

Needs Node 22.23.4 or newer.

## Kept here, never published

- `archive/mallys-home-solutions-2026-12-18/`: the Mally's Home Solutions page exactly as Netlify served it. Mally's is paused, not dead.
- `archive/holding-page-2026-12-18/`: the Dec 18 holding page (also on the branch `backup/holding-page-2026-12-27`).
- `log/hosting-log.md`: every swap on thebiggercanvas.com.
- `log/dns-before-2026-12-18.md`: the DNS records from before the move off Netlify.

Only `dist/` is published, so `archive/`, `log/` and this README never go live.

## Rule: codify the HTML

Every live page comes from code in a repo. No hand uploads. Every swap gets a row in `log/hosting-log.md`.

## Steps taken

### Dec 18, 2026 (the move off Netlify)
- **10:31 PM:** backed up the live Mally's page from Netlify (11,458,011 bytes, SHA-256 `73991db7062647cd7c90e1cc6f5346b3c701b96553a4906f871bde6201be88fb`) and wrote down the DNS.
- **11:05 PM:** made this repo and the holding page.
- **11:10 PM:** set GitHub Pages' custom domain to thebiggercanvas.com. Started the org's domain check on GitHub.
- **11:11 PM:** Malachi switched DNS to GitHub: four A records for `@` (`185.199.108.153` to `185.199.111.153`), CNAME `www` to `the-bigger-canvas.github.io`, TXT `_github-pages-challenge-the-bigger-canvas`. Email, lead, te, tmp and kagglehackathon untouched.
- **11:14 PM:** the-bigger-canvas org verified thebiggercanvas.com on GitHub.
- **11:25 PM:** deleted the old Netlify app `gleeful-manatee-e5ff36`, with Malachi's OK.
- **11:35 PM:** logged the night's work in FOCUS (Hosting record, front door record, systems record) and the Dec 18 AI log.

### Dec 27, 2026 (Coming soon page, as code)
- **3:45 PM ET:** saved the live holding page as the branch `backup/holding-page-2026-12-27` (4dd30bc) and in `archive/holding-page-2026-12-18/`.
- **3:58 PM:** built the Astro project for the Coming soon page from the approved design. Type check: 0 errors. Checked at 1280 px and 390 px wide against the design file.
- **6:05 PM:** GitHub Pages source switched from the branch (Jekyll) to GitHub Actions (done from Malachi's Mac). Custom domain unchanged.
- **6:07 PM:** `astro-site` fast-forwarded into `main` (fea24f7). The workflow built and published the Coming soon page.
- **6:15 PM:** checked live. DNS is right (four GitHub A records, no CAA record), but browsers show a certificate warning:
  GitHub still has no HTTPS certificate for thebiggercanvas.com (the open item since Dec 18, when GitHub's DNS check still
  saw the old Netlify address). Fix: Settings › Pages › Custom domain › Remove, then add `thebiggercanvas.com` again and
  Save, wait for the certificate, then tick Enforce HTTPS.
- **6:32 PM:** Malachi chose to have his Mac fix the certificate.
- **6:33 PM:** from Malachi's Mac: removed the custom domain and added `thebiggercanvas.com` back, so GitHub tried the
  certificate again. DNS checked again: correct.
- **6:35 PM:** GitHub issued the certificate (Let's Encrypt, covers thebiggercanvas.com and www, valid to March 27, 2027,
  renews on its own). Enforce HTTPS turned on. A strict certificate check passed, http and www forward to
  https://thebiggercanvas.com, and the page loaded in Chrome with no warning.
- **6:40 PM:** build log saved in Drive (Sort › Mally's Ventures). Phone screenshot (390 px wide) taken.
