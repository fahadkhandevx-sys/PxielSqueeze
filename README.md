# PixelSqueeze

[PixelSqueeze](https://pixelsqueeze.tech/) compresses, resizes and converts JPG, PNG and WebP images in your browser. Process up to 30 images at once without sending your files to a server.

## Try it online

- [Calculate the size reduction needed for an upload limit](https://pixelsqueeze.tech/tools/image-size-calculator) using just two numbers.
- [Compress an image to 200 KB](https://pixelsqueeze.tech/tools/compress-image-to-200kb) and check the result before submitting a form.
- [Compare JPG, PNG and WebP](https://pixelsqueeze.tech/blog/jpg-vs-png-vs-webp) before choosing an output format.

## Run locally
    npm install
    cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL
    npm run dev                  # http://localhost:3000

## Production (Hostinger Node.js app)
1. Push to GitHub: `git init && git add . && git commit -m init`, create a repo, `git remote add origin <url> && git push -u origin main`.
2. Hostinger hPanel → Websites → Add website → Node.js Apps → import the GitHub repo.
3. Framework: Next.js · Node version 20 or newer (the highest your plan offers) · Build: `npm run build` · Start: `npm run start`.
4. Environment variables: `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` (set before building, since it is inlined at build time).
5. Connect your domain in hPanel and enable the free SSL; then check `/sitemap.xml` and `/robots.txt`.
6. Build fails? Check the Node version, then run `npm run build` locally to see the same error.

## Config
Brand name, URL and file limits: `src/config/site.ts`. Tools and SEO text: `src/config/tools.ts`.

## How it works
`src/lib/image/engine.ts` decodes with `createImageBitmap` (EXIF orientation applied), draws to a canvas and encodes with `toBlob`, then verifies the returned MIME type. For target sizes it binary-searches quality and shrinks dimensions by 15% steps. PNG is lossless, so only dimensions are reduced.

## Docs
See `HOSTINGER_DEPLOYMENT.md` for the full deployment guide and `SEO_KEYWORD_RESEARCH.md` for keyword topics (volumes need verification).

## Not included
Web Workers (processing is on the main thread), automated tests, and a consent banner (add one before enabling analytics/ads for EU/UK visitors).
