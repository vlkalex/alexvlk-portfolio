# alexvlk.com

My portfolio. The header is a small 3D scene, the way I work is a chat you can tap through, and each project opens in the style of its own app.

**Live:** [alexvlk.com](https://alexvlk.com)

I designed it by talking it through with AI agents and trying prototypes on my phone. The agents wrote the code.

## Stack

- Next.js 16 with the App Router, React 19 and TypeScript
- three.js for the 3D objects, loaded after the page itself
- CSS Modules for the illustrated sections, and Tailwind CSS 4 for the plain ones
- Deployed on Vercel

## Where things are

```
src/
  app/
    (home)/           The home page, and the projects that open over it
    sealed-market/    The same projects as pages of their own
    bedna/
    how-i-work/
  components/         UI, grouped by section
  content/            All the text and data
  hooks/
  lib/stage/          The 3D scene, without any React in it
    props/            One file for each object
```

A few parts that may be worth a look:

- **3D objects that scroll with the page.** On a computer the canvas is fixed to the window. On a phone it is part of the page, so the browser scrolls the objects and they don't lag behind. See `src/lib/stage/create-stage.ts`.
- **Projects with real links.** A project opens out of its tile as a dialog, using intercepting routes. Open the same link directly and it is a normal page.
- **It works without the extras.** With reduced motion the animations stop, and without WebGL the page is only missing its objects.

## Development

```bash
npm install
npm run dev    # http://localhost:3000
npm run lint
npm run build
```

## License

MIT
