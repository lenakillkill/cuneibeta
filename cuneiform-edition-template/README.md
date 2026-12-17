# Cuneiform Digital Edition — starter template

A responsive Next.js template for publishing a line-by-line cuneiform edition with expandable evidence panels, category filters, and image lightboxes. Designed for manual entry of all text and media.

## Run locally

1. Install Node.js (20 or newer).
2. In this folder, run `npm install`.
3. Run `npm run dev` and open the local address shown in the terminal.

## Add your own edition

Open `app/page.tsx`.

- Edit the `edition` object for the title, object number, collection, provenance, date, language, editor and introduction.
- Edit the `lines` array. Each line has `number`, `signs`, `transliteration`, `translation`, optional `notes`, and an `evidence` array.
- Evidence `kind` must be `photo`, `tracing`, or `other`.
- Each evidence item can have `title`, `src`, `note`, and `credit`.

Put your media files in `public/materials/` and reference them with paths such as `/materials/tablet-obverse.jpg`. SVG, PNG, JPG and WebP are suitable. For a textual note rather than an image, use `src: ''`.

Example evidence item:

```ts
{ kind: 'photo', title: 'Obverse, line 1', src: '/materials/obverse-line-1.jpg', note: 'Raking light photograph.', credit: 'Photo: Your Name' }
```

You can add as many lines and evidence items as needed. Each line has independent checkboxes and an expandable evidence area. Clicking an image opens a larger view.

## Publish on Vercel

1. Create a GitHub repository and upload the contents of this folder.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the repository. Vercel should detect Next.js automatically.
4. Keep the default build settings and select **Deploy**.
5. For later edits, push changes to GitHub; Vercel will redeploy.

## Before publishing

- Replace all sample metadata, text and placeholder media paths.
- Add image permissions and credits where required.
- Check transliteration conventions, Unicode sign rendering and font coverage on the devices you expect readers to use.
- If you have very large image collections, consider storing the original files in object storage and using optimized derivatives for the page.
