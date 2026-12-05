# Sri Divya Kshetra Temple

A photographic, single-page temple concept built with React, TypeScript and Vite. The temple is fictional. The photographs depict other places and objects; schedules, heritage notes and festival dates are illustrative. Neither enquiry nor donation sends data or processes money.

## Run locally

Tested with Node 24.11.1 and npm 11.6.2. From this directory:

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. For a production preview, run `npm run build` and `npm run preview`. Deploy the contents of `dist/` at the root of a static host. No secrets, backend, external image server or environment variables are required.

## Edit the experience

- `src/data/temple.ts`: identity, navigation, contact and social links, heritage notes, sample schedules, sevas, festival dates and gallery captions. Times use zero-padded 24-hour `HH:mm` in the configured timezone. Closing times are exclusive; overlapping periods are supported. Use ISO festival timestamps with explicit offsets. Expired events are excluded from the countdown.
- `src/types/` and `src/utils/`: content shapes and tested schedule helpers. `src/hooks/` contains the local clock hook.
- `src/components/layout/`, `sections/`, `ui/`, `animations/`: page structure, editorial compositions, shared controls and optional motion. The gallery and enquiry flows use a native modal dialog. The festival rail has touch and button controls and no autoplay.
- `src/styles/`, `src/index.css`, `src/assets/mark.svg`: theme tokens, responsive styles and custom temple mark.
- `public/images/` and `public/credits.html`: responsive local WebP derivatives, photographer credits, licence links and adaptation notices. Retain attribution and applicable licence terms when redistributing photographs.
- `index.html`: static SEO and Open Graph metadata. Update the title and description when renaming the temple; use an absolute social-preview image URL and canonical URL once a production domain exists.

## Validation

```sh
npm run typecheck
npm run lint
npm test
npm run build
npx playwright install chromium
npm run e2e
npm audit
```

The browser suite serves the existing production build on `127.0.0.1:4279`; rebuild first after edits. It checks layout at 320, 390, 768, 1440 and 1920 pixels, local image decoding, anchor targets, mobile navigation, modal focus restoration, gallery keyboards, the carousel, reduced motion, animated scrolling and automated WCAG rules. Screenshots are generated in `test-results/` (not committed). Automated checks do not substitute for assistive-technology testing, real-device review or field Core Web Vitals measurements.

## Before a real launch

Verify all content with temple representatives, replace sample dates and schedules, supply approved address/contact details, configure social profiles, replace the map placeholder with an approved map and set its directions URL. Replace the fictional identity in metadata and credits. Review historical copy and photo permissions. Keep demo labels until actual enquiry, donation and privacy workflows have been separately designed and approved.
