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

## Important before public launch
The application form is currently a front-end preview only. It validates required fields in the browser but does not transmit or store applicant information. Connect a secure backend/database and configure privacy information before accepting real applications. Do not collect real applicant data using this demo form.

The email address, phone number, physical address, final company profile, confirmed service list, and any additional regulatory wording should be reviewed and added by Alpha before launch. The current copy intentionally avoids claiming services or approvals beyond the project brief.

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

## Update (full company site)
The site now covers ASSL services, sectors, process, leadership, engagements, the Alpha Helicopters group, training and contact. Both forms open WhatsApp (+234 915 603 6609) with the message prefilled, so no backend is needed. Replace with a secure backend before collecting applicant data at scale.
