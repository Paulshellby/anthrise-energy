# Product navigation and Solutions preview

This branch is for review, not deployment. Serve the branch root to exercise native routes and local assets; do not open index.html directly. For a shareable single file, run:

    python -m pip install Pillow
    python scripts/export-catalog-preview.py ANTHRISE-Website-Preview.html

Open the resulting HTML in a browser. It includes the five site sections, the product catalogue and its scene interactions. Individual catalogue dialogs show the preview model data; legacy full product pages linked externally remain the live version until deployment. Core product thumbnails and scenario artwork are included in the HTML. The live globe and external links still require internet access.

## Review
- Products offers four equipment families and 26 catalogue models. Storage and 12/24 V batteries have second-level filters; old #solar URLs lead to Products. Product detail links carry return filters.
- Solutions retains the four original scenes and their planning rows. The residential scene adds three equipment hotspots. The central next-scene card is removed; the application control group stays.
- The English, Chinese, Spanish and Russian 16.08 kWh AE-LV16314-F detail pages retain the approved maximum continuous charge / discharge ratings of 150 A / 200 A. The separate AE-E-READY-16 is unchanged.
- The 12/24 V battery detail pages no longer use the unrelated capacity-class and communications template. The approved About copy, including around 200 team members and nearly 100 countries, is unchanged.
- The static legacy home markup still backs compatibility; shared CSS and JavaScript supply the revised UI. The four-locale catalogue retains the existing international links and language picker.

## Catalogue to product pilot
Home uses its original opening again; no industrial-campus film or video asset is present. The only new interaction is on the AE-C-VAULT-261 card. Its thumbnail continues into the full-size product image with a short, progressive browser animation. On other browsers and with reduced motion, the same link opens the same product normally. The standalone HTML animates into its local product panel, while the branch uses the actual product page. Other models and the existing Solutions scenes are unchanged.

## About Us globe
The approved About text is unchanged, including the team and country figures. A full Earth sits in a separate desktop column to the right of the story, then centers above the story on phones. The site's own Earth texture is rendered in a restrained dark finish. Visitors can drag, pause rotation, or choose one region/country; selecting it stops the idle rotation and highlights the illustrative route. The globe pauses out of view and respects reduced motion. The single-file preview embeds the same Earth texture and globe code. No reference video, newsletter form or external font is used.

### Solutions and manufacturing revision

- Solutions are explicitly selected. Scrolling, keyboard focus and hotspots no longer change the scene. The four scenes use a short, reduced-motion-aware crossfade. Each has three interactive hotspots and a recommended-solution chooser; suggested inquiries can prefill the contact draft without sending anything.
- The two new warehouse and courtyard images are generated application illustrations, not real customer installations. Outdoor Lighting includes landscape, integrated-solar, split-solar and standby concepts. It remains separate from Products.
- The About globe uses Natural Earth public-domain 1:110m geographic outlines for region/country selection (illustrative geography, not customer locations), plus the existing Earth texture. The approved company copy and figures are unchanged.
- Manufacturing's existing hero and seven stages are preserved. The lower process section uses a cool-steel background with improved card contrast. The offline HTML includes the localized manufacturing walkthrough.

### Contact continuity and daylight revision

- Contact keeps the fixed background layer under the Home dissolve, with a new illustration of the same lake-and-mountain environment framed by a copper-toned terrace. The offline export embeds the background instead of relying on a lost relative URL.
- The residential Solutions photo now shows a sunlit home, rooftop PV, wall inverter and floor battery, with three existing interactive labels repositioned to the equipment. Daylight scenes leave the frame edges bright and keep their shading immediately behind text; the blue-hour lighting scene remains at dusk. Mobile daytime images retain the wide composition.

### Product catalogue scene thumbnails

All 26 existing product cards use the same original model images with silhouette clipping or the original transparent alpha, placed on purpose-matched scene backplates and grounded with light contact shadows. Cabinets, wall units, portable products, RV batteries and balcony batteries use different settings; the preview captions these as illustrative. No detail page, SKU, specification, product image file or link destination was changed. The original scene atlases are optimized WebP, also embedded in the standalone preview.
