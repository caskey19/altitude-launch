# Altitude Ithaca concept site

A concept redesign for Altitude Ithaca (1429 Danby Rd, Ithaca NY), built as a pitch. It is not the official Altitude site, and ordering and payment are turned off.

Public page: https://caskey19.github.io/altitude-launch/

## What's on the page

- A 21+ age check on entry.
- A scroll-driven 3D scene: a cannabis plant grown in code (leaves, buds, pistils and frost) standing on a faceted version of Altitude's mountain logo. It turns, pulls back to show the mountain, moves in close on the top bud, then walks through the menu categories on night violet.
- The store: Altitude's real menu (94 products from their public menu on Dec 11, 2026) with category tabs, search, product details and an order cart saved in the browser. "Reserve for pickup" explains the hand-off to the licensed ordering provider instead of placing an order.
- First visit guide, questions, directions, and the New York OCM warnings and license number in the footer.

Every image is drawn in code: the 3D plant and mountain with three.js, and the product packshots on a 2D canvas. No stock photos and no AI images.

## Files

- `dist/index.html`: the whole site (markup, styles, the menu data, packshots, store and the three.js scene).
- `tools/check.mjs`: checks ids, links, script syntax, the age gate, the required warnings and the concept notice. GitHub Actions runs it before publishing.

three.js 0.180.0 loads from jsDelivr. Marcellus, Figtree and Caveat load from Google Fonts.

## Run and check

Node.js 20 or newer.

```sh
npm start        # http://127.0.0.1:4173
npm run check
```

## Going live

- Menu data is the `MENU` object near the top of the first script. For launch, replace it with the shop's live feed from their ordering provider.
- Hook the "Reserve for pickup" button (`#reserve`) to the provider's checkout or order hand-off.
- Fill in store hours in the Find us section and confirm the license number.

## Publishing

`.github/workflows/pages.yml` runs the check and publishes `dist/` to GitHub Pages on every push to `main`. Keep Pages set to GitHub Actions.
