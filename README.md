# Screening Runtime Tally Static Site

This is a plain HTML, CSS, and vanilla JavaScript marketing site for Screening Runtime Tally, a Chrome extension for film-festival programmers, screeners, indie film curators, and festival operations teams.

## Files

- `index.html` is the main launch page.
- `privacy.html` is the plain-English privacy policy.
- `terms.html` is the terms of use page.
- `styles.css` contains all layout and visual styles.
- `script.js` contains navigation, footer year, form placeholder behavior, smooth scrolling, and the hero demo.

## Edit the Chrome Web Store Link

Search for:

```text
#coming-soon
```

Replace it with the final Chrome Web Store URL when the extension listing is live.

## Edit the Contact Email

Search for:

```text
jonathan@runtimetally.com
```

Replace it with the product support or founder email address. Update it in `index.html`, `privacy.html`, and `terms.html`.

## Promotional Images and Screenshots

Recommended asset paths:

```text
assets/promo-440x280.png
assets/screenshot-extension.png
assets/icon-128.png
```

The Open Graph and Twitter image tags currently point to:

```text
https://runtimetally.com/assets/promo-440x280.png
```

After deployment, place the promotional image at the matching path.

## Deploy to GitHub Pages

1. Create a new GitHub repository.
2. Add these files to the repository root.
3. In GitHub, open **Settings > Pages**.
4. Choose the main branch and root folder.
5. Save, then use the generated GitHub Pages URL.

## Deploy to Netlify

1. Create a new Netlify site.
2. Connect the repository or drag the site folder into Netlify.
3. Use no build command.
4. Use the repository root or uploaded folder as the publish directory.

## Deploy to Cloudflare Pages

1. Create a new Cloudflare Pages project.
2. Connect the repository.
3. Set the build command to empty.
4. Set the output directory to `/` or leave it as the project root.

## SEO Placeholders

Search for:

```text
https://runtimetally.com
```

Replace it with the final production website URL in `index.html`, including the canonical link, Open Graph tags, Twitter tags, and JSON-LD structured data.
