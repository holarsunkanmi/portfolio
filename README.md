# Mubarak Asude: Portfolio

My personal portfolio site, built with **Next.js (App Router), React and Tailwind CSS**. It showcases eight frontend projects, my experience and skills, and links to my CV.

**Live site:** _add your Vercel URL here_

## Highlights
- A single page with sections for work, about and skills, experience, and contact. Includes a responsive header with a mobile menu
- Project cards with screenshots (optimised with `next/image`), a short description, tech tags, and links to the live demo and the source code
- **Download CV** button serving the PDF from `/public`
- Light and dark themes (follows your system setting, applied before first paint so there's no flash)
- OpenGraph metadata for good link previews
- The content is rendered on the server and pre-rendered as static HTML. JavaScript is only used for the header (theme toggle and mobile menu)

## Accessibility
- Includes a skip link, a single `<h1>`, a logical heading order and labelled landmarks.
- The mobile menu button uses `aria-expanded` and `aria-controls`. <kbd>Esc</kbd> closes the menu and returns focus to the button.
- Decorative screenshots have empty alt text. Every link's name is specific ("Source code for Taskflow").
- Colour contrast meets WCAG 2.2 AA in both themes. Smooth scrolling and animation are disabled when `prefers-reduced-motion` is set.
- The site has **0 axe-core violations** at mobile and desktop sizes, in light and dark themes.

## Editing content
All text, projects and links live in **`src/data/profile.js`**. When an app is deployed, paste its Vercel URL into that project's `live` field and the "Live demo" link appears automatically.

## Running locally
```bash
npm install
npm run dev
```
Then open http://localhost:3000. To deploy, import the repo into Vercel and click **Deploy**.
