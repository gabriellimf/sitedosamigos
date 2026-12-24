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

## Add a tool

Add one entry to `src/tools/registry.ts` and one folder with the same slug to `src/app/`.

## Add a sound

Put an MP3 file in `public/sounds/` and deploy again. Each roll of the dice plays one of these sounds at random. Sounds of 2 to 6 seconds work best, because the cube turns until the sound ends.

## Gate

```sh
npm run lint && npx tsc --noEmit && npm test && npm run build
```
