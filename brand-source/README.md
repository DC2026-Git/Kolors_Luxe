# Transparent logo master

`logo-transparent.mov` is a real alpha-channel ProRes 4444 editing master, derived from the supplied white-background MP4. The white background was keyed out and the empty outer margins cropped.

Browser delivery files:

- `public/media/brand/logo-transparent.webm`: VP9 alpha, transparent animated original logo.
- The same colour logo WebM is used in the header and footer on a white curved background.
- Corresponding transparent WebP/PNG stills are included.

The MOV is intentionally outside `public`/`dist`: ProRes is an editing codec, not a substitute for Safari HEVC-with-alpha delivery. Safari receives the transparent still fallback in this build; other compatible browsers receive the WebM animation. Reduced-motion users also receive stills.

For Safari animation, make a genuine HEVC-with-alpha export with a compatible encoder, put it under `public/media/brand`, and set `site.logo.safariHevcAlpha` in `src/config/site.js`. A regular H.265 file or renamed ProRes MOV will not preserve the required browser transparency.

Apple's format specification: https://developer.apple.com/av-foundation/HEVC-Video-with-Alpha-Interoperability-Profile.pdf

The logo component displays the transparent colour logo inside a white curved box in both shared layout areas.
