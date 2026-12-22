# Abdurabu Saleh, data analyst portfolio

Live at https://abdurabu-portfolio.vercel.app (English and Arabic, dark and light).

## What is on the site

- **Case studies** that open with the finding, followed by the checks and limits behind it
- **Retail dashboard** with cross-filtering, on a cleaned UK retail dataset
- **SQL console** running SQLite in the browser on 3,229 films (loads on the first query)
- **Contact form** that opens WhatsApp or email with the message filled in

Built with React, TypeScript, Vite and Tailwind CSS. The charts are plain SVG and HTML.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # output in dist/
```

## Where to change things

| What | Where |
| --- | --- |
| All text, in both languages | `src/content.ts` |
| Email, phone, links, CV path | `profile` at the top of `src/content.ts` |
| CV file | `public/Abdurabu_Saleh_Ali_CV.pdf` |
| Colours | the variables at the top of `src/index.css` |
| Case study chart values | `src/components/Work.tsx` |

## Rebuild the data and images

The raw datasets are not in this repository. Pass the folder that contains them:

```bash
node scripts/build-data.mjs "path/to/dataset/folders"
node scripts/build-images.mjs
```

`src/data/orders.json` is an anonymised index and has no script here.
