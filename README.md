# Eco-Nishati

Independent static reconstruction of the Eco-Nishati Tanzania website. The site uses React, TypeScript, Vite and Tailwind CSS. All pages are pre-rendered to HTML at build time and enhanced with React for the mobile navigation, project filters and contact form.

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

For the production version:

```sh
npm run build
npm run preview
```

The output is in `dist/`. To test the production pages in Chrome, run `npm run test:browser` after building. The test requires Google Chrome installed locally.

## Structure

- `src/routes/` contains the page content.
- `src/components/site/` contains the shared header, footer and page elements.
- `src/lib/images.ts` maps image names to local files in `public/assets/`.
- `src/lib/content.ts` holds the solution, project and product content.
- `src/lib/site-config.ts` holds contact details and optional email configuration.
- `originals/` preserves the supplied image masters and recovered brand marks. These are not copied into the deployed build.
- `docs/assets.json` lists image formats, dimensions and file sizes.
- `docs/audit.md` describes the source comparison and limitations.

To replace an image, place it in `public/assets/` and update the corresponding entry in `src/lib/images.ts`. Use the existing `object-cover` for photographic crops and `object-contain` for product images or logos. Set `--image-position` on an image or its parent to adjust the focal point.

## Contact form

Without configuration, the form opens a prefilled draft in the visitor's email application. It does not claim the message has been sent. To send through EmailJS, copy `.env.example` to `.env.local` and supply the service ID, template ID and public key. The template receives `from_name`, `reply_to`, `phone`, `subject` and `message`. Confirm the recipient and template in the EmailJS account before enabling it. Browser-exposed variables must never contain private keys.

## Cloudflare Pages

After approval, create a GitHub repository and upload this project. Connect the repository to Cloudflare Pages and set the build command to `npm run build` and output directory to `dist`. Select Node.js 22 or newer. Set `SITE_URL` to the final HTTPS origin if it changes. Add the optional EmailJS variables in the build environment only if the integration is ready.

After a deployment has been approved, add `econishati.calrixsoftworks.tech` under the Pages project's custom domains. Follow Cloudflare's domain verification and DNS instructions. If DNS is managed elsewhere, the subdomain normally needs a CNAME to the assigned `*.pages.dev` hostname. Use the exact target shown by Cloudflare. Wait for the certificate to become active before sharing the address.

The site uses root-relative paths and static HTML pages. To migrate to another domain, change `SITE_URL` during the build and connect the new domain. Hosting under a subdirectory would also require changing the asset and link base.

Cloudflare references

- https://developers.cloudflare.com/pages/configuration/build-configuration/
- https://developers.cloudflare.com/pages/configuration/custom-domains/

No deployment, DNS change or GitHub push is included.
