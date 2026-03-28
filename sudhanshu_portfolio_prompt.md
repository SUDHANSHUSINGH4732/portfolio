# 🧠 Portfolio Website Prompt — Sudhanshu Singh

## 🎯 Goal
Build a **dark & modern** single-page developer portfolio website for **Sudhanshu Singh**, a Python Developer with 1+ year of experience in fintech microservices.

---

## 👤 Personal Info
- **Name:** Sudhanshu Singh
- **Role:** Python Developer (2 Years Experience)
- **Phone:** +91-9936142801
- **Email:** sudhanshusingh993614@gmail.com
- **LinkedIn:** https://linkedin.com/in/sudhanshu-singh-621130226
- **GitHub:** https://github.com/SUDHANSHUSINGH4732

---

## 🎨 Design Style
- **Theme:** Dark & Modern
- **Color Palette:**
  - Background: `#0a0a0f` (deep dark)
  - Primary Accent: `#6c63ff` (electric purple/blue)
  - Secondary Accent: `#00d4ff` (cyan)
  - Text: `#e0e0e0` (light gray)
  - Card Background: `#12121a`
- **Font:** Inter or Space Grotesk
- **Effects:** Glassmorphism cards, gradient text on name, smooth scroll animations, subtle particle/grid background on hero
- **Feel:** Like a senior dev's portfolio — clean, confident, no clutter

---

## 📄 Sections to Include

### 1. 🦸 Hero / About
- Large bold name: **SUDHANSHU SINGH**
- Animated typewriter subtitle cycling through:
  - "Python Developer"
  - "Fintech Microservices Engineer"
  - "ML Integration Specialist"
- Short bio (2–3 lines):
  > Python Developer with 2 years of experience building production-grade microservices for the fintech domain. Delivered 5+ platforms — OCR-based KYC, eSign, IPO management, and REKYC — processing thousands of transactions monthly.
- CTA Buttons: **View Projects** | **Contact Me**
- Social icons: GitHub, LinkedIn, Email

---

### 2. 💼 Experience
**Python Developer — Meon Technologies** *(July 2024 – Present)*
- Built OCR-based KYC microservice extracting Aadhaar, PAN, and bank details with 95%+ field accuracy, reducing manual verification time by ~70%
- Fine-tuned T5 seq2seq model on custom Aadhaar and PAN JSONL datasets using HuggingFace for structured JSON field extraction
- Developed eSign platform handling 1,000+ document signings/month with OTP authentication, audit trail, and secure PDF storage on AWS S3
- Built IPO bid management system with APScheduler for off-hours automation and concurrent multi-user submissions with zero downtime
- Developed REKYC platform with AES encryption for sensitive data and audit logging for regulatory compliance
- Configured Nginx as Load Balancer (Round Robin + Least Connections) across 2 app servers, reducing per-server load by ~50%
- Set up NFS shared storage across load-balanced Flask servers for consistent static file delivery
- Built CI/CD pipeline via Bitbucket Pipelines, cutting deployment time by ~40%
- Identified and resolved 10+ VAPT vulnerabilities (XSS, clickjacking, insecure headers) and enforced HTTPS
- Deployed all services using Docker + Gunicorn + Nginx with environment-specific configs in production

---

### 3. 🚀 Projects

#### OCR KYC Microservice `[ML]`
*Flask · PostgreSQL · OCR · T5 · HuggingFace · Docker · Nginx*
- Fine-tuned a T5 seq2seq model on custom Aadhaar and PAN JSONL datasets; extracts structured JSON fields from raw OCR text with 95%+ precision
- Built full training pipeline with ROUGE + Exact Match evaluation metrics, staged checkpointing, best-model auto-selection
- Integrated trained model into Flask microservice alongside OCR + Regex pipeline; deployed as Dockerized service behind Nginx, reducing KYC processing time by ~65%
- **Live:** https://ocr.meon.co.in/v1
- **GitHub:** https://github.com/SUDHANSHUSINGH4732

#### eSign Platform
*Django · MySQL · AWS S3 · Cron Jobs · Nginx*
- Legally compliant signing platform with OTP auth, automated expiry reminders via Cron Jobs, and full audit trail generation
- Securely stored all signed PDFs on AWS S3; deployed as a managed service behind Nginx reverse proxy
- **Live:** https://esign.meon.co.in/login
- **GitHub:** https://github.com/SUDHANSHUSINGH4732

#### Nginx Load Balancer + NFS Shared Storage
*Nginx · NFS · Flask*
- Distributed traffic across two Flask servers using Round Robin and Least Connections for high availability
- Configured NFS server for shared static files — eliminated duplication and ensured consistent delivery across nodes
- **GitHub:** https://github.com/SUDHANSHUSINGH4732

#### REKYC Platform
*Flask · PostgreSQL · AES Encryption · AWS S3 · Nginx*
- Secure KYC update platform with field-wise validation, AES encryption for sensitive data, and audit logging for regulatory compliance
- **Live:** https://rekyc.meon.co.in/v1/company/meon_rekyc/modification/login
- **GitHub:** https://github.com/SUDHANSHUSINGH4732

#### Account Closure Platform
*Flask · PostgreSQL · AWS S3 · Nginx*
- Cloud-based account closure management system with multi-company support and secure document handling
- **Live:** https://closure.meon.co.in/cloud_closure/closure/ACAgarwal
- **GitHub:** https://github.com/SUDHANSHUSINGH4732

#### IPO Management System
*Flask · APScheduler · PostgreSQL · Gunicorn · Nginx*
- IPO bid platform with off-hours scheduling via APScheduler and admin panel for real-time bid monitoring
- **Live:** https://ipo.meon.co.in/marfatia
- **GitHub:** https://github.com/SUDHANSHUSINGH4732

#### CI/CD Deployment Pipeline
*Bitbucket Pipelines · Docker · Flask · Gunicorn · Nginx*
- Automated full build-test-deploy workflow for Dockerized Flask apps across staging and production environments
- **GitHub:** https://github.com/SUDHANSHUSINGH4732

---

### 4. 🛠️ Skills

| Category | Skills |
|---|---|
| **Languages** | Python |
| **Frameworks** | Flask, Django, REST APIs |
| **ML / AI** | HuggingFace Transformers, T5 seq2seq, ROUGE Evaluation, JSONL Dataset Pipelines |
| **DevOps** | Docker, Nginx, Gunicorn, NFS, Cron Jobs, Bitbucket Pipelines |
| **Databases** | PostgreSQL, MySQL, SQLite |
| **Cloud** | AWS S3 |
| **Security** | VAPT Remediation, XSS/Clickjacking Prevention, AES Encryption, HTTPS |
| **Tools** | Linux, Git, APScheduler, Bitbucket |

> Display as animated skill cards or a tag cloud — NOT a boring list

---

## ⚙️ Technical Requirements
- **Type:** Single Page Application (SPA)
- **Tech:** React.js + Tailwind CSS (preferred) OR plain HTML/CSS/JS
- **Animations:** Framer Motion or AOS (Animate on Scroll)
- **Responsive:** Mobile-first design
- **Smooth scroll** between sections
- **Sticky navbar** with section highlights
- **No contact form needed** — just email/social links

---

## 📝 Extra Instructions for AI
- Make the hero section visually striking — this is the first impression
- Use glassmorphism-style cards for projects and experience
- Add subtle hover effects on project cards (glow or lift)
- Skill section should feel dynamic — use pill/badge style tags
- Keep content concise — don't dump all resume text, highlight key achievements
- Add section dividers with gradient lines
- Footer: name + GitHub + LinkedIn + "Built by Sudhanshu Singh"
