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

The karaoke jury needs `ABLY_API_KEY`. Without it, only the reactions and the scores do not work.

1. Create a free account at [Ably](https://ably.com/) and one app in it.
2. Create an API key for the app. Give it only the capabilities "Publish" and "Subscribe", and only on the channel `karaoke`.
3. Put the key in the same two places as the YouTube key.

## Add a tool

Add one entry to `src/tools/registry.ts` and one folder with the same slug to `src/app/`.

## Add a sound

Put an MP3 file in `public/sounds/` and deploy again. Each roll of the dice plays one of these sounds at random. Sounds of 2 to 6 seconds work best, because the cube turns until the sound ends.

## Add a reaction photo

Put an SVG, PNG, JPG or WebP file in `public/images/reactions/` and deploy again. The ending `.svg` must be in lower case. Each "Socorro" of the karaoke jury shows one of these photos at random.

The repository and the site are public, so use only photos that everyone may see. A photo from a phone can hold the place where it was taken. Remove the location and other metadata before you add a photo.

## Gate

```sh
npm run lint && npx tsc --noEmit && npm test && npm run build
```
