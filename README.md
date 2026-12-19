# front-door

The code behind **thebiggercanvas.com**.

## What's live
- `index.html`: the holding page, up from Dec 18, 2026 until the new front page is designed.
- GitHub Pages publishes it from the `main` branch. A push to `main` updates the live site.
- `archive/` and `log/` are kept here but never published (see `_config.yml`).

## The plan
- **thebiggercanvas.com** is the public front page: what The Bigger Canvas is, public-facing stats, and the three legs, each routing to its own place: Malachi (malachicollins.org), Technically Enabled, and AfterHours Academy.
- **Private apps** live on their own addresses behind sign-in that Malachi approves. FOCUS moves to focus.thebiggercanvas.com.
- FOCUS's data stays on AWS and shares nothing with anything else.

## Rule: codify the HTML
Every live page comes from code in a repo. No more hand uploads. Every swap gets a row in `log/hosting-log.md`.

## Folders
- `archive/mallys-home-solutions-2026-12-18/`: the Mally's Home Solutions page exactly as Netlify served it. Mally's is paused, not dead.
- `log/hosting-log.md`: every swap on thebiggercanvas.com.
- `log/dns-before-2026-12-18.md`: the DNS records from before the move, for putting things back.

## Steps taken
- **Dec 18, 2026, 10:31 PM:** backed up the live Mally's page from Netlify (11,458,011 bytes, SHA-256 `73991db7062647cd7c90e1cc6f5346b3c701b96553a4906f871bde6201be88fb`) and wrote down the DNS.
- **Dec 18, 2026, 11:05 PM:** made this repo and the holding page. Checked it at the test address: the page loads, and `archive/`, `log/` and this README are not published.
- **Dec 18, 2026, 11:10 PM:** set GitHub Pages' custom domain to thebiggercanvas.com (`CNAME` file). Started the org's domain check on GitHub.
- **Waiting on Malachi:** the DNS switch. Delete A `@` `75.2.60.5`. Add four A records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`. Change CNAME `www` to `the-bigger-canvas.github.io`. Add TXT `_github-pages-challenge-the-bigger-canvas` with value `7fd9f0401a088a26790aeaa2851201`.
- **After that:** turn on Enforce HTTPS, delete the Netlify site `gleeful-manatee-e5ff36` after Malachi's OK, and log the swap.
