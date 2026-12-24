# Guna Sree V – Portfolio

## Run locally
Install Node.js (20 LTS or newer), then:

    npm install
    npm run dev

Open the address shown (usually http://localhost:5173). `npm run build` creates the production site.

## Edit
- Contact details: src/data/profile.js
- Projects and links: src/data/projects.js
- Screenshots: public/screenshots/ (tracker.png, shopease.png, tasks.png, studyflow-1.png to -3.png)
- Photo and resume: public/photo.jpg, public/resume.pdf

## Upload to GitHub
Create an empty repository named portfolio on github.com, then run:

    git init
    git add .
    git commit -m "Add portfolio"
    git branch -M main
    git remote add origin https://github.com/Guna-2101/portfolio.git
    git push -u origin main

## Deploy on Vercel
Sign in at vercel.com with GitHub, choose Add New, then Project, import the repository,
keep the Vite preset (build: npm run build, output: dist) and click Deploy.
