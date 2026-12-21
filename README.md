# Savannah Grace Creative — React + Vite

This is a source-code migration of all eight supplied HTML pages. The existing live website has not been altered or deployed.

## 1. Run in VS Code

Unzip the archive, open the `savannah-grace-creative-react` folder in VS Code, and open Terminal → New Terminal.

Use a recent Node.js 24 release (24.15 or newer; the project was tested with 24.24). Check with `node -v`.

```bash
npm ci
npm run dev
```

Open the local address printed by Vite in your browser (normally http://localhost:5173). Press Ctrl+C in the terminal to stop it. No deployment occurs.

## 2. Restore your original assets

Only the eight HTML files were provided. The exact appearance cannot be recreated until your CSS and images are restored.

1. Copy the **contents of your existing images folder** into `public/images/` (not into a second nested images folder). Keep every filename, space, subfolder, and capitalization intact.
2. Copy your original `styles/styles.css` into `src/styles/styles.css`, replacing the comment-only placeholder.
3. In `src/main.jsx`, remove the import of `./styles/preview.css`. It is a temporary fallback with basic readable spacing, colors, and video layout, not your original design.
4. If your original stylesheet references images using paths like `../images/example.jpg`, adjust those CSS references to root-relative `/images/example.jpg` so Vite can use the public folder. Restore any additional fonts or assets referenced by the stylesheet.
5. Consult [ASSETS.md](ASSETS.md) for the 19 distinct image paths found in your original HTML.

Your Google Fonts and Font Awesome links are kept in the root index.html. Bootstrap is imported locally through npm (no duplicate CDN Bootstrap scripts). YouTube embeds and other external links remain in the migrated pages; they require internet access.

## 3. Where to edit

```text
savannah-grace-creative-react/
  index.html                 # App shell, original fonts, metadata
  package.json               # Dependencies and commands
  package-lock.json          # Exact dependency versions
  vite.config.js
  netlify.toml               # Netlify build settings
  public/
    _redirects               # Old URL redirects and SPA fallback
    images/                  # Copy your original images here
  src/
    main.jsx                 # React entry point and CSS imports
    App.jsx                  # Page routes, title, scroll and legacy URLs
    components/
      Navbar.jsx             # Shared menu and mobile toggle
      Footer.jsx             # Shared credits/social links
      WorkInquiry.jsx        # Shared call-to-action
    pages/
      Home.jsx
      About.jsx
      Content.jsx
      Design.jsx
      CloverCatCafe.jsx
      Development.jsx
      Art.jsx
      Contact.jsx
    styles/
      styles.css             # Replace with your original CSS
      preview.css            # Temporary fallback
  tests/
    smoke.mjs                # DOM-based test of the production bundle
```

### Route map

| Old URL | New URL | Page |
| --- | --- | --- |
| /index.html | / | Home |
| /about.html | /about | About |
| /content.html | /content | Content |
| /design.html | /design | Graphic Design |
| /clovercatcafe.html | /design/clover-cat-cafe | Clover Cat Cafe |
| /coding.html | /development | Development |
| /art.html | /art | Fine Art |
| /contact.html | /contact | Contact |

The Design dropdown links to the Design portfolio and the existing Clover Cat Cafe case study. The Clover portfolio thumbnail also links to the case study. To add another case study, create a new component in src/pages, import it and add its route to the pages array in App.jsx, then add a NavDropdown.Item in Navbar.jsx. For internal navigation, React Router Link/NavLink uses a `to` prop rather than `href`; ordinary external links still use anchors.

### Migration choices

- Kept the text, image filenames, original CSS class names, page sections, five video URLs, social/contact details and project links.
- Fixed malformed lists and unmatched/nested HTML tags, eliminated the duplicate footer text on Content, and moved shared footer content into reusable components.
- Normalized relative image paths to root-relative URLs for nested routes. No image file has been renamed.
- Internal portfolio links now open in the same tab; existing external link targets are preserved with safe rel attributes.
- Contact and Content omit Work Inquiry as before. A shared container wraps the footer; check spacing with your real stylesheet.
- Made the logo link to the homepage and added accessible labels to navigation/social controls.
- Kept individual document titles, with a corrected Contact title (the original said Home). The original common meta description remains. React is client-rendered; if organic search or social previews are important, consider route-specific prerendering in a future enhancement.
- No new case-study text was invented; the supplied Clover page is an introductory draft.

## 4. Verify and preview

```bash
npm test
npm run preview
```

Tests build the project and execute the production JavaScript in a simulated DOM. They exercise all eight pages, confirm shared footer and work inquiry behavior, assert the five video embeds exist, open and use the Design menu, test the mobile toggle and closure behavior, and check legacy URL and hash navigation.

A successful build does NOT mean missing image files are present. After restoring assets, manually check all eight pages at mobile/desktop sizes, verify logo/images/links/videos, refresh a nested route, and confirm your original spacing and colors. DOM tests cannot assess real browser layout or external video playback.

## 5. Deploy later (only once you're ready)

No hosting or GitHub settings have been modified. Keep the existing project and production deployment as a backup.

1. Push this project to a new GitHub repository (exclude node_modules, dist and local secrets).
2. Create a separate temporary Netlify preview site to validate it, without assigning your custom domain.
3. When you're satisfied, link your existing Netlify site to the new repository, keeping its existing custom domain and DNS settings. Use project root, build command `npm run build`, publish directory `dist`, and Node 24 as configured in netlify.toml.
4. Verify old .html links and fresh loads of nested routes on the preview environment before production cutover. The public/_redirects file is copied to dist automatically. It defines permanent redirects for the old content pages and a final 200 rewrite to index.html for React Router. The actual index.html is kept as the SPA entry; the router handles /index.html as a legacy alias in the client to avoid conflicting with the fallback.
5. Once live, check all links and refresh routes; retain the previous deploy for rollback.

You do not need to buy a new domain. This package does not deploy anything automatically.
