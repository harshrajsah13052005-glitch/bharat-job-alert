# Bharat Job Alert — starter website

A responsive bilingual (English/Hindi) static website starter built with HTML, CSS and JavaScript.

## Files
- `index.html` — homepage and page sections
- `style.css` — responsive styling
- `script.js` — search, category filters, language toggle and prototype local admin panel

## Run locally
Open `index.html` in a browser. For a local development server, open this folder in VS Code and use the Live Server extension.

## Publish free with GitHub Pages
1. Create/sign in to a GitHub account.
2. Create a new public repository (for example `bharat-job-alert`).
3. Upload `index.html`, `style.css`, `script.js` and this README to the repository root.
4. Open repository Settings → Pages.
5. Under Build and deployment, choose Deploy from a branch, select `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the site.

## Important limitations before public launch
- The sample job cards are explicitly DEMO content. Replace them with carefully verified current notices before publishing.
- The admin panel stores entries in the current browser's localStorage only. It is a prototype, not a secure shared admin system; other visitors will not see entries added there.
- To publish admin entries to all visitors, add a backend/database (for example Supabase or Firebase), secure admin authentication and server-side validation. Never put admin passwords or private API keys in front-end JavaScript.
- Add your own privacy policy, contact details, about page and terms before collecting user information or applying for ad monetization.
- This is an independent private information portal, not a government website. Keep the disclaimer visible and link to official notifications.
- Verify every vacancy, date, eligibility requirement, scheme benefit and application URL on the relevant official source before posting.

## Official reference portals
- India.gov.in: https://www.india.gov.in/
- myScheme: https://www.myscheme.gov.in/
- National Career Service: https://www.ncs.gov.in/
- National Scholarship Portal: https://scholarships.gov.in/
- UPSC: https://upsc.gov.in/
- SSC: https://ssc.gov.in/
- BPSC: https://bpsc.bihar.gov.in/
