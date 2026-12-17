# Personal website

A one-page academic site with two modes: **academic** (CV-style) and **fun** (games and music).
Built with [Astro](https://astro.build) and published by GitHub Pages.

## Updating the site

Everything on the page comes from one file: [`src/data/cv.yaml`](src/data/cv.yaml).

1. Open that file on github.com and click the pencil icon.
2. Change the text, following the pattern of the entries already there.
3. Commit. The site rebuilds itself in about a minute.

Common edits:

| I want to… | Do this |
|---|---|
| Add a paper | Copy an entry under `publications`, change the fields |
| Add news | Add a `date` + `text` pair at the top of `news` |
| Add a rejection | Raise the `count` for that venue under `rejections` (the total adds itself up) |
| Add my photo | Upload it to `public/`, set `profile.photo: photo.jpg` |
| Add my CV | Upload it to `public/`, set `profile.cv: cv.pdf` |
| Add a game | Copy an entry under `fun.games`; set `status` to `playing`, `played` or `plan` |
| Add a show or film | Add a `- name: ...` entry under `fun.shows` |
| Add a game cover | Upload the image to `public/games/`, set `image: games/name.jpg` |
| Add a place to the map | Add a `- country: ...` entry under `fun.journey` with `kind: home`, `current` or `visited` |
| Show a Spotify player | Paste a playlist link into `fun.spotify.playlist` |

## Linking to a tab

Add `#fun`, `#blog` or `#academic` to the address to open that tab directly, for example
`https://sanhtet-sanpai.github.io/#fun`. A section link such as `#publications` also works.

## Visitor counter

Visits are counted privately by GoatCounter; nothing is shown on the site. See the numbers at
https://sanhtet.goatcounter.com. To stop counting, set `goatcounter: ""` in `src/data/cv.yaml`.
To keep your own visits out of the count, open the site once in each of your browsers with
`#toggle-goatcounter` at the end of the address.

## Where things are

- `src/data/cv.yaml`: all content
- `src/pages/index.astro`: the page layout
- `src/styles/site.css`: colours and fonts for both modes
- `public/`: images, PDFs and other files (`og.png` is the picture shown when the link is shared)
- `src/pages/404.astro`: the page shown for a wrong address
- `.github/workflows/deploy.yml`: builds and publishes the site on every push to `main`

## Running it on your own computer (optional)

```bash
npm install
```

```bash
npm run dev
```
