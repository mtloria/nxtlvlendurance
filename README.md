# NXT LVL Endurance

The website for [NXT LVL Endurance](https://www.nxtlvlendurance.com/), built with [Astro](https://astro.build) and hosted on Netlify.

## Develop

Requires Node 22.23.4 or newer (`nvm use` picks the right version).

```sh
npm install
npm run dev      # local site at http://localhost:4321
npm run check    # type-check
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Edit content

| What | Where |
| --- | --- |
| Coaches | `src/content/coaches/*.md` (the file name becomes the URL) |
| Coach photos | `src/assets/coaches/` |
| Race schedule | `src/data/races.ts` |
| Race season label and note | top of `src/data/races.ts` |
| Services | `src/data/services.ts` |
| FAQ | `src/data/faq.ts` |
| Testimonials (section appears once there is one) | `src/data/testimonials.ts` |
| Sponsors | `src/data/sponsors.ts` |
| Email, social links, menu, main button | `src/config.ts` |
| Colors and spacing | top of `src/styles/global.css` |
| Home page numbers and reasons | top of `src/pages/index.astro` |
| Link preview image | `public/og-image.jpg` (1200 × 630) |

### Add a coach

1. Put a portrait in `src/assets/coaches/`. It is cropped to 4:5; set `photoFocus` if the face is off center.
2. Copy an existing file in `src/content/coaches/` and edit it. `role` must be `Head Coach` or `Coach`, and `order` sets the position.

The bio page, coach listings, coach count, and contact form are created automatically. Images are resized and converted to WebP at build time, so full-size photos are fine.

## Deploy

Netlify reads its build settings, headers, and redirects from `netlify.toml`.

### Forms

Forms use [Netlify Forms](https://docs.netlify.com/manage/forms/setup/), with no separate mail service. Turn on form detection in the Netlify dashboard **before** the first deploy, or redeploy afterwards.

The contact page form is named `contact`. Each coach has their own form named after their file, such as `contact-mike-smith`.

To email submissions, go to **Forms > Submission notifications** and add one email notification per form. Recipients who aren't on the Netlify team must click a confirmation link first. Do the same when you add a coach.
