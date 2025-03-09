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
- The Github repository
- Sanity.io (for project settings and access to the CMS called Sanity Studio)
- Vercel (deployment and hosting)

## Deployment
Vercel automatically builds and deploys when we commit to Git. See URLs and branch setup below:
Production URL: https://immersions.site/ (main branch)
Stage URL: https://stage.immersions.site/ (develop branch)

## Design sketches
Figma document can be found here: https://www.figma.com/file/YGfH9g77Bh7WjfS7eYvEzP/Immersions?type=design&node-id=0%3A1&mode=design&t=oKYhhjmQ0R3Hj3bO-1

## Technical information
The project is built using Tailwind CSS, Next.js 14 and Sanity.io (used for data storage and CMS). For the being it is hosted on Vercel which relies heavily on caching for performance reasons. In Next.js we're using the App-router and the Sanity Node SDK to request data. 

### Sanity setup
All the document and field definitions can be found in `/src/studio/lib/schema/`. This is the "database" setup, where we create the data structure. You can find the queries and the fragments (parts of the queries) in the same folder. When you fire up the project you can navigate to `http://localhost:3000/studio` which is the CMS-part of the system. Other URLs can be found in the setup configred in `src/app`.

### Video hosting
The video background files (located in `public/video`) are hosted at the Monument-server (`https://cdn.mnmt.no/immersions/video/`). We're using the CDN-server due to the faster load time (due to the use of Cloudflare Proxy). If the files need to be updated then please contact Monument Administrators (Hallvard Müller, Robert Sæther).

### Cache invalidation
Each time content is updated in the CMS then Sanity sends a webhook-request to `/api/cache/revalidate` to invalidate the site cache.

### Mailchimp integration
We wanted a bare minimalist signup form so we created a custom one. We send an API request to Mailchimp to add a new subscriber to our list. The Mailchimp config is stored in the global site settings (check `/src/studio/lib/schema/singletons/settings.ts`).

#### How to get/renew API key
Log into Mailchimp, click your profile picture in the upper right corner, click "Profile", click "Extras", click "API keys", click "Create A Key", give it a name, click "Generate Key", copy the key. The key is managed via [Sanity Studio](https://www.immersions.site/studio) by going to "Settings" -> "Mailchimp Settings". Add it to the field "API Key" and save.

## TODO / Improvements
- The Newsletter signup form should have reCAPTCHA or Cloudflare Turnstile so that we can prevent misuse/spam
- In terms of WCAG-compliance / Accessibility (a11y):
  - There are still some need for a11y-improvements, but these should probably first be done in Figma (the design sketch tools) which was initially done by Jacopo.
  - There are some elements (for example the date-container on the events and recordings) that looks like buttons. They should be replaced with something that does not look like a button.
  - We should implement a high-contrast mode where we remove the moving background and replace it with something darker to increase the contrast between the background and the white text. We can utilize media queries for this (https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-contrast and developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)

## Getting Started

Copy `.env-sample` to `.env.local´ and add your values.

- NEXT_PUBLIC_SANITY_DATASET - "staging" or "production"
- NEXT_PUBLIC_PRODUCTION_URL - can be left empty for now, unless you have a different development URL than http://localhost:3000
- SANITY_API_READ_TOKEN - this can be generated over at Sanity.io. You need an API token with read access only.
- SANITY_REVALIDATE_SECRET - this can be set to whatever you want.
- SANITY_PREVIEW_SECRET - this can be set to whatever you want.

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