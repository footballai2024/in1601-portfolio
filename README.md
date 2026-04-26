# Tharaka Gihan — Portfolio (IN1601 Assignment)

## Project Structure
```
portfolio/
├── index.html          ← Main file (all 3 pages)
├── css/
│   └── style.css       ← All styles
├── js/
│   └── main.js         ← Navigation + form logic
├── MEDIUM_ARTICLE.txt  ← Article to paste on Medium
└── README.md           ← This file
```

## Pages
- **Home** — Hero, skills grid, about section
- **Blog** — Featured Medium article card + draft cards
- **Contact** — Info panel + working contact form (JS validation + success message)

## Steps to Complete Before Submission

### 1. Publish the Medium Article
1. Go to https://medium.com
2. Sign in / create a free account
3. Click "Write" → paste the content from `MEDIUM_ARTICLE.txt`
4. Add a cover image (optional but recommended)
5. Publish it
6. Copy the published URL

### 2. Update the Medium Link in index.html
Open `index.html` and find this line:
```
href="PASTE_YOUR_MEDIUM_LINK_HERE"
```
Replace it with your actual Medium article URL.

### 3. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit - IN1601 portfolio"
# Create a new repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/in1601-portfolio.git
git push -u origin main
```

### 4. Create the PDF
Create a PDF file containing your GitHub repository link.
You can use any PDF creator or just write the link in a Word doc and Save As PDF.

### 5. Package for Submission
```
YOUR_INDEX_NUMBER/
├── portfolio/          ← Your website folder
└── github_link.pdf     ← PDF with GitHub repo URL
```
Compress to ZIP and submit via Moodle by 26 April 2026 at 11:59 PM.

## Demo Presentation Tips (5 min)
- **Min 1–3 (Project):** Open GitHub → show repo structure → open index.html in browser
  → navigate through Home, Blog (click Medium link), Contact (submit the form)
- **Min 4–5 (Q&A):** Be ready to explain:
  - How the single-page navigation works (JS shows/hides divs, no reload)
  - How form validation works (regex for email, required field checks)
  - How responsiveness is achieved (CSS Grid + media queries)
