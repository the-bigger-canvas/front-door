# Hosting log: thebiggercanvas.com

Every time something goes up or comes down on thebiggercanvas.com, www, or one of its non-Technically-Enabled subdomains (like focus), it gets a row here. Same format as the Technically Enabled log for te and tmp.

| Date | Address | What changed | How | How to undo |
|---|---|---|---|---|
| 2026-12-18, 10:31 PM | thebiggercanvas.com | Backup saved of the live Mally's Home Solutions page. Nothing taken down. | Copied exactly as Netlify serves it (site `gleeful-manatee-e5ff36`): one file, 11,458,011 bytes, SHA-256 `73991db7062647cd7c90e1cc6f5346b3c701b96553a4906f871bde6201be88fb`. Kept in this repo at `archive/mallys-home-solutions-2026-12-18/index.html`, on the Mac in Downloads, and in the chat. DNS written down in `log/dns-before-2026-12-18.md`. | Nothing to undo. The page is still live on Netlify. |
| 2026-12-18, 11:11 PM | thebiggercanvas.com, www | Mally's page (Netlify) swapped out for the holding page (GitHub Pages, this repo). | Malachi changed DNS: deleted A `@` `75.2.60.5`; added A `@` `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; changed CNAME `www` to `the-bigger-canvas.github.io`; added TXT `_github-pages-challenge-the-bigger-canvas`. The org verified the domain on GitHub at 11:14 PM. Checked on Google and Cloudflare DNS: email records, lead, te, tmp and kagglehackathon untouched. HTTPS waits on GitHub's certificate. | While the Netlify site still exists: put back A `@` `75.2.60.5` and CNAME `www` to `gleeful-manatee-e5ff36.netlify.app`. After it's deleted: publish `archive/mallys-home-solutions-2026-12-18/index.html` from this repo instead. |
| 2026-12-18, 11:25 PM | gleeful-manatee-e5ff36.netlify.app | Deleted the old Netlify app that served the Mally's page. Netlify is no longer used for thebiggercanvas.com. | Malachi's go-ahead. The app was owned by the Netlify login for mallyspropertymanagement@gmail.com (Google sign-in). Checked first: forms were never turned on, so there were no submissions to lose, and its domains already showed "Waiting for DNS". Deleted from Manage, under Disable, move, or delete. | Can't be undone on Netlify. To bring the Mally's page back, publish `archive/mallys-home-solutions-2026-12-18/index.html` from this repo. |

## Plan (Dec 18, 11:05 PM)
- thebiggercanvas.com moves off Netlify to GitHub Pages, published from this repo. A holding page goes up first.
- Then it becomes the public front page: what The Bigger Canvas is, public stats, and the three legs (Malachi, Technically Enabled, AfterHours Academy), each routing to its own place.
- Private apps sit on their own addresses behind sign-in. FOCUS moves from focus.malachicollins.org to focus.thebiggercanvas.com and stays on AWS.
- Rule: codify the HTML. Every live page comes from code in a repo. No more hand uploads.
