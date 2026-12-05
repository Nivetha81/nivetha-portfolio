# Nivetha S – Portfolio (React + Vite)

All content lives in `src/data.js`. Replace anything in [brackets] or `YOUR-...`.
Put your resume PDF in `public/` as `Nivetha_Resume.pdf` and your portrait photo as `public/portrait.jpg`.

## Run locally
    npm install
    npm run dev        # opens http://localhost:5173

## Upload to GitHub
    git init
    git add .
    git commit -m "Initial portfolio"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/nivetha-portfolio.git
    git push -u origin main

## Deploy on Vercel
1. Sign in at vercel.com with GitHub.
2. Add New > Project > import `nivetha-portfolio`.
3. Framework preset: Vite (auto-detected). Build: `npm run build`, output: `dist`.
4. Click Deploy. Every `git push` redeploys automatically.
