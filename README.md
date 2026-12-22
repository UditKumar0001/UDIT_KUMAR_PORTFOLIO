# Udit Kumar — Portfolio

Personal cinematic portfolio built with **Next.js 16**, **GSAP**, **Three.js**, and **CSS Modules**.

**Live:** [uditkumarportfolio.vercel.app](https://uditkumarportfolio.vercel.app/)

I am a B.Tech Computer Science & AI student at **JECRC Foundation, Jaipur** (9.39 CGPA in 1st Year · 9.41 in 2nd Sem) focused on building scalable, resilient, and explainable full-stack and multi-agent AI systems.

- **GitHub:** [github.com/UditKumar0001](https://github.com/UditKumar0001)
- **LinkedIn:** [linkedin.com/in/udit-kumar-5339213b6](https://www.linkedin.com/in/udit-kumar-5339213b6/)
- **Instagram:** [instagram.com/uditshah02](https://www.instagram.com/uditshah02/?hl=en)
- **Email:** [udit54638@gmail.com](mailto:udit54638@gmail.com)
- **Phone:** +91 6202174339

## Featured Projects

| Project | Type | Stack | Links |
| ------- | ---- | ----- | ----- |
| **VERDIKA** | Deployed · AI Platform | React 19, Vite 8, Node.js, Express 5, PostgreSQL, Gemini 2.5 Flash, AWS S3 / R2, Razorpay FAV, PDFKit | [Live Demo](https://verdika.vercel.app/) · [GitHub](https://github.com/UditKumar0001/VERDIKA) |
| **ARYA-CODEVERSE (JuryX)** | Deployed · Team Project | Next.js, Tailwind CSS, Git, GitHub | [Live Demo](https://juryx-two.vercel.app/) · [GitHub](https://github.com/techstack-ujjwal/ARYA-CODEVERSE) |
| **Heart Disease Prediction** | Machine Learning | Python, Scikit-learn, Pandas, NumPy, Streamlit | [GitHub](https://github.com/UditKumar0001/ML/blob/main/Heart_Project.ipynb) |

## Education & Achievements

- **B.Tech, Computer Science & AI** — JECRC Foundation, Jaipur (`2025 – 2029`) · 9.39 CGPA (1st Year), 9.41 (2nd Sem)
- **Senior Secondary (Class XII)** — Shradhanand Bal Mandir, Ranchi (`2024`) · 78.6%
- **Secondary School (Class X)** — Vincent Public School, Ramgarh (`2022`) · 82.8%
- **AAYU 2026:** 1st Rank (organised by MRU, Govt. of India) · [Certificate](https://drive.google.com/file/d/1SYWWnCzt1R-VMbtgiznDGmjhOfGf9oLW/view?usp=sharing)
- **IIT Jodhpur Navothon:** 3rd Place · [Certificate](https://drive.google.com/file/d/1T_9r5ZF8Z-U4D9FnQ9yicR6Fx-2WBd_H/view?usp=sharing)
- **Marvel Cart Club — Management Team** (`Sep 2025 – Oct 2026`) · Organised *Clash of Coders 3.0* (160 teams)

## Tech Stack

| Layer | Technology |
| ----- | ---------- |
| Framework | Next.js 16.2 (App Router, React Compiler) |
| Animations | GSAP 3 + ScrollTrigger |
| 3D / Shaders | Three.js (loaded dynamically with `ssr: false`) |
| Styling | CSS Modules + Tailwind CSS v4 tokens |
| Icons | `react-icons` |
| Fonts | Geist, Geist Mono, Baloo 2, Dancing Script (`next/font/google`) |

## Project Structure

```text
app/
  layout.js               # Metadata, fonts, JSON-LD Person schema
  page.js                 # GSAP scroll controller & section composition
  globals.css             # Design tokens & base styles
  opengraph-image.jsx     # Dynamic OG social preview image
  robots.js / sitemap.js  # SEO routes
components/
  sections/
    ScreenLoader.jsx
    VideoIntro.jsx
    HeroSection.jsx
    AboutSection.jsx
    ProjectsSection.jsx
    EducationSection.jsx
    AchievementsFooterSection.jsx
  three/
    CinematicLayer.jsx
    HeroBackground.jsx
  ui/
    Cursor.jsx
    Navbar.jsx
    navigation-menu.jsx
data/
  profile.json            # Personal info, projects, education, achievements, socials
  content.json            # UI copy, pills, availability badge, footer text
lib/
  gsap.js                 # GSAP + ScrollTrigger registration
  siteConfig.js           # Canonical SITE_URL (update before deploying)
  utils.js                # Classname helper
public/
  assets/                 # Intro video, portraits, project screenshots, backgrounds
  favicons/               # UK monogram icons & web manifest
styles/
  sections/               # CSS Modules per section
  ui/Navbar.module.css
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Other Scripts

```bash
npm run build   # Create production build
npm run start   # Serve production build
npm run lint    # Run ESLint
```

## Deployment

Deployed on [Vercel](https://vercel.com) at [uditkumarportfolio.vercel.app](https://uditkumarportfolio.vercel.app/). `SITE_URL` is configured in `lib/siteConfig.js` for Open Graph metadata, canonical URLs, `robots.txt`, and `sitemap.xml`.

## Attribution

Adapted from the open-source [cinematic-portfolio](https://github.com/VaibhavKhushalani/cinematic-portfolio) MIT template.
