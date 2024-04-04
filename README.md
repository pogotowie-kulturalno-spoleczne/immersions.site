# Immersions
This is a Next.js app that serves as the webpage for Immersions, the European hybrid music network for cultural peripheriess

## Getting Started

First, run the development server:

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