# Deploying to Hostinger (Node.js)
Hostinger's panel labels change over time; if a menu name differs, look for the Node.js / "Web apps" section. Your plan must include Node.js hosting.

1. **Push to GitHub:** `git init && git add . && git commit -m "Initial commit"`; create an empty repo on GitHub; `git remote add origin <repo-url> && git branch -M main && git push -u origin main`.
2. **Connect GitHub:** in hPanel add a Node.js web app and choose the GitHub import option; authorize and select the repo and branch.
3. **Node.js settings:** choose the newest Node version offered that is 20.9 or higher (Next.js 15 requirement). Framework preset: Next.js if listed.
4. **Build command:** `npm run build`
5. **Start command:** `npm run start`
6. **Domain:** attach your domain to the app in hPanel and point DNS as Hostinger instructs (use their nameservers if the domain is registered elsewhere).
7. **SSL:** enable the free SSL for the domain in hPanel, then confirm `https://` loads.
8. **Environment variables:** add those from `.env.example` in the app's settings. `NEXT_PUBLIC_*` values are baked in at build time, so set them **before** building and redeploy after changing.
9. **Verify:** open `/`, each `/tools/...` page, `/blog`, `/sitemap.xml`, `/robots.txt`, and a bad URL (should show the 404 page). Process an image and check the Network tab shows no image uploads. Submit the sitemap in Google Search Console.
10. **Troubleshooting:** *Build fails:* check the Node version and run `npm run build` locally. *Wrong sitemap URLs:* `NEXT_PUBLIC_SITE_URL` was missing at build time. *Blank/502:* confirm the start command and that the app uses the port Hostinger provides (Next.js reads `PORT`). *Out of memory during build:* retry, or build locally and check your plan's resource limits.
