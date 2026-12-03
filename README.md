# Dr Shaukat Portfolio

A portfolio website built with Next.js for Dr. Shaukat Hussain, in English (`/`) and Urdu (`/ur`).

    npm install
    npm run dev      # http://localhost:3000 (English) and http://localhost:3000/ur (Urdu)

- Text, links, contact details and social accounts: `app/content.js` (English) and `app/content.ur.js` (Urdu). Both files have the same shape: when a fact changes, change it in both.
- Layout: `app/components/Home.js`; header, footer, icons and animations in `app/components/`. Both languages are rendered by `app/[lang]/`; `next.config.js` serves English at `/`.
- Colours and spacing: CSS variables at the top of `app/globals.css` (right-to-left and Urdu typography rules are near the end).
- Fonts are self-hosted (SIL Open Font License): Cormorant Garamond and Hanken Grotesk in `app/fonts/`, Noto Nastaliq Urdu in `public/fonts/` (only the Urdu page downloads it).
- Photos live in `public/images/`; set them in the content files as `site.photo` (hero), `about.photo` and `careWell.photo`, each as `[file, description]` (set `site.photo` to `null` to show the "SH" monogram).
- The count-up stats under About are worked out from the content (years since 1998, number of qualifications, countries); confirm them with the client.
- TODO: set `careWell.url` in both content files (the "Visit the Care Well website" button appears once it is set); have a native speaker review the Urdu wording; add certificates, case studies (with consent).
