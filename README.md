# Alpha Surveillance Services Limited — Website starter

A responsive Next.js single-page website starter for Alpha Surveillance Services Limited.

## Included
- Alpha logo asset supplied for this project (cropped to remove excess white margin; artwork retained)
- Generated drone hero image
- Responsive single-page layout
- Slide-in navigation drawer
- Animated drone illustration
- Pilot application modal with the requested fields
- VLOS, BVLOS and combined programme choices

## Where to edit
All copy, contact details, offices and FAQs live in `app/content.ts`. Layout is in `app/page.tsx` and styles in `app/globals.css`.

- Phone: +234 913 175 6100 · WhatsApp: +234 915 603 6609 · Email: info@assl.com.ng
- Office addresses are taken from alphahelicopters.ng (Sango Ota, Abuja, Port Harcourt).

## Forms
The enquiry and pilot-application forms open WhatsApp with the message prefilled, so no backend is needed. Replace with a secure backend before collecting applicant data at scale.

## Run locally
1. Install Node.js (LTS) from https://nodejs.org/
2. Open a terminal in this project folder.
3. Run `npm install`
4. Run `npm run dev`
5. Open http://localhost:3000

## Deploy
1. Create a new GitHub repository named `alpha-surveillance-website`.
2. Upload the contents of this folder to the repository (not the ZIP file itself).
3. In Vercel, choose **Add New → Project**, import the GitHub repository, and deploy.
4. Vercel should detect Next.js automatically.

No environment variables are needed for this front-end preview.
