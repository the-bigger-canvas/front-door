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
- **Dec 18, 2026, 11:11 PM:** Malachi switched DNS to GitHub: four A records for `@` (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`), CNAME `www` to `the-bigger-canvas.github.io`, and TXT `_github-pages-challenge-the-bigger-canvas`. Checked on Google and Cloudflare DNS. Email, lead, te, tmp and kagglehackathon were left untouched.
- **Dec 18, 2026, 11:14 PM:** the-bigger-canvas org verified thebiggercanvas.com on GitHub.
- **Dec 18, 2026, 11:25 PM:** deleted the old Netlify app `gleeful-manatee-e5ff36`, owned by the Netlify login for mallyspropertymanagement@gmail.com, with Malachi's OK. It had no form submissions.
- **Dec 18, 2026, 11:35 PM:** logged the night's work in FOCUS (the Hosting record, the front door record and the systems record), in the Dec 18 AI log (version 3, Sort › AI Log), and in Job history.
- **Dec 18, 2026, 11:55 PM:** GitHub's DNS check came back unsuccessful ("Domain does not resolve to the GitHub Pages server"), though the records check out on Google and Cloudflare. Most likely GitHub's lookup still holds the old Netlify address from just before the switch; these records keep for 4 hours, so it should clear by about 3:15 AM. Pressed Check again. Malachi said yes to restarting the check (remove and re-add the domain, as GitHub's docs say for a domain added before a DNS change); the restart waits until the old answer has expired.
- **Still open:** GitHub's HTTPS certificate. Once the check passes, turn on Enforce HTTPS. After that comes the design interview for the real front page (Dec 19).
