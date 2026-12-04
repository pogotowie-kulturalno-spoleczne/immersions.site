# Immersions
This is a Next.js app that serves as the webpage for Immersions, the European hybrid music network for cultural peripheries.

## Project Info
- Developer: Robert Sæther
- Content: Laura Bestle Morales
- Designer: Jacopo Severitano
- Project Lead: Karolina Wlazło-Malinowska(?)
- Other stakeholders: Hallvard Müller

## Onboarding
As a developer you should get access to:
- The Github repository (https://github.com/pogotowie-kulturalno-spoleczne/immersions.site)
- Sanity.io (organization "Pogotowie Kulturalno-Społeczne", project `rzvxvj8b`)
- Netlify (deployment and hosting)
- Cloudflare (DNS for immersions.site and the R2 bucket `immersions-media`)

## Deployment
Netlify automatically builds and deploys when we commit to the `main` branch.
Production URL: https://www.immersions.site/

## Design sketches
Figma document can be found here: https://www.figma.com/file/YGfH9g77Bh7WjfS7eYvEzP/Immersions?type=design&node-id=0%3A1&mode=design&t=oKYhhjmQ0R3Hj3bO-1

## Technical information
The project is built using Tailwind CSS 4, Next.js 16 and Sanity.io (used for data storage and CMS). It is hosted on Netlify, which relies heavily on caching for performance reasons. In Next.js we're using the App-router and the Sanity Node SDK to request data. Node.js 24 is required (see `.nvmrc`).

### Sanity setup
All the document and field definitions can be found in `/src/studio/lib/schema/`. This is the "database" setup, where we create the data structure. You can find the queries and the fragments (parts of the queries) in the same folder. When you fire up the project you can navigate to `http://localhost:3000/studio` which is the CMS-part of the system. Other URLs can be found in the setup configred in `src/app`.

### Video hosting
The video background files (copies in `public/video`) are served from the Cloudflare R2 bucket `immersions-media` at `https://media.immersions.site/` (`video/background.mp4`, `video/background.webm`, `images/poster.jpg`). R2 has free egress, so traffic does not count against the hosting quota. To replace a file, upload it with the same key via the Cloudflare dashboard or `wrangler r2 object put immersions-media/video/background.mp4 --file background.mp4 --remote`.

### Cache invalidation
Each time content is updated in the CMS then Sanity sends a webhook-request to `/api/cache/revalidate` to invalidate the site cache.

### Mailchimp integration
We wanted a bare minimalist signup form so we created a custom one. We send an API request to Mailchimp to add a new subscriber to our list. The list ID and data center are stored in the global site settings (check `/src/studio/schema/singletons/settings.ts`). The API key is the `MAILCHIMP_API_KEY` environment variable (Netlify → Site configuration → Environment variables), because the Sanity dataset is publicly readable.

#### How to get/renew API key
Log into Mailchimp, click your profile picture in the upper right corner, click "Profile", click "Extras", click "API keys", click "Create A Key", give it a name, click "Generate Key", copy the key. Set it as `MAILCHIMP_API_KEY` in Netlify and redeploy.

## TODO / Improvements
- The Newsletter signup form should have reCAPTCHA or Cloudflare Turnstile so that we can prevent misuse/spam
- In terms of WCAG-compliance / Accessibility (a11y):
  - There are still some need for a11y-improvements, but these should probably first be done in Figma (the design sketch tools) which was initially done by Jacopo.
  - There are some elements (for example the date-container on the events and recordings) that looks like buttons. They should be replaced with something that does not look like a button.
  - We should implement a high-contrast mode where we remove the moving background and replace it with something darker to increase the contrast between the background and the white text. We can utilize media queries for this (https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-contrast and developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)

## Getting Started

Copy `.env-sample` to `.env.local´ and add your values.

- NEXT_PUBLIC_SANITY_DATASET - "production"
- NEXT_PUBLIC_PRODUCTION_URL - can be left empty for now, unless you have a different development URL than http://localhost:3000
- SANITY_API_READ_TOKEN - this can be generated over at Sanity.io. You need an API token with read access only.
- SANITY_REVALIDATE_SECRET - this can be set to whatever you want.
- NEXT_PUBLIC_SANITY_PREVIEW_SECRET - this can be set to whatever you want.
- MAILCHIMP_API_KEY - only needed to test the newsletter signup.

Then run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## mp4-file conversion
- Extract first frame by using ffmpeg "ffmpeg -i background.mp4 -vf "select=eq(n\,0)" -q:v 3 poster.jpg"
- Convert mp4-file to webm using https://cloudconvert.com/mp4-to-webm