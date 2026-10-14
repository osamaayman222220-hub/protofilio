# Osama Ayman — Digital Marketing & Social Media Portfolio

Welcome to the official personal portfolio website for **Osama Ayman**, an aspiring **Digital Marketing Specialist** and **Social Media Marketer**.

This website is designed with a modern, high-conversion, aesthetic layout to showcase marketing strategy, practical case studies, corporate training experiences, and credentials to potential employers, clients, and partners.

---

## 🌟 Key Features

* **Marketing-First Aesthetic:** Clean, corporate slate navy (`#0F172A`) paired with electric sky cyan (`#38BDF8` & `#61DAFB`) and crisp light background (`#F8FAFC`).
* **Light and Dark Mode:** Built with CSS custom variables, persistent `localStorage`, and respect for system preferences (`prefers-color-scheme`).
* **Modern Typography:** Styled with **Manrope** for authoritative headings and **DM Sans** for legible body text.
* **Featured Marketing Projects:** Five in-depth case studies (Juhayna Classic, Subway Egypt, McDonald's Competitor Analysis, Alex Ahalina, and Sweet Balance) with full interactive modal details and Google Drive link integration.
* **Social Media Gallery:** Filterable gallery supporting 9 marketing disciplines (Content, Calendars, Campaigns, Competitor Research, Brand Strategy, Decks, Ads, Creative, Audience) with an accessible image lightbox.
* **Meta Ads Focus:** Dedicated section highlighting Meta Business Suite, campaign structures, targeting, and a plug-and-play paid advertising case study template.
* **10 Expandable Certifications:** Ready-to-use certificate cards with modal previews.
* **Zero Heavy Frameworks:** Pure HTML5, CSS3, Vanilla JavaScript, and Bootstrap 5.3 CDN. Completely GitHub Pages compatible.

---

## 📂 Project Structure

```
osama-ayman-marketing-portfolio/
├── index.html                 # Main website markup (all 14 sections)
├── README.md                  # Comprehensive documentation and customization guide
├── css/
│   └── styles.css             # Design tokens, themes, animations, and components
├── js/
│   └── script.js              # Theme manager, scrollspy, filter, lightbox, & form logic
└── assets/
    ├── images/                # Visual mockups, profile photo, and project covers
    │   ├── profile.jpg
    │   ├── juhayna-classic.jpg
    │   ├── subway-egypt.jpg
    │   ├── mcdonalds-analysis.jpg
    │   ├── alex-ahalina.jpg
    │   ├── sweet-balance.jpg
    │   └── gallery-*.jpg
    ├── certificates/          # Certificate preview images (cert-1.jpg to cert-10.jpg)
    └── Osama-Ayman-CV.pdf     # Downloadable curriculum vitae PDF
```

---

## 🚀 1. How to Run the Project Locally

No Node.js or server installation is required. You can run the website immediately using any of the following methods:

### Option A: Double-Click
Simply double-click `index.html` in your file explorer to open it in your default web browser (Chrome, Edge, Firefox, Safari).

### Option B: VS Code Live Server (Recommended)
1. Open the project folder in **Visual Studio Code**.
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` and click **"Open with Live Server"**.
4. The site will launch automatically at `http://127.0.0.1:5500/`.

### Option C: Python Simple Server
If you have Python installed on your computer:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

---

## ✏️ Customization Guide

Every customizable section in `index.html` has clear HTML comments.

### 2. How to Change the Profile Image
1. Place your new portrait photo inside `assets/images/`.
2. Name it `profile.jpg` (or your preferred filename).
3. In `index.html`, locate the Hero Section (around line 125) and update:
   ```html
   <img src="assets/images/profile.jpg" alt="Osama Ayman - Digital Marketing Specialist" class="hero-profile-img">
   ```
4. For best results, use a square image (e.g., 800x800 pixels) with good lighting.

---

### 3. How to Update the Professional Bio
In `index.html`, locate the **Section 2: About Me** block:
```html
<p class="about-bio-lead">
  I am an aspiring Digital Marketing professional passionate about social media...
</p>
<p>
  My journey in marketing is driven by curiosity, creativity...
</p>
```
You can edit, refine, or translate any paragraph as your career evolves.

---

### 4. How to Change Skill Percentages (or Remove Them)
In `index.html`, under **Section 5: Marketing Skills**:
```html
<div class="skill-progress-fill" data-percentage="85"></div>
<div class="skill-percentage-label">
  <span>Proficiency Level</span>
  <span>85%</span>
</div>
```
* **To change the percentage:** Update both `data-percentage="90"` and the text `<span>90%</span>`.
* **To remove percentages altogether:** Simply delete the `<div class="skill-progress-wrapper">...</div>` container inside any skill card to turn it into a clean badge!

---

### 5. How to Add and Edit Projects
1. **To edit an existing project card:** Find the card in `<section id="projects">` in `index.html`.
2. **To update details in the modal:** Open `js/script.js` and edit the corresponding entry in the `projectData` object (lines 170–250):
   ```javascript
   'juhayna-classic': {
     title: 'Juhayna Classic',
     category: 'Brand Marketing / Marketing Strategy',
     status: 'Academic & Strategy Project',
     image: 'assets/images/juhayna-classic.jpg',
     objective: 'Your updated project objective here...',
     audience: 'Your target audience description...',
     approach: 'Your strategic approach...',
     contentIdeas: 'Your sample post concepts...',
     research: 'Your competitor findings...',
     keyTakeaways: 'Your conclusions...',
     driveLink: 'https://drive.google.com/your-real-link',
     presentationLink: 'https://slides.google.com/your-real-deck'
   }
   ```

---

### 6. How to Insert Google Drive & Presentation Links
Replace all occurrences of:
* `YOUR_GOOGLE_DRIVE_LINK_HERE` with your actual shared Google Drive folder URL (e.g. `https://drive.google.com/drive/folders/1a2b3c...`).
* `YOUR_PRESENTATION_LINK_HERE` with your Google Slides, Canva, or PDF link.

> **Tip:** In Google Drive, ensure the link access is set to **"Anyone with the link can view"** so recruiters can view your files without needing special permissions.

---

### 7. How to Add More Certificates
1. Place your certificate image inside `assets/certificates/` (e.g., `cert-11.jpg`).
2. Duplicate any certificate card in `index.html` under `<section id="certifications">`:
   ```html
   <div class="col-md-6 col-lg-4 col-xl-3 reveal-on-scroll">
     <div class="cert-card">
       <div class="cert-thumb-preview btn-view-certificate" 
            data-cert-img="assets/certificates/cert-11.jpg" 
            data-cert-title="Your New Course Title" 
            data-cert-issuer="Issuing Platform or University" 
            data-cert-date="2026">
         <img src="assets/certificates/cert-11.jpg" alt="Course Title" class="cert-thumb-img" loading="lazy">
       </div>
       <div class="cert-issuer-badge">Issuing Platform</div>
       <h3 class="cert-title">Your New Course Title</h3>
       <div class="cert-date"><i class="bi bi-calendar3 me-1"></i> 2026</div>
       <div class="cert-actions">
         <button type="button" class="btn btn-sm btn-outline-marketing w-100 btn-view-certificate" 
                 data-cert-img="assets/certificates/cert-11.jpg" 
                 data-cert-title="Your New Course Title" 
                 data-cert-issuer="Issuing Platform" 
                 data-cert-date="2026">
           View Certificate
         </button>
       </div>
     </div>
   </div>
   ```

---

### 8. How to Replace Social Media URLs
Search `index.html` for:
* `https://facebook.com/YOUR_FACEBOOK_USERNAME_HERE` &rarr; replace with your profile link.
* `https://linkedin.com/in/YOUR_LINKEDIN_USERNAME_HERE` &rarr; replace with your LinkedIn URL.
* `https://github.com/osa181066-png` &rarr; already linked to your GitHub account!

---

### 9. How to Update the CV File
1. Save your latest curriculum vitae as a PDF named `Osama-Ayman-CV.pdf`.
2. Copy it into the `assets/` folder, replacing the placeholder file at `assets/Osama-Ayman-CV.pdf`.
3. All "Download CV" buttons across the Hero, About, and Footer will immediately deliver your real CV.

---

### 10. How to Update Contact Information
In `index.html`, locate the **Section 12: Contact and Hire Me** block:
* Email: Replace `osama.ayman@example.com` and `mailto:osama.ayman@example.com`.
* Phone: Replace `+20 1XX XXX XXXX`.
* Location: Adjust country / governorate / remote availability.

---

### 11. How to Customize Colors
All theme colors are managed as CSS custom properties in `css/styles.css` (lines 10–35):
```css
:root {
  --color-primary: #0F172A;       /* Slate navy */
  --color-accent: #61DAFB;        /* Electric cyan */
  --color-secondary: #38BDF8;     /* Sky cyan */
  --color-bg-body: #F8FAFC;       /* Light background */
  --color-bg-surface: #FFFFFF;    /* Card background */
  --color-text-main: #0F172A;     /* Primary text */
}
```
You can adjust any hex code to fine-tune the color scheme to your preference.

---

### 12. How to Connect a Real Contact Form

The form currently performs client-side HTML5 validation and displays a polite confirmation modal. To have messages sent straight to your email inbox:

#### Method 1: Using Formspree (Free & Instant)
1. Register for a free account at [Formspree.io](https://formspree.io).
2. Create a new form and copy your Form ID (e.g., `https://formspree.io/f/mqkvanzy`).
3. In `index.html`, update the `<form>` tag:
   ```html
   <form id="portfolioContactForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
4. Add `name="name"`, `name="email"`, `name="subject"`, and `name="message"` attributes to your input fields.
5. In `js/script.js`, remove `e.preventDefault()` from line 285 so the browser can submit to Formspree, or use `fetch()` to submit via AJAX without reloading!

#### Method 2: Using EmailJS
Visit [EmailJS.com](https://www.emailjs.com/) to send emails using their lightweight client-side SDK directly from `js/script.js`.

---

## 🌐 13. GitHub Pages Deployment

Your GitHub username is **`osa181066-png`** and your repository is **`osama-ayman-portfolio`**.

Follow these steps to deploy or update your portfolio on GitHub Pages:

### Step 1: Review Local Files
Ensure your project contains:
```
index.html
README.md
css/
js/
assets/
```

### Step 2: Push to GitHub
Open your terminal or Git Bash inside this folder:
```bash
# If initializing fresh
git init
git add .
git commit -m "feat: complete professional digital marketing portfolio for Osama Ayman"
git branch -M main
git remote add origin https://github.com/osa181066-png/osama-ayman-portfolio.git
git push -u origin main --force
```

*(If you already have a cloned repository, copy these files into your repository folder, run `git add .`, `git commit -m "update: new marketing portfolio"`, and `git push origin main`.)*

### Step 3: Enable GitHub Pages
1. Go to your repository on GitHub: `https://github.com/osa181066-png/osama-ayman-portfolio`.
2. Click on the **Settings** tab.
3. In the left navigation, click on **Pages**.
4. Under **"Build and deployment" &rarr; "Branch"**:
   * Select branch: `main`
   * Select folder: `/ (root)`
5. Click **Save**.

### Step 4: Access Your Live Website
Within 1–2 minutes, your website will be live at:
👉 **`https://osa181066-png.github.io/osama-ayman-portfolio/`**

---

## 📱 14. Testing the Website on Mobile

* **Browser DevTools:** Press `F12` in Chrome/Edge, click the device toggle icon (or `Ctrl + Shift + M`), and select **iPhone 14**, **Samsung Galaxy**, or **iPad**.
* **Navigation:** Test opening and closing the hamburger menu and ensuring clicking any link closes the menu smoothly.
* **Theme Switcher:** Test the mobile theme toggle icon in the top header.
* **Touch Scrolling:** Verify cards and buttons have comfortable tap targets (minimum 44x44px).

---

## 📄 License & Credits

* **Owner:** Osama Ayman
* **Technologies:** HTML5, CSS3, JavaScript, Bootstrap 5.3, Bootstrap Icons, Google Fonts (Manrope, DM Sans).
* **Usage:** Personal portfolio for commercial and employment representation.
