Marketing website for EduNova, an educational platform that pairs the affordability of online learning with the structure, mentorship, accountability, and rewards of a great institution.

Learn today, give back tomorrow. · EST 2026

The centerpiece is a cinematic, scroll-driven 3D book that travels in, settles, and opens to reveal the product story — built with pure HTML/CSS/JS and GSAP.

✨ Highlights
Cinematic hero — a CSS-3D hardcover book that floats in, spirals to center, opens, and then archives up behind the navbar as the next section emerges (GSAP + ScrollTrigger, scrubbed by scroll).
Brand system derived from the logo — azure blue #1488E0, cream #F6ECD3, amber #F4A52A, on deep ink navy #081523.
Fully responsive — desktop, iPad/tablet, and phones (book scales to fit; layout spacing is fluid via clamp()).
Accessible — semantic markup, labelled form fields, keyboard-friendly FAQ accordions, visible focus states, and prefers-reduced-motion support.
No build step — plain static files. Open and go.
📁 Project structure
Edunova Landing page/
├── index.html          # Landing page (hero + cinematic book + all sections)
├── styles.css          # Single shared stylesheet (design tokens + all components)
├── app.js              # Landing-page JS: GSAP book animation, reveals, counters, particles, nav
├── subpage.js          # Shared JS for sub-pages: nav, scroll reveals, contact form
│
├── about.html          # Company → About
├── mission.html        # Company → Mission
├── careers.html        # Company → Careers (no open roles state)
├── contact.html        # Company → Contact (accessible form + info)
│
├── help.html           # Resources → Help center (categories + FAQ)
├── faculty.html        # Resources → Faculty
├── parents.html        # Resources → For parents (benefits + FAQ)
│
├── privacy.html        # Legal → Privacy Policy   (template — see "Legal pages")
├── terms.html          # Legal → Terms of Service (template — see "Legal pages")
├── refunds.html        # Legal → Refund Policy    (template — see "Legal pages")
│
└── .claude/launch.json # Optional dev-server config for the preview tooling
All pages share the same navbar, footer, design tokens, and dark theme.

🛠 Tech stack
HTML5 + CSS3 + vanilla JavaScript (no framework, no bundler)
GSAP + ScrollTrigger (via CDN) — drives the book animation and scroll effects
Google Fonts — Sora (display) + Plus Jakarta Sans (body)
Inline SVG icons (no icon font, no emoji)
🚀 Running locally
It's a static site, so any static server works. From the project folder:

# Python 3
python3 -m http.server 4377

# or Node
npx serve .
Then open http://localhost:4377/index.html.

Opening index.html directly via file:// mostly works, but a local server is recommended (and required for the GSAP CDN + fonts to behave consistently).

🎬 How the book animation works (overview)
The book lives in a fixed full-viewport stage (#bookStage) so it can float above the page. As you scroll, a single GSAP timeline (scrubbed by ScrollTrigger) runs through phases:

Travel — spirals diagonally from the top-right toward center.
Settle — slows, centers, glows, soft shadow appears.
Open — the front cover swings open on a hinge; the two-page spread + caption fade in.
Archive — on further scroll the whole layer slides up behind the fixed navbar (scale + opacity) as the Features section emerges.
Responsive notes:

On phones the book is scaled down (CSS scale on .book-float) so the open spread fits; on phones/tablets it shifts as it opens so the open book stays centered.
prefers-reduced-motion: the book is shown opened and static, particles are disabled.
✅ What you must update before going live
Search the codebase for these and replace:

Item	Where	Current value / token
App Store link	index.html, parents.html, etc. (CTA + store buttons)	https://apps.apple.com/in/app/edu-nova-edu/id6779919602
Play Store link	index.html (store buttons)	https://play.google.com/store/apps/details?id=com.edu.nova&hl=en_IN
Contact email	contact.html	edunovaap@gmail.com
Stats numbers	index.html, mission.html (40% / 3x / 200+ / 100%)	replace with real, verifiable figures
Legal placeholders	privacy.html, terms.html, refunds.html	every amber [bracketed] token
Legal pages (important)
privacy.html, terms.html, and refunds.html are original-content templates — they cover the standard topics (data collection, legal bases, sub-processors, transfers, points/rewards, dispute resolution, refunds, etc.) but do not contain finalised legal text.

Every company-specific fact (legal entity, registered address, effective dates, governing jurisdiction, contact emails, refund window) is shown as a highlighted [placeholder] token.
Each page carries a banner reminding you to finalise it.
Have these reviewed by a qualified legal professional and replace all placeholders before publishing. They are a starting point, not legal advice.
🎨 Customizing the look
All design tokens live at the top of styles.css under :root (colors, fonts, radii, container width, easing). Change those to re-theme the whole site.

🔄 Cache busting
CSS/JS are linked with a version query (e.g. styles.css?v=23, app.js?v=9). When you edit those files, bump the number so browsers fetch the new version instead of a cached copy. (HTML itself is loaded fresh; a hard refresh — Cmd/Ctrl + Shift + R — clears everything during development.)

♿ Accessibility & support
Keyboard-navigable nav, FAQ (<details>), and forms with visible focus rings.
Form fields use real <label>s, semantic input types, and an aria-live status message.
prefers-reduced-motion is respected across animations.
Tested across desktop, tablet (iPad), and phone widths (320–430px).
© 2026 EduNova. Learning that grows with you.
