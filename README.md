# 🌿 FreshBoks — Farm-to-Table & Meal Kit Web Application

**FreshBoks** is a modern e-grocery and pre-portioned meal kit web application inspired by Sayurbox. It connects local farmers directly to households with weighed ingredients, step-by-step recipes, and same-day delivery slots.

## 📁 Project Folder Structure

```text
freshboks-web/
├── index.html              # Main frontend entry point
├── css/
│   └── styles.css          # Custom styles & responsive helpers
├── js/
│   ├── data.js             # Meal kit & fresh produce catalog data
│   └── app.js              # Cart state, filtering, checkout & live tracking logic
├── docs/
│   └── WATERFALL_SDLC.md   # Waterfall methodology documentation
├── .gitignore              # Standard Git ignore rules
└── README.md               # Project overview & GitHub Pages deployment guide
```

## ✨ Features

- **Farm-to-Table & Meal Kit Catalog:** 10 curated Indonesian meal kits and fresh produce items.
- **Interactive Recipe Modal:** View exact pre-weighed ingredients, calories, prep time, and step-by-step cooking instructions.
- **Real-Time Search, Filter & Sort:** Filter by category (`Meal Kit`, `Sayur Segar`, `Protein`, `Bumbu`) or sort by price.
- **Slide-Over Cart & Promo System:** Persistent cart (`localStorage`), delivery slot selection, automatic free shipping above `Rp100.000`, and promo code `FRESHBOKS20` (20% off).
- **Live Order Tracking Simulator:** Track order fulfillment stages from harvest to doorstep delivery.

## 🚀 How to Publish on GitHub Pages

1. Create a new repository on GitHub (e.g., `freshboks-web`).
2. Upload all files inside the `freshboks-web/` folder (or push via Git):
   ```bash
   git init
   git add .
   git commit -m "Initial commit: FreshBoks frontend web app"
   git branch -M main
   git remote add origin https://github.com/<your-username>/freshboks-web.git
   git push -u origin main
   ```
3. Go to your repository **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
5. Your FreshBoks web app will be live at `https://<your-username>.github.io/freshboks-web/`.
