# sitedosamigos

Tools for parties with friends. The site opens on a TV for the whole room, and also on desktop and phone. It works with a TV remote control, a keyboard, a mouse or touch.

The lowest supported browser is Chrome 85, for the built-in browser of older TVs.

## Run

Requires Node.js 22.18 or later in the 22 line, or Node.js 24.

```sh
npm install
npm run dev
```

Open http://localhost:3000.

## Environment variables

The karaoke search needs `YOUTUBE_API_KEY`. Without it, only the search does not work.

1. Create a project in the [Google Cloud console](https://console.cloud.google.com/).
2. Turn on "YouTube Data API v3" for the project.
3. Create an API key and restrict it to that API.
4. Copy `.env.example` to `.env.local` and put the key there. For the deployed site, add the same variable in the Vercel project settings.

YouTube allows 100 searches a day for each project.

## Add a tool

Add one entry to `src/tools/registry.ts` and one folder with the same slug to `src/app/`.

## Add a sound

Put an MP3 file in `public/sounds/` and deploy again. Each roll of the dice plays one of these sounds at random. Sounds of 2 to 6 seconds work best, because the cube turns until the sound ends.

## Gate

```sh
npm run lint && npx tsc --noEmit && npm test && npm run build
```
