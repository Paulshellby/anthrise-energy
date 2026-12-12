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

## C&I opening motion
Home starts with a seven-second industrial-campus application visualization. The cabinet in the film comes from the site's existing ANTHRISE image layer, composited over an original illustrative campus plate; it is not a photograph of a customer site. The desktop and portrait H.264 cuts have matching first-frame posters. The film starts muted and inline, plays once, can pause/replay, and stops when the opening scene is left. Reduced-motion and data-saver visitors get the matching still. The rest of Home, Products and the four Solutions remain unchanged. No media is fetched from the design references.
