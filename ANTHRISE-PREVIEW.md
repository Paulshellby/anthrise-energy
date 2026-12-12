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

### Catalogue edge cleanup and section continuity

- The 24 opaque catalogue sources use separately refined, original-coordinate SVG silhouette masks. These cut out the old light studio floor and background along the enclosure edges without changing the product art, branding, or detail-page source. Two previously transparent sources continue to use their own transparency.
- Products transitions from an illustrative rooftop-solar industrial campus through its forecourt into a titanium-toned catalogue. Category filtering and all model links are unchanged.
- AI-generated architecture and workshop views are illustrative, not documentation of an Anthrise facility, machine or customer installation.
- About uses a separate dawn scene and geographic pins. Click a country marker to focus it and reveal nearby country markers. Shenzhen's China marker is available directly. Dragging resumes a short gentle automatic rotation after a pause; no dropdown or playback controls. Reduced-motion support replaces the automated movement with direct updates.
- Manufacturing presents ten stages with separate incoming-cell staging, busbar/BMS connections, and controlled charge/discharge views. Cell manufacture/formation is upstream; joining method and PACK test protocol depend on the model. See the [module and PACK process benchmark from VDMA/PEM](https://www.vdma.eu/documents/34570/35405938/Production%2BProcess%2Bof%2BBattery%2BModules%2Band%2BBattery%2BPacks%2B%282026-03%29.pdf/c0b5ed59-8713-074d-5db2-fab4fee69410).

### Navigation and original photography update

- The larger global language globe is to the right of Contact on desktop and mobile. The standalone HTML includes English, Simplified Chinese, Spanish and Russian without a network request; the native site's existing language catalogue stays available.
- The previous silhouette experiment has been superseded. All 26 catalogue cards now show the full official image, without masks, crops or blend modes; the already-transparent images can sit on scene backgrounds. The standalone embeds the exact original WebP bytes. Model pages and the production branch were not changed.

### Insights and Energy Advisor

- Separate Insights entry and three evidence-based guides in four languages. The standalone HTML previews the guides in a local panel, while the preview branch has human-readable static URLs for each language and article (canonical, reciprocal hreflang and noindex for review). Do not add sitemap URLs or remove noindex until a publication is approved.
- The Energy Advisor combines a deterministic backup/PV planning worksheet, a searchable curated FAQ, and a sales enquiry draft with optional estimate. Home backup, self-consumption and off-grid are estimates only; balcony, C&I, lighting and distributor leads get the inputs to gather for a human review. No chatbot API, image upload, private customer data feed, form submission or telemetry is connected. An online generative assistant would be a separate server-side integration with rate limits and source grounding; no key should ever be embedded in public HTML.
- Solar assumptions are local to city, system orientation and season. No guessed country averages or generic claims of approval. Battery energy does not imply inverter, peak-power or surge compatibility. On the next design iteration provide model-approved compatibility data and optional measured backup-interval energy to engineering.

### Full pages and the Solutions walkthrough

- The standalone routes Insights (including article pages) and Manufacturing as full document views beneath the shared site navigation. Native Insights articles keep standalone localized URLs; the manufacturing content remains the original ten-stage localized pages. The editorial layout is featured story plus a latest-guides rail.
- Solutions holds the same stage on screen as visitors scroll, using a gentle directional camera push and dissolve from home to commercial to off-grid to lighting. The next/previous controls and tabs land on the same route positions. The four original text and hotspot sets remain, and the Energy Advisor is inline rather than covering the next-stage button. Movement is disabled in reduced-motion mode.
- The offline shared navigation can select all 30 existing site locales. The newer Insights, manufacturing, advisor and some site-specific interface content continue to use the four fully authored locales (English, Simplified Chinese, Spanish, Russian), with documented English fallback for other locales. The large launcher globe remains to the right of Contact.

### Four real Solutions chapters and 26 product dossiers

- The Solutions walkthrough is now four separate, full-width sections in document flow (not a single sticky background). Native scrolling and “Walk into” reach the same next section. Original scene imagery, three hotspots per section and recommendation / inquiry actions remain. No reference footage is reused. Motion respects reduced-motion preferences.
- Each catalogue card now links to its own `#product/<id>` route in the preview shell with model imagery, switchable manufacturer catalogue views, a scannable spec table, selection checklist, available PDF and model-specific email draft. The 26 pages use the same accessible design but different files and records; no proposed design or certified performance is presented as independently verified. Existing live detail URLs are unchanged, allowing preview assessment before any publishing or SEO migration.
- Sparse records use the underlying ANTHRISE PDF when available. PDF-marked development targets remain identified. For the 60 kWh configuration, AC rating is shown as requiring model/order confirmation rather than inferred from the historic slug. The 16.08 kWh floor unit uses 150 A charge / 200 A discharge from the current product data.
- Reference patterns: MotionSites hero motion; Polestar’s dedicated measurements and configurations; Sigenergy’s variant-level specifications. Do not copy imagery or proprietary layouts.

### Selective rollback and Home polish

- Restored the Solutions single-stage walkthrough from fcbb99f, without rolling back the 26 new product detail routes, content pages or multilingual navigation.
- The three commercial storage dossiers use only the existing exterior product view on the website preview. Home artwork is preserved. Open-cabinet figures remain only in existing linked technical PDFs.
- Home now uses application-specific labels instead of “Core product”, and the final Contact landscape extends to the lower edge without the resource strip.
- The header uses the original-design vector path geometry, recolouring the outer letterforms white while preserving the original angular h cutout and brand accents.

### Brighter daytime imagery and original Insights

- All three Insights guides now use an original ANTHRISE selection workflow in the four authored languages, with illustrative inputs stated and no public reference area. The original route and article structure are retained.
- Insights photography and the three daylight Solutions scenes are raised separately from copy overlays. The evening lighting scene is unchanged.
- The Manufacturing walkthrough embeds the original-resolution building photo, and animates the real blue accent on its facade without modifying the logo, structure or manufacturing images. Reduced-motion preference keeps it static.

### Full-bleed product application heroes

- All 26 detail views use edge-to-edge application scenery, with seven settings selected by actual application (balcony, residential/PV utility, residential interior, commercial solar site, IT/backup rack room, RV service bay and portable camping). A left-side gradient preserves text contrast without blurring the image; mobile uses the same scene and a readable lower gradient.
- Product originals remain unchanged in the gallery; the first-screen gallery button opens those originals without leaving the page. Only the two verified transparent product sources appear directly on a matching hero setting. Application imagery is marked illustrative and never described as an approved installation or actual customer site.
- Model codes, measurements, compatibility and document links remain unchanged. The AR naming proposal is separate from this preview; do not rename production, sales records or URLs without a decision.
