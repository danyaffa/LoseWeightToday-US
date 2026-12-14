# Lose Weight Today — Shop Herbalife with Ariel

A one-page landing site (Next.js, deployed on Vercel). It invites visitors, including people using GLP-1 medications who need more protein, to shop at Ariel's Herbalife store:
https://weight-loss-shakes.herbalife.com/en-us/u

## Run
```bash
npm install
npm run dev
```

## Deploy
Import the repo into Vercel. No env vars are required. `NEXT_PUBLIC_SITE_URL` is optional (see `.env.example`).

## Edit details
Phone, email, shop link and video ID are all in `lib/site.js`.

## Compliance notes (US)
- Says on the page that Ariel is a Herbalife Independent Distributor and that this is not an official Herbalife site.
- Has the FDA (DSHEA) disclaimer for structure/function statements, which are marked with *.
- No disease, drug-interaction or GLP-1 replacement claims. The page tells visitors to consult their doctor.
- No testimonials, before/after photos, specific weight-loss amounts or income claims.
- Uses no Herbalife logos or product photos. The video is Herbalife's public YouTube video, embedded with youtube-nocookie and loaded only when the visitor clicks play.
