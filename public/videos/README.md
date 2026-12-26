# Videos

The hero background video currently streams from a Pexels URL configured in
`src/data/site.ts` (`site.heroVideo`), with `public/images/brand/banner.png`
as the poster/fallback image.

To self-host a background video instead, drop an optimized, muted, looping
MP4 here (keep it small — ideally under ~8 MB) and set `site.heroVideo` to
`/videos/<file>.mp4`.
