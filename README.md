# UP Census 2011 — Analytics Platform 🇮🇳

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![Vercel](https://img.shields.io/badge/Vercel-Deployed-black?style=for-the-badge&logo=vercel)

A highly optimized, modern web application built to visualize and distribute the **Census 2011 data** for all 75 districts of Uttar Pradesh, India's most populous state. 

This platform provides an intuitive, blazing-fast interface for researchers, students, and citizens to access crucial demographic data, literacy rates, and official District Census Handbooks (DCHB) without needing to download large PDF files.

---

## ✨ Features

- **📊 Comprehensive Data:** Deep-dive statistics for all 75 districts of Uttar Pradesh.
- **📄 Native PDF Viewer:** Embedded PDF reader using `react-pdf` allows users to read District Census Handbooks directly on the site with zoom, pagination, and fullscreen support.
- **⚡ Blazing Fast:** Built with Next.js App Router, leveraging Server Components for optimal performance and near-instant page loads.
- **📱 Responsive UI/UX:** A stunning, mobile-first design featuring glassmorphism, smooth animations, and a rich dark-mode aesthetic.
- **🔍 SEO Optimized:** Fully configured with dynamic OpenGraph tags, dynamic XML sitemaps, and strict `robots.txt` directives for maximum search engine visibility.

## 🛠️ Tech Stack

- **Framework:** [Next.js (App Router)](https://nextjs.org/)
- **UI Library:** [React](https://react.dev/)
- **Styling:** Vanilla CSS Modules (CSS Variables, Flexbox/Grid, Glassmorphism)
- **PDF Rendering:** [react-pdf](https://github.com/wojtekmaj/react-pdf)
- **Deployment:** [Vercel](https://vercel.com)

## 🚀 Getting Started (Local Development)

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### 1. Clone & Install
Clone the repository and install the dependencies:
```bash
npm install
```

### 2. Add District Census Handbooks
Place your District Census Handbook PDF files into the public directory:
```bash
cp path/to/your/bahraich_dchb.pdf public/pdfs/
cp path/to/your/shravasti_dchb.pdf public/pdfs/
```

### 3. Run the Development Server
Start the Next.js development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📁 Project Structure

```text
├── app/
│   ├── components/       # Reusable UI components (Hero, Grid, PDF Viewer)
│   ├── district/[slug]/  # Dynamic route for individual district pages
│   ├── layout.js         # Global layout and SEO configuration
│   ├── page.js           # Landing page
│   ├── sitemap.js        # Dynamic XML sitemap generator
│   └── robots.js         # Search engine directives
├── data/
│   └── districts.js      # Centralized database of all 75 UP districts
├── public/
│   └── pdfs/             # Static PDF file hosting
└── setup.sh              # Quickstart bootstrap script
```

## 🌍 Deployment

This project is optimized for deployment on **Vercel**. 

1. Push your code to a GitHub repository.
2. Import the repository into your Vercel dashboard.
3. Vercel will automatically detect Next.js and build the project.
4. **Important:** After deployment, update the `metadataBase` in `app/layout.js` and `baseUrl` in `app/sitemap.js` to match your live production URL.

---
*Built with ❤️ for Uttar Pradesh.*
