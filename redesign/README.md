# EduNova design assets

All five roadmap steps are complete. The production entry point is the repository's main `index.html`; `redesign/index.html` redirects there. Review-only labels and search-indexing restrictions have been removed from the main homepage.

This folder holds the homepage CSS, JavaScript, illustrations, vector assets, original generation prompts, retained foundation review, and QA screenshots. See the root README for local setup and file responsibilities.

The design now combines the approved blue-and-white layout with a real CSS 3D book. Its cover, spine, page block, and inner pages revolve with scrolling, travel into the introduction, and open. The page copy remains HTML. Phones below 600px use the same continuous traveling book, whose original pages expand for full-width reading. Reduced-motion preferences use the static readable layout. About Us, Mission, Careers, and Contact share the new design; the six legacy resource and policy pages remain in source but are excluded from active navigation. The footer now contains only Platform and Company groups, as requested.

## Final verification

Static checks cover homepage assets, links, accessible control targets, CSS image paths, unique IDs, semantic page structure, and every legacy section/footer anchor. JavaScript syntax and whitespace checks pass. The homepage redesign leaves the legacy styles and scripts available for pages awaiting redesign.

Final desktop and phone screenshots are saved as `qa/final-homepage-desktop.jpg` and `qa/final-homepage-mobile.jpg`. Earlier step screenshots remain available for comparison.

The final root homepage also passed browser checks at 1440px, 1024px, 820px, 390px, and 320px widths. Cross-page navigation to About and back to the new homepage works. The menu closes and focuses selected sections, motion controls work, and production image paths load. Small label and footer text contrast was strengthened while retaining the approved palette.

## Restored 3D book

`book3d.css` builds the physical front and back covers, spine, page edges, and hinged inside page. `book3d.js` maps scrolling to a full revolution, travel into the introduction, cover opening, a viewport-fitted reading pause, and return to normal document flow. The same HTML pages remain selectable, accessible when opened, and include the working Explore features link. Scrolling backward closes and revolves the book in reverse. No rendering library or GSAP CDN is required.

Verified the closed cover, revolution, intermediate opening, fully readable spread, reverse scrolling, and the feature link. The open book moves out of view with its section rather than covering the feature grid. Checked 600px, 685px, 820px, and 1440px animated layouts and 320px / 390px phone layouts: page content fits and there is no horizontal overflow. Pausing animations returns the same pages to a readable static layout, removes inert state, and restores the illustrations. Reduced-motion preferences use this same static path.

Book screenshots: `qa/book3d-closed.jpg` and `qa/book3d-open.jpg`.

## Supplied wordmark

The supplied logo is stored as `assets/edunova-logo.png` and a lossless `assets/edunova-logo.webp`. `brand.css` applies the wordmark throughout the active site and its 3D/static book covers. The original teal is used on light surfaces, with white treatments on dark and blue surfaces. `assets/favicon.svg` embeds the original supplied E silhouette. Branding screenshots are saved as `qa/new-logo-desktop.jpg` and `qa/new-logo-mobile.jpg`.

## About Us

The new `../about.html` shares the homepage navigation, logo, colors, font, cards, and footer styles. `about.css` adds the illustrated hero, story layout, three learning pillars, six values, and call-to-action banner. All fourteen original content paragraphs are preserved. Browser checks cover 1440px through 320px, local navigation, menu controls, and motion pause. All 74 references and accessible targets resolve. Screenshots are `qa/about-desktop.jpg` and `qa/about-mobile.jpg`. Mission, Careers, and Contact have since been redesigned too. The six legacy resource and policy pages have been removed from active navigation.

## Mission

`../mission.html` and `mission.css` extend the same visual system with an open-book hero, original purpose copy, six commitments, existing impact figures, and a student illustration in the join banner. The page uses the shared navigation, motion controls, logo, icons, and footer styles without changing the homepage or About Us. Original main content is preserved. All 73 references resolve; responsive and interaction checks pass from 1440px through 320px. Screenshots: `qa/mission-desktop.jpg` and `qa/mission-mobile.jpg`.

## Careers

`../careers.html` and `careers.css` carry the same visual system into the existing careers content: student mascots in the hero, three pastel benefit cards, and an illustrated blue hiring banner. The original no-open-roles status and Contact destination are preserved along with all five paragraphs and six headings. All 65 references resolve. Browser checks cover 1440px through 320px, section positioning, the Contact route, menu dismissal, and motion pause. Screenshots: `qa/careers-desktop.jpg` and `qa/careers-mobile.jpg`.

## Contact

`../contact.html`, `contact.css`, and `contact.js` add the matching Contact layout and replace the old demo confirmation with validation and a reviewable email draft. All original fields and contact details are preserved. The visitor opens an email app or copies the draft; the page never claims a message was delivered. All 77 references resolve. Browser checks cover validation, encoding, draft updates, the section anchor, menu and motion controls, and responsive layouts from 1440px through 320px. Screenshots: `qa/contact-desktop.jpg` and `qa/contact-mobile.jpg`.

Contact now uses `edunovagrievances@gmail.com` for its email links and prepared drafts and includes Instagram `@edunova_ap`.

## Navigation cleanup

Removed Privacy Policy, Refund Policy, Terms of Service, Faculty, Help Center, and For Parents from active navigation and all footers. Removed Contact’s Help Center buttons. The smaller responsive footer keeps Platform and Company, with Contact in Company. The six original page files are retained in source. All remaining active-page links and accessible references pass static checks.

## Viewport fit and phone animation

`book3d.js` now fits projected geometry to both width and available height, below the fixed navbar, with a capped maximum scale. A short desktop reading stage releases smoothly into the document slot and reverses on upward scrolling. Phones use one continuously visible book: it revolves, travels through a reserved lane beside the copy, opens below the introduction, and expands its original pages into a readable full-width column. Pausing and reduced motion still restore the static path.

Checks cover opened-page fit in 1440×540, 1024×600, 820×900, and 600×700 viewports and phone animation/reading at 390×844 and 320×700. Menu pause/resume and the phone feature link pass. Current screenshots: `qa/book-fit-short-desktop.jpg`, `qa/book-mobile-revolving.jpg`, and `qa/book-mobile-open.jpg`.

The updated desktop sequence also passes reverse hinge opening, projected fit during the hinge pose, release back into the document slot, and the in-book feature link. The phone book reverses the complete sequence to its closed cover, with no duplicate IDs or reading links.

## Educoins and menu cleanup

All reward copy uses Educoins, including the retained foundation preview. The balance is 1300 Educoins, with 500 Educoins for Premium notes and 800 Educoins for the Practice test bundle. The mentor-session redemption and pause animation controls have been removed. The shared scripts retain system reduced-motion handling. Earlier pause/resume verification notes describe the prior UI. Active-page links pass checks, and the reward card fits a 320px viewport. Screenshot: `qa/educoins-mobile.jpg`.

## One continuous book on mobile

Removed the cloned preview, fade, and position switch. The same original scene now travels past the introduction in a reserved side lane, opens below the copy, then continuously expands its two original page elements into full-width reading pages. Reverse scrolling returns through every phase. Pages become selectable and interactive after expansion; the reduced-motion fallback remains available.

390×844 and 320×700 scroll samples show one scene at full opacity, no overlap with surrounding copy, and no page-width overflow. Reading copy is 14px; all content fits and the feature link works. The expansion boundary reverses smoothly. Tablet resizing and the compact desktop spread also pass. Screenshots: `qa/mobile-continuous-travel.jpg` and `qa/mobile-continuous-reading.jpg`.
