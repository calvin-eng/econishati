# Source and design audit

## Inputs

The supplied `index (1).tsx` describes the newer home page. It imports a `LiveEnergyPoster` component that was absent from the supplied file and the matching `eco-nishati-spark-main.zip` found in Downloads. The archive supplied the other pages, content, styles and original photographs. The original files were left untouched.

The preview was inspected in a browser. Its brand mark and Calrix mark were recovered from the preview's observed asset references. The archive's `logo.png` differs from the mark shown in the preview and is retained only as an original. The header wordmark and scrolling strip were reconstructed from the visible preview.

## Architecture

The archive used TanStack Start, TanStack Router, Vite and Tailwind. The independent version uses React, Vite and Tailwind with a small static page registry and native links. Build-time pre-rendering creates one HTML file per route. Lovable's build integration and the unused UI component library are omitted. Local font packages provide Inter and Sora.

The original content is retained from the supplied source. Business claims and project descriptions are source content and have not been independently verified.

## Images

The archive supplied local JPEG photographs and a PNG. The preview logo reference depended on Lovable asset hosting. The recovered marks and all displayed photographs are now local. Selected JPEGs were converted to WebP at quality 92 only when the result saved at least 20 percent. Original files are preserved in `originals/`. No generic stock photographs were introduced. The geothermal overview previously pointed to a wind photograph and now uses the supplied geothermal site image, matching the preview's observed reference.

The product catalogue now maps each of its 23 entries to the corresponding preview image. The recovered product images matched the archived originals byte for byte. The industrial project image differed from the archive, so the preview photograph was recovered separately as `project-industrial-preview.jpg`.

The energy poster was reconstructed from the visible preview with animated dashed SVG connections, a floating output badge and a varying illustrative output value. It has no live meter connection. Inner-page panels and the colored footer icons were also reconstructed from the preview.

The About and Projects panels reproduce figures displayed in the preview. Those figures need confirmation before publication.

## Remaining decisions

- Confirm the phone, WhatsApp number and address shown in the preview. They differ from the older archive's contact configuration.
- Supply the original energy poster component if a pixel-accurate recreation is required.
- Confirm the source's company claims and project descriptions before publication.
- Confirm EmailJS ownership and configuration if direct submission is wanted. No real email was sent during testing.
- The preview's other pages were checked against the archive structure and content, but exact visual equivalence to every current preview page has not been established.
