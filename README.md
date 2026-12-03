# Vivek Sengar Portfolio

This is a premium portfolio landing page for Vivek Sengar, built with HTML, CSS, and JavaScript.

## Files

- `index.html` — main portfolio page
- `assets/css/style.css` — styling and responsive layout
- `assets/js/script.js` — navigation, animations, theme toggle, and feedback submission
- `assets/js/supabase-config.js` — Supabase project URL and public anon key
- `supabase/schema.sql` — feedback table and row-level security setup

## How to use

1. Open `index.html` in a browser.
2. Replace placeholder email, phone, and links with real contact details.
3. Add your resume file to `assets/resume/Vivek_Sengar_Resume.pdf`.
4. Update project links and descriptions in `index.html`.
5. To store feedback, create a Supabase project and run `supabase/schema.sql` in its SQL Editor.
6. Copy the project URL and anon/public key from Supabase Project Settings → API into `assets/js/supabase-config.js`.
7. Deploy the site, then view submissions in the Supabase Table Editor under `feedback_messages`.

## Features

- Sticky navigation
- Hero section with premium card and stats
- About section
- Projects showcase
- Skills cards
- Timeline experience section
- Contact form that stores submissions in Supabase, and footer
- Smooth reveal animation and theme toggle

## Customize

Adjust colors, typography, and content in `assets/css/style.css`.
Add real screenshots or images by placing them in `assets/images` and updating markup.
