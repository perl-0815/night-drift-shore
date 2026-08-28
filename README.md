# Night Drift Shore

A quiet, textless nighttime shoreline built with Next.js App Router, TypeScript, and Three.js.

## Local development

```bash
npm install
npm run dev
```

The scene is visible only from 20:00 through 04:59 in the visitor's local time. At other hours the route intentionally renders a black screen.

## Adding drift objects

Place artwork in `public/drift/`, then edit `app/config/driftObjects.ts`. Set the matching entry's `imageAvailable` field to `true`. Appearance weight, size, glyph, strandability, and motion are controlled in the same entry.

## Adding ambient audio

Place the looping wave track at `public/audio/wave.mp3` and the touch sound at `public/audio/tap.mp3`. The wave fades in quietly after the first pointer interaction, and the touch sound plays on each click or tap. The scene remains functional when either file is absent.

Set `SITE_URL` to the deployed origin when not deploying on Vercel so social image URLs resolve to the correct host.
