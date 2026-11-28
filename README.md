Ganga Pumps – Full Stack Business Website

Ganga Electrical and Hardwares is a top-rated water pump and hardware store based in Bangalore. This website brings their entire shop online with a fully functional, mobile-friendly platform for showcasing products, collecting customer leads, displaying reviews, and managing everything through a dedicated admin dashboard.

## Tech Stack

- **Frontend:** React (Vite) and Tailwind CSS  
- **Backend:** Node.js and Express.js  
- **Database:** MongoDB (Cloud – Atlas)  
- **Hosting:**  
  - Vercel (Frontend)  
  - Render (Backend)  
- **Domain:** Namecheap  
- **Email Services:**  
  - Zoho Mail (Receiving)  
  - Resend API (Sending)  
- **Monitoring:** UptimeRobot (pings backend every 5 minutes to prevent cold starts)


## Key Features
Admin Dashboard
  - Add, update, and delete products
  - Approve and manage reviews
  - Track customer leads with timestamps

Product Showcase
  - Categorized listings with images, features, and brand details

Customer Reviews
  - Submit & manage testimonials or product feedback

Lead Capture
  - Estimate form and popup form
  - Integrated with Resend API to send leads to Zoho Mail

Fully Responsive
  - Seamless UX across devices

Performance Optimized
  - AVIF/WebP images, lazy loading, SEO meta tags, and fast loading times

## Website Audit Summary

- **Performance Score:** 99 / 100  
- **Accessibility Score:** 92 / 100  
- **Best Practices Score:** 100 / 100  
- **SEO (Search Engine Optimization) Score:** 100 / 100


## Acknowledgements
Built for: Ganga Electricals & Hardware, Bangalore



## Required environment variables

Backend (Render):
- `MONGO_URI`: MongoDB Atlas connection string
- `RESEND_API_KEY`, `FROM_NAME`, `FROM_EMAIL`: lead notification emails
- `ADMIN_API_KEY`: long random secret. The `/admin` dashboard asks for this key, and the server checks it on every
  admin request (reading leads, editing products, deleting reviews and leads). Generate one with
  `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.

Frontend (Vercel, optional):
- `VITE_API_URL`: backend base URL ending in `/api` (defaults to the Render URL)

`npm run build` builds the client, then prerenders every route to static HTML (`scripts/prerender.js`) and writes `dist/sitemap.xml` and `dist/404.html`. New routes in `src/App.tsx`, guides in `src/data/guides.ts` and products in `src/data/catalog/grundfos.ts` are picked up automatically. Every page sets its head tags through `src/components/Seo.tsx`.
