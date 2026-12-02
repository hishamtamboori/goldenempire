# Golden Empire

A mobile-first jewellery catalogue for Golden Empire in the United Arab Emirates. Built with Next.js App Router, TypeScript, Tailwind CSS and Framer Motion. The catalogue and enquiry flow use local data. Visitors send enquiries through WhatsApp.

## Run locally

Use Node.js 20.9 or later and npm. From the project directory, run

```sh
npm ci
npm run dev
```

Open [the local site](http://localhost:3000). For a production build, run

```sh
npm run typecheck
npm run build
npm start
```

## Edit the catalogue

Edit `data/products.ts`. Each product has a unique URL slug, display name, category, short description, full description, purity, occasion, finish, stone details and an image gallery. Add a `weight` string when the weight range is known. Set `featured: true` to include the piece in the home page edit. Product routes, search, related pieces and the sitemap use this array.

Place original photos in `public/images/` and reference them with root-relative paths. Every product must have at least one photo. Use descriptive alt text. The sample galleries show the full composition and a detail crop. To replace them with multiple angles, use an array such as

```ts
images: [
  { src: "/images/pendant-front.webp", alt: "Front view of the pendant" },
  {
    src: "/images/pendant-back.webp",
    alt: "Hallmark on the back of the pendant",
  },
];
```

The `editorial`, `heroPhotos` and `instagramPhotos` values in the same file control the editorial photography. The Instagram strip is curated and links to the brand’s profile. Local WebP files pass through Next.js image optimization and responsive sizing. If you prefer Unsplash URLs, `images.unsplash.com` is already allowed in `next.config.ts`.

## Copy, contact and enquiries

- Edit `data/content.ts` for site copy, navigation, filters, labels, page introductions, testimonials and WhatsApp message templates. Product-specific text stays with the product records.
- Replace `WHATSAPP_NUMBER` in `data/config.ts` with the real international number using digits only. The supplied `971XXXXXXXXX` is a placeholder. Every enquiry link and the contact form use this constant.
- Set the verified email, address, map query and working hours in the same config. Until supplied, the contact page directs email enquiries to WhatsApp and shows the UAE service area on the map.
- Add approved quotes and attribution to `copy.voices.entries`. While the list is empty, this section invites customers to share their experiences.
- The contact form opens WhatsApp with the name, optional piece of interest and message filled in. Customers review and send the message themselves.
- The document language and direction are set in `data/config.ts`. For an Arabic edition, translate the copy and product records, set `language` to `ar` and `direction` to `rtl`, and update the metadata locale. Layouts use logical spacing and alignment.

## Deploy to Vercel

1. Push the project to a Git repository and import that repository into Vercel.
2. Select the **Next.js** framework preset and the directory containing `package.json`. Use the default install, build and output settings.
3. Set `NEXT_PUBLIC_SITE_URL` in the production environment to the full canonical HTTPS origin. If omitted on Vercel, the site uses `VERCEL_PROJECT_PRODUCTION_URL`. Local development defaults to localhost.
4. Deploy. After connecting a custom domain, update the canonical origin and redeploy.
5. Check `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` and a product route on the deployed domain. Test the enquiry flow on a phone with the real WhatsApp number.

The brand and product pages pre-render at build time. LocalBusiness (JewelryStore) and Product structured data are included. Theme metadata, PNG app icons, the favicon and social preview image ship with the site. Vercel serves responsive variants using Next.js image optimization. See the [Next.js deployment guide on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs).

## Before the public launch

Confirm the sample catalogue names, product imagery, specifications and brand claims. Supply official contact details, approved client quotes and a final social preview at `public/images/social.jpg`. Check mobile Lighthouse on the production domain after replacing photographs, as media sizes and hosting affect scores.

## Photography

The sample photography is from Unsplash. All names and catalogue details accompanying these images are illustrative.

| Asset             | Source                                                                              |
| ----------------- | ----------------------------------------------------------------------------------- |
| Hero pendant      | [Sama Hosseini](https://unsplash.com/photos/02X9tIJPLC0)                            |
| House editorial   | [Eric Fung](https://unsplash.com/photos/Z0GZrpwcc5Y)                                |
| Bridal portrait   | [Talmiz Ahmad](https://unsplash.com/photos/VqdYvZ5vRwI)                             |
| Heritage bangles  | [Zayed Ahmed Zadu](https://unsplash.com/photos/HQgfLYqIkBA)                         |
| Halo ring         | [Unsplash photograph](https://images.unsplash.com/photo-1605100804763-247f67b3557e) |
| Gold hoops        | [Unsplash photograph](https://images.unsplash.com/photo-1617038220319-276d3cfab638) |
| Openwork bracelet | [Unsplash photograph](https://images.unsplash.com/photo-1611591437281-460bfbe1220a) |
| Teal pendant      | [Unsplash photograph](https://images.unsplash.com/photo-1599643477877-530eb83abc8e) |
| Pearl necklace    | [Unsplash photograph](https://images.unsplash.com/photo-1515562141207-7a88fb7ce338) |
| Layered set       | [Unsplash photograph](https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f) |
