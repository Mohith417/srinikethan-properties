<div align="center">

# Srinikethan Properties

**Invest · Own · Grow**

A premium single-page website presenting a 3-acre land opportunity in Devanahalli, North Bengaluru, positioned in the airport corridor.

[![Live Site](https://img.shields.io/badge/Live-srinikethan--properties.vercel.app-c9a85c?style=for-the-badge&logo=vercel&logoColor=white)](https://srinikethan-properties.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=flat-square&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232a?style=flat-square&logo=react&logoColor=61dafb)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=flat-square&logo=vercel)

</div>

---

## Overview

Srinikethan Properties is a fast, elegant, mobile-friendly showcase for a land parcel in **Devanahalli, North Bengaluru**. It gives prospective buyers everything they need in one scroll: the key numbers, the vision for the land, its surroundings, and a direct way to enquire.

## Highlights

- **Project summary:** acreage, pricing and the investment case at a glance
- **Concept visuals:** layout plan, neighbourhood view, surroundings and aerial villa concept
- **Interactive location map:** property boundary drawn from GeoJSON, with a one-tap link to Google Maps
- **Localities and amenities:** nearby landmarks including the airport, universities, the district office and the aerospace park
- **Survey sketch:** the official survey drawing for the parcel
- **Enquiry section:** a clear call to action for interested buyers
- **Responsive design:** built to look right on phones, tablets and desktops
- **Fast loading:** optimised images and static generation, served from a global CDN

## Sections

| Section | Purpose |
|---|---|
| Hero | First impression: location, acreage, price and key actions |
| Summary | The essential facts about the land |
| Concept | Visual ideas for how the land could be developed |
| Localities and Amenities | Landmarks and connectivity around the property |
| Map | Boundary and exact location |
| Survey Sketch | Survey drawing of the parcel |
| Enquire | Contact and enquiry |

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **UI:** React components
- **Hosting:** [Vercel](https://vercel.com/)
- **Source control:** Git and GitHub

## Project Structure

```
srinikethan-properties/
├── public/
│   ├── brand/         # Logos
│   ├── concept/       # Concept visuals
│   ├── landmarks/     # Landmark photos
│   ├── survey/        # Survey sketch
│   └── data/          # Boundary GeoJSON
├── src/
│   ├── app/           # Layout, page and global styles
│   ├── components/    # Hero, Navbar, Summary, Concept, MapSection, Landmarks, Enquire
│   └── data/          # Landmarks data and boundary
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Getting Started

**Prerequisites:** [Node.js](https://nodejs.org/) 18 or newer.

```bash
# 1. Clone the repository
git clone https://github.com/Mohith417/srinikethan-properties.git
cd srinikethan-properties

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page updates as you edit files.

### Production build

```bash
npm run build
npm start
```

## Deployment

The site is deployed on **Vercel**. Every push to the `main` branch triggers an automatic redeploy, usually live within a minute.

```bash
git add .
git commit -m "describe your change"
git push
```

If an update causes a problem, any earlier deployment can be restored in one click from the Vercel dashboard.

## Updating Content

- **Landmarks:** edit `src/data/landmarks.ts` and add images to `public/landmarks/`
- **Concept images:** replace files in `public/concept/`
- **Property boundary:** update the GeoJSON in `public/data/` and `src/data/`
- **Text and pricing:** edit the matching component in `src/components/`

## Contact

**Srinikethan Properties**
Devanahalli, North Bengaluru, Karnataka

For enquiries, use the **Enquire Now** button on the [website](https://srinikethan-properties.vercel.app).

---

<div align="center">

© 2026 Srinikethan Properties. All rights reserved.

*Concept visuals are illustrative.*

</div>
