# DNS before the move (Dec 18, 2026, 10:31 PM)

How thebiggercanvas.com was set up before anything changed. Read from Google's public DNS. Use this to put things back.

**Where DNS is managed:** Google's nameservers (`ns-cloud-b1` to `ns-cloud-b4.googledomains.com`), the same place the te record was added. Not Netlify.

| Name | Type | Points to | What it's for |
|---|---|---|---|
| thebiggercanvas.com | A | `75.2.60.5` | Netlify: the Mally's page |
| www | CNAME | `gleeful-manatee-e5ff36.netlify.app` | Netlify: the Mally's page |
| thebiggercanvas.com | MX | `aspmx.l.google.com` (1), `alt1` and `alt2.aspmx.l.google.com` (5), `alt3` and `alt4.aspmx.l.google.com` (10) | Google email. Never touch. |
| thebiggercanvas.com | TXT | `v=spf1 include:_spf.google.com ~all` | Google email. Never touch. |
| lead | CNAME | `mallythearchitect.github.io` | LEAD hub (GitHub Pages) |
| te | CNAME | `technically-enabled.web.app` | Technically Enabled (Firebase) |
| tmp | CNAME | `mallythearchitect.github.io` | The Missing Piece (down) |
| kagglehackathon | CNAME | `te-kagglehackathon.web.app` | AI Fur Good hub (Firebase) |
| google._domainkey | TXT | `v=DKIM1; k=rsa; p=…` (Google's email signing key) | Google email. Never touch. |

Only these names were checked. Leave any record not listed here alone.

**Netlify site:** `gleeful-manatee-e5ff36` (the page answers with `server: Netlify`).
