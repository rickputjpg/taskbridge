# Task Bridge visual identity — 0.1.3

The identity makes the connection to Google Tasks visible: an independent bridge-and-checkmark app logo, with the separate Google Tasks product mark as the destination. The app name and ID remain unchanged.

## Assets

| Asset | File |
| --- | --- |
| Homey icon | ../../assets/icon.svg — monochrome, transparent, 960 × 960 |
| Color mark | ../../assets/brand/taskbridge-mark.svg — blue bridge, teal checkmark |
| Google Tasks product mark | ../../assets/brand/google-tasks.svg — unchanged official asset |
| App Store artwork | ../../assets/images/store-small.png, store-large.png, store-xlarge.png |
| Generated source image | store-cover-bridge-original.png |
| Settings | ../../settings/index.html and style.css |

Primary color: #2563EB; accent: #14B8A6. Settings use system fonts, rounded cards, a text-based connection status, and distinct synchronization, account-change, and disconnect actions. The house → bridge → Google Tasks route explains the purpose without implying an official Google app.

## Homey and accessibility

Homey's dark web interface applies an invert/hue filter to the embedded settings iframe. The page uses a light base and lets the host provide the dark presentation, avoiding a second inversion. Scoped button styles override legacy SDK styles for readable contrast.

Labels, live status, visible keyboard focus, main buttons at least 44px high, and reduced-motion support are provided. Google-access, local-storage, and polling disclosures remain available. Connected Dutch settings and synchronization were checked on a separate physical Homey test installation. Automated tests cover English and reconnect status. A full physical phone test and a separate light-mode Homey session were not performed.

## Provenance

The independent mark is an original project SVG. The Google Tasks icon was obtained from Google's official product page on 25 December 2026: https://workspace.google.com/products/tasks/ . Asset: https://www.gstatic.com/images/branding/productlogos/tasks_2026/v2/web/192px.svg . Google's mark remains separate from the independent app logo.

The App Store cover is AI-generated photographic imagery of a miniature scene, not a real product photograph or a captured Google interface. No official partnership is claimed. The built-in image_gen tool was used; references are google-tasks-reference.png and taskbridge-mark-reference.png. Sharp produced the 250 × 175, 500 × 350, and 1000 × 700 exports.

### Final generation prompt

Use case: photorealistic-natural / product-mockup. Asset type: premium Homey App Store lifestyle cover for the independent app Task Bridge. Create ONE exceptionally polished, genuinely photographic still-life, horizontal 10:7 composition, tightly composed so the concept reads clearly at 250px wide. Main idea: a physical bridge from a smart home to Google Tasks. On a softly textured warm off-white tabletop in a real sunlit contemporary interior, a beautiful small cobalt-blue architectural arch bridge physically connects a small matte white ceramic house on the left to a slim upright smartphone on the right. The bridge should be the central visual, spanning the space and clearly recognizable as a bridge, not a random swoosh. A narrow paper checklist runs naturally over its deck toward the phone. Phone screen is clean white with the EXACT Google Tasks blue check-circle icon from reference image 1 and the readable words 'Google Tasks', and a few very simple tidy checklist rows beneath. Reference image 1 is only the Google Tasks identity reference. Reference image 2 is the new independent Task Bridge bridge-and-check logo; subtly echo its arch shape in the physical bridge, without copying its mark as a flat overlay. Excellent realistic ceramic, matte painted metal, glass and paper materials, small natural imperfections, delicate contact shadows, refined editorial product photography, daylight from upper left, restrained blue / warm ivory palette, shallow but usable depth of field. No humans, no busy desk clutter, no oversized lettering over the photo, no flat infographic, no generic clay illustration or 3D cartoon aesthetic. Absolutely no Homey name, Homey logo or Homey hardware in the image. No misleading official partnership lockup. Bridge, house and entire phone remain fully visible with safe margins. High quality, crisp, understated, approachable.

## Distribution

The artwork belongs to candidate 0.1.3. Updating repository assets or uploading a Draft does not update installed apps or Flows. Athom decides whether App Store materials are accepted. Third-party product assets retain their respective rights.
