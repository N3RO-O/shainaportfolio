# Shaina Margaret Tejada — Portfolio

A one-page portfolio site built from Shaina's résumé: hospitality & food-service experience, skills, training, and education. Plain HTML/CSS/JS — no build step, no framework, so it deploys to Vercel as-is.

## Credits

**Design & Development** — [Tabuzo Portfolio](https://tabuzoportfolio.vercel.app/)  
Built and customized for Shaina Margaret Tejada. All rights to the design and code belong to the original creator.

## Files

```
index.html      → all the page content
styles.css      → colors, type, layout
script.js       → mobile menu + scroll-reveal animation + smooth scroll
assets/
  shaina-headshot.jpg      → hero portrait (pulled from the résumé PDF)
  Shaina_Tejada_Resume.pdf → downloadable résumé (linked in the Contact section)
```

## Design notes

- **Palette**: deep bordeaux (from the graduation gown in her photo) + warm brass/gold (hotel fixtures, service bells) on a linen-cream background — a nod to hospitality and fine dining rather than a generic "tech portfolio" look.
- **Type**: Fraunces (an editorial serif with a menu-card feel) for headings, Inter for body text.
- **Signature detail**: the "Now Seating" place-card tag by her photo, and the "reservation ticket" layout of the Contact section — small callbacks to the hospitality world she works in.

## 1. Put it on GitHub

```bash
cd portfolio
git init
git add .
git commit -m "Initial portfolio"
```

Create a new empty repository on GitHub (no README/license, so it doesn't conflict), then:

```bash
git remote add origin https://github.com/<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

## 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with your GitHub account.
2. Click **Add New → Project**, then select the repository you just pushed.
3. Framework preset: choose **Other** (it's a static site — no build command, no output directory needed).
4. Click **Deploy**. Vercel will give you a live `.vercel.app` URL in under a minute.

Every time you push to `main`, Vercel redeploys automatically.

## 3. Adding more photos later

- **Hero portrait**: replace `assets/shaina-headshot.jpg` with a new image of the same filename, or update the `src` in `index.html` (search for `hero-portrait`).
- **Gallery section**: near the bottom of `index.html` there's a `<section id="gallery">` with three placeholder tiles. Replace each with:
  ```html
  <div class="gallery-tile reveal">
    <img src="assets/your-photo.jpg" alt="Describe the photo">
  </div>
  ```
  Add this to `styles.css` so photos fill the tile the same way the portrait does:
  ```css
  .gallery-tile{ overflow:hidden; padding:0; }
  .gallery-tile img{ width:100%; height:100%; object-fit:cover; }
  ```
- Keep new photos reasonably sized (under ~500KB each) so the site stays fast — any free image compressor (e.g. squoosh.app) works well before uploading.

## 4. Easy tweaks

- **Colors**: all defined as CSS variables at the top of `styles.css` under `:root`. Change `--bordeaux` or `--brass` to shift the whole palette.
- **Copy**: everything is plain text inside `index.html` — search for the section you want to change (`id="about"`, `id="experience"`, etc.).
- **Contact info**: phone/email links are in the `<section id="contact">` block.

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.