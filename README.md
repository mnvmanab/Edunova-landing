# EduNova

Marketing website for EduNova: affordable, structured, mentor-led learning with rewards. Learn today, give back tomorrow.

The main `index.html` now uses the approved blue-and-white design recreated from the supplied screenshot. A real CSS 3D book revolves with scrolling, travels from the hero into the introduction, and opens into readable HTML pages. The homepage does not depend on GSAP or a 3D rendering library.

## Run locally

No installation or build step is needed. From this directory:

```sh
python3 -m http.server 4377 --bind 127.0.0.1
```

Open http://127.0.0.1:4377/index.html. Use an HTTP server so external SVG symbols and fonts load consistently.

## Files

- `index.html`: the main homepage, including all sections and the footer.
- `redesign/theme.css`: design tokens, typography, buttons, cards, and floating animation.
- `redesign/brand.css`: the supplied wordmark across the homepage, existing pages, and book covers.
- `redesign/landing.css`: navigation, hero, book introduction, and responsive layouts.
- `redesign/sections.css`: features, learning steps, rewards, comparison, impact, benefits, downloads, and footer.
- `about.html` and `redesign/about.css`: the redesigned About Us page, using the same light navbar, typography, palette, illustration family, and footer as the homepage.
- `mission.html` and `redesign/mission.css`: the matching Mission page, with its existing purpose, six commitments, impact figures, and join banner.
- `careers.html` and `redesign/careers.css`: the matching Careers page, with existing benefits, hiring status, and Contact route.
- `contact.html`, `redesign/contact.css`, and `redesign/contact.js`: the matching Contact page, accessible validation, email draft preparation, and copy fallback.
- `redesign/landing.js`: menu behavior, keyboard focus, header appearance, and system motion preferences.
- `redesign/book3d.css` and `redesign/book3d.js`: the physical 3D cover, spine, page block, hinged readable pages, and scroll-driven travel/opening.
- `redesign/assets/`: optimized WebP illustrations, original PNG masters, SVG icons, clouds, favicon, and image-generation prompts.
- `redesign/foundation.html`: the retained design foundation review, excluded from search indexing.
- `redesign/index.html`: redirects old preview links to the main homepage, preserving the fragment.
- `redesign/qa/`: saved screenshots from development and final verification.
- `styles.css` and `subpage.js`: the original shared styling and behavior for the existing company, resource, and legal pages.
- `app.js`: retained legacy homepage script; the new homepage does not load it.

All five active pages—Home, About Us, Mission, Careers, and Contact—share the new landing-page design. The six legacy resource and policy pages remain in source but are excluded from active navigation. Homepage links continue to work. Legacy homepage section anchors, including `#hero`, `#book-travel`, and `#book-reveal`, are preserved.

## Content and links

The homepage follows the supplied design. The footer now contains Platform and Company navigation, including Contact. Resource and policy links were removed at the user’s request. App Store and Google Play buttons retain the existing application URLs.

The rewards display and impact figures reproduce the supplied content. Company-specific placeholders in the existing legal templates remain unchanged.

## Assets and accessibility

The illustrations were recreated with the built-in image generation tool using the user's screenshot as reference. Original PNGs and exact prompts are retained in `redesign/assets/illustration-prompts.json`. The illustration assets remain available as optimized WebP files; lower illustrations load lazily. Both animated and static hero book covers now render in CSS with the supplied logo.

Page copy and controls are HTML. The site includes a skip link, semantic sections and comparison table, image alternatives, visible keyboard focus, and Escape and outside-click menu dismissal. System reduced-motion preferences disable decorative animation and smooth scrolling. System reduced-motion preferences also switch the book to its static, readable layout. The 3D sequence now runs on phones too. Below 600px, the same book travels through a reserved lane beside the introduction, opens below the text, and continuously expands its original pages into a full-width reading layout. No duplicate preview or fade transition is used. On wider screens, the live HTML pages open in the physical spread. The spread fits both available width and height, stays below the navbar for a short reading pause, then returns to document flow so it cannot cover later sections. Scrolling upward closes the cover and reverses the rotation. The navigation has a fallback layout when JavaScript is unavailable.

## Editing

Keep homepage styles separate from `styles.css` to preserve the existing subpages. Bump stylesheet/script version query strings in `index.html` when changing those assets. The previous homepage can be recovered from Git history.

## Verification

The replacement homepage was checked in the local browser at 1440px, 1024px, 820px, 390px, and 320px widths. Page widths fit the viewport, book content fits its pages, and store buttons fit their containers. Menu navigation closes the menu and focuses the chosen section; motion controls work. The About link opens the original page, whose home link returns to the replacement homepage.

All 100 homepage references, CSS image paths, accessible control targets, unique IDs, and all ten legacy section/footer anchors pass static checks. The main page has one H1, one main landmark, and one footer; review elements and noindex metadata are removed. JavaScript syntax and whitespace checks pass. Earlier full-page design screenshots are in `redesign/qa/final-homepage-desktop.jpg` and `redesign/qa/final-homepage-mobile.jpg`. The restored 3D cover and open-page states are captured in `redesign/qa/book3d-closed.jpg` and `redesign/qa/book3d-open.jpg`.

The restored book was checked through its revolution, partial hinge opening, fully open readable state, reverse scrolling, and in-book feature link. Animated layouts at 600px, 685px, 820px, and 1440px and phone layouts at 320px / 390px fit without horizontal overflow. The phone layouts now use one continuous 3D book whose pages expand for full-size reading. Pause restores readable static pages; the book returns to document flow when open and leaves later sections unobscured.

## Supplied logo

The user-supplied `Artboard 4@4x.png` is preserved as `redesign/assets/edunova-logo.png`. A lossless transparent WebP version (approximately 8.7 KiB) is used in all eleven pages' headers and footers and on both sides of the 3D book. Light surfaces use its original color; dark pages and blue book covers use a white CSS treatment. The favicon uses the supplied E silhouette. The reduced-motion hero book also uses this asset, replacing the previous illustration with baked-in branding.

Logo paths were checked across all eleven pages. Browser checks covered the homepage, static phone cover, and About page, including the 320px header layout. Current screenshots: `redesign/qa/new-logo-desktop.jpg` and `redesign/qa/new-logo-mobile.jpg`.

## Redesign coverage and navigation

The navbar now stays opaque light blue (`#e9efff`) at the top, after scrolling, and with the menu open. Navigation text and menu icons stay navy. Existing subpage headers use the same background and the original-color wordmark.

The landing page, About Us, Mission, Careers, and Contact have received the full new layout. Help Center, Faculty, For Parents, Privacy Policy, Terms of Service, and Refund Policy have been removed from navigation and footers. Their original files remain available in source. Blog, Guides, and Community do not have dedicated pages in this project.

Verified the navbar background at the hero, after scrolling, with the phone menu open, and on About. Screenshot: `redesign/qa/navbar-light.jpg`.

## About Us redesign

`about.html` now uses the new light navigation and supplied wordmark, a blue illustrated hero, the existing company story, three learning pillars, six value cards, a blue call-to-action banner, and the shared footer styling. All fourteen original main-content paragraphs are preserved. No new team biographies or claims have been added. The Mission link remains available; the Refund Policy link was subsequently removed at the user’s request.

Validated all 74 resource, page, icon, and accessible control references; unique IDs; semantic page landmarks; and CSS image paths. Browser checks passed at 1440px, 1024px, 820px, 390px, and 320px without horizontal overflow or overflowing text. The story anchor clears the fixed header, menu dismissal works, and the pause control pauses both illustrations. Screenshots: `redesign/qa/about-desktop.jpg` and `redesign/qa/about-mobile.jpg`.

## Mission redesign

`mission.html` now matches the homepage and About Us: the light navbar and supplied logo, blue open-book hero, purpose statement, six pastel commitment cards, four existing impact figures, illustrated join banner, and shared footer. The original main copy and commitments are preserved. Get started free leads to the homepage download section for both app platforms; Work with us still leads to Careers.

All 73 resource, page, icon, and accessible control references resolve. Unique IDs, page landmarks, CSS image paths, shared JavaScript syntax, and whitespace checks pass. Browser checks cover 1440px, 1024px, 820px, 390px, and 320px without horizontal overflow or overflowing text. Section anchors clear the fixed navbar; menu dismissal and motion pause work. Screenshots: `redesign/qa/mission-desktop.jpg` and `redesign/qa/mission-mobile.jpg`.

## Careers redesign

`careers.html` now shares the light navbar, supplied logo, blue illustrated hero, pastel benefit cards, rounded blue hiring banner, and footer used by the landing page, About Us, and Mission. All five original paragraphs and six headings are preserved. The existing no-open-roles status remains clear, and Introduce yourself still leads to Contact. No jobs or additional benefits have been added.

All 65 asset, link, icon, and accessible control references resolve; unique IDs, page landmarks, CSS image paths, and whitespace checks pass. Browser checks passed at 1440px, 1024px, 820px, 390px, and 320px with no horizontal overflow or overflowing text. The opportunity anchor clears the fixed header, the Contact route opens correctly, and menu dismissal and motion pause work. Screenshots: `redesign/qa/careers-desktop.jpg` and `redesign/qa/careers-mobile.jpg`.

## Contact redesign

`contact.html` now shares the new light navbar, logo, blue illustrated hero, typography, pastel contact cards, and footer. The four original form fields, email address, location, support hours, and response-time copy are preserved.

The old form displayed a demo success message without sending anything. The new form validates required fields and the email address, then prepares an encoded email draft for `edunovagrievances@gmail.com`. The visitor reviews and sends it from their own email app, or copies the draft as a fallback. The page does not claim delivery, submit to a server, or reset the visitor's fields. Editing a field invalidates the prepared draft. Without JavaScript, the form uses its native email action and the direct email link remains available.

All 77 asset, link, label, icon, and accessible control references resolve. Unique IDs, landmarks, CSS assets, JavaScript syntax, and whitespace checks pass. Browser checks cover empty and whitespace-only required fields, malformed email, valid draft encoding, optional-subject fallback, draft invalidation, and responsive layouts at 1440px, 1024px, 820px, 390px, and 320px. No overflowing text or horizontal page overflow was found. The form anchor clears the fixed header; menu dismissal and motion pause work. Test data was cleared; no email was sent. Screenshots: `redesign/qa/contact-desktop.jpg` and `redesign/qa/contact-mobile.jpg`.

Contact email and draft recipient were updated to `edunovagrievances@gmail.com`. The contact cards also link to Instagram `@edunova_ap` at `https://www.instagram.com/edunova_ap/`.

## Removed navigation sections

Privacy Policy, Refund Policy, Terms of Service, Faculty, Help Center, and For Parents are no longer linked from the five active pages or any of the eleven footers. Contact’s Help Center buttons are also removed. The footer now has Platform and Company groups, with Contact moved into Company. Desktop and phone grids were adjusted for the smaller footer. Legacy page files remain in source.

Static checks pass for all five active pages: 93 homepage references, 65 About references, 64 Mission references, 56 Careers references, and 63 Contact references. All remaining local destinations, fragment targets, and accessible labels resolve. No removed destination remains in active navigation or any footer.

## Book viewport fit and phone animation

The 3D spread now fits both the browser width and the space below the navbar, with a maximum scale on large screens. Projected corner bounds account for rotation, cover opening, perspective, and page-edge shadow, preventing the intermediate hinge pose from becoming too tall. Desktop opening includes a brief fixed reading stage before releasing the spread back into its reserved document slot. Resizing the window or mobile visual viewport recalculates the fit.

The earlier phone cutoff and later two-position preview have been replaced by one continuous book. On phones it revolves in the hero, shrinks into a reserved lane beside the introduction, travels below the copy, and opens. The same two HTML pages then expand continuously into full-width reading pages; no clone, fade, or second book is created. Pages become accessible and interactive after expanding. Scrolling backward reverses the complete sequence. Reduced-motion preferences retain the static layout.

Verified the opened spread below the header in 1440×540, 1024×600, 820×900, and 600×700 browser viewports, with all page content fitting. Phone checks at 390×844 and 320×700 cover scroll-driven rotation, opening, readable source pages, pause/resume, and the feature link without horizontal overflow. Screenshots: `redesign/qa/book-fit-short-desktop.jpg`, `redesign/qa/book-mobile-revolving.jpg`, and `redesign/qa/book-mobile-open.jpg`.

The updated desktop sequence also passes reverse hinge opening, projected fit during the hinge pose, release back into the document slot, and the in-book feature link. The phone book reverses through the reading expansion, hinge opening, travel, and closed cover, with no duplicate IDs or reading links.

## Educoins terminology and animation controls

Reward copy now uses Educoins throughout the active pages, retained preview, and legacy pages, including page descriptions. The balance is 1300 Educoins; Premium notes cost 500 Educoins and the Practice test bundle costs 800 Educoins. The mentor-session redemption has been removed. The pause animation button and its click handlers have been removed from every menu and preview. System reduced-motion preferences remain respected and update the book’s static/animated mode. Earlier pause-control verification notes describe the prior UI. All HTML references pass; the updated rewards labels fit a 320px viewport. Screenshot: `redesign/qa/educoins-mobile.jpg`.

## Continuous mobile book

The mobile and desktop animation now use the same single scene and original page elements. A reserved side lane keeps the mobile travel path clear of the hero and introduction copy. The book stays fully visible throughout the scroll sequence. After the cover opens, those pages expand from the physical spread into a full-width column; the transformation reverses when scrolling upward. Phone reading copy is 14px, with 24px headings (22px on the smallest phones), selectable text, and the existing feature link.

Browser checks at 390×844 and 320×700 sampled the revolution, travel, docking, opening, expansion, and final reading state: exactly one scene, full opacity, no text overlap, and no horizontal page overflow at every sampled position. The expansion boundary reverses without a visible jump; the completed feature link works. Resizing from the phone layout to the 820px tablet spread also passes. The 1440×540 desktop spread remains fitted beneath the navbar. Screenshots: `redesign/qa/mobile-continuous-travel.jpg` and `redesign/qa/mobile-continuous-reading.jpg`.
