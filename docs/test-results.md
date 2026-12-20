# Verification results

- `npm install` completed and generated a lockfile.
- `npm run build` passed TypeScript checking, Vite compilation and pre-rendering for 11 pages.
- `npm run test:browser` passed in Chrome at widths 1440, 768, 390 and 320 pixels.
- Tests checked page headings, horizontal overflow, image decoding, all 44 local image files, internal routes and anchors, the mobile menu, project filtering and required contact form fields.
- No browser console errors or failed local HTTP responses were detected during the test.
- The hero, inner-page panels and footer were visually compared with the original preview and supplied screenshots. Browser checks also cover the energy diagram, shared WhatsApp control and four footer contact buttons.

External social links were checked as links in the rendered pages. No messages were sent and live EmailJS delivery was not tested. The animated energy diagram is a recreation of the unavailable original component and its output value is illustrative.

## Contact map and responsive update

The contact page displays the Google Maps embed immediately using the coordinates
from the live Econishati preview (−6.773082, 39.222138). Google Maps requires an
internet connection. A direct Maps link is provided below the embed.

The navigation remains visible on smaller screens. Tablet layouts retain the
two-column hero, while narrow phones stack the hero content. Catalogue and
project cards use two columns where space permits.

The production build passed. Browser checks passed for 11 routes at 1440, 768,
390 and 320 pixels, including navigation, form validation and 45 local assets.
The automated map check uses a local fixture to verify rendering and the preview
coordinates without depending on Google availability.
