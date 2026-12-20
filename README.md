# Monisha T R: Portfolio

A static, zero-build portfolio site (HTML, CSS, JS). Works on Vercel as is.

## Before you deploy
1. **Photo:** add `assets/profile.jpg` (square or portrait). Until then, the "MT" initials show.
2. **Links:** in `index.html`, replace the `href="#"` on the GitHub and LinkedIn icons and on each "View Project" link (search for `TODO`).
3. **Resume:** `assets/Monisha_TR_Resume.pdf` is already included. Replace it any time with the same file name.

## Preview locally
Open `index.html` in a browser, or run `npx serve .`

## Deploy to Vercel
**Option A: GitHub (recommended)**
1. Create a GitHub repo and push these files.
2. On vercel.com choose **Add New → Project**, import the repo.
3. Framework Preset: **Other**. Leave Build Command and Output Directory empty. Click **Deploy**.

**Option B: CLI**
```bash
npm i -g vercel
cd portfolio
vercel --prod
```

## Customising
- Colors: edit the CSS variables at the top of `styles.css`.
- Text: everything is plain HTML in `index.html`.
- Add project results (accuracy, mAP, floors tested) in each project's "Outcome" line.
