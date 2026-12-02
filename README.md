# IIMT Bhubaneswar — Website Redesign & Digital Campus Communication System

A complete redesign and frontend architecture for **Interscience Institute of Management & Technology (IIMT), Bhubaneswar**, built with **React (JavaScript)**, **Vite**, **Tailwind CSS**, **GSAP (ScrollTrigger)**, **Lenis**, **Swiper.js**, **Lucide React**, and **React Hook Form**.

Alongside the institutional website, this project integrates an interactive **Group Project Simulation** demonstrating a centralized Digital Campus Communication System connecting students, faculty, and administration.

---

## Application & Section Flow Diagram

### 1. Multi-Page Navigation & Routing Flow

```mermaid
flowchart TD
    Root["App Layout (PageLoader + Navbar + AnnouncementBar + SearchModal)"] --> Home["/ Home Page"]
    Root --> About["/about About IIMT"]
    Root --> Vision["/vision-mission Vision and Mission"]
    Root --> Academics["/academics Academic Programmes"]
    Academics --> ProgramDetail["/academics/:slug Individual Course Details"]
    Root --> Admissions["/admissions Admissions 2026-27"]
    Root --> Placement["/placement SD and P Placement Cell"]
    Root --> CampusLife["/campus-life Campus Life and Facilities"]
    Root --> Achievements["/achievements Achievements, MoUs and Awards"]
    Root --> Notices["/notices Notices and Announcements"]
    Root --> Faculty["/faculty Faculty and Departments"]
    Root --> Contact["/contact Contact Us"]
    Root --> SimPage["/project-simulation Group Project Simulation"]
    Root --> Footer["Global Footer (Regulatory Links, Committees, Helplines)"]
```

### 2. Home Page Section-by-Section Flow

```mermaid
flowchart TD
    S0["01. Page Loader (Initial Logo Reveal)"] --> S1["02. Announcement Bar (Scrolling Official Notices Ticker)"]
    S1 --> S2["03. Navigation Bar and Search Modal (Dropdowns, Apply CTA, Global Search)"]
    S2 --> S3["04. Hero Section (Editorial Typography + 4-Plate Campus Switcher)"]
    S3 --> S4["05. Institutional Introduction (Est. 2007 Heritage, Kaizen, Verified Counters)"]
    S4 --> S5["06. Academic Programmes Slider (9 B.Tech, M.Tech, MBA, MCA Courses)"]
    S5 --> S6["07. Why Choose IIMT? (6 Core Institutional Pillars)"]
    S6 --> S7["08. Placement and Career Development (SD and P Cell, Recruiters, Internships)"]
    S7 --> S8["09. Campus Life Gallery (Filterable Photo Grid + Lightbox)"]
    S8 --> S9["10. Achievements and Affiliations (UNESCO UniTwin, AIMS, ISTD, NHRD, IIC, BPGVS)"]
    S9 --> S10["11. IIMT Lecture Notes (Management and Engineering Book Showcase)"]
    S10 --> S11["12. Academic Leadership Voices (Chairman, Director, Principal)"]
    S11 --> S12["13. Virtual Campus Tour (Embedded Campus Video Archive)"]
    S12 --> S13["14. News and Announcements (Official Circulars and Approvals)"]
    S13 --> S14["15. Group Project Simulation (Student / Faculty / Admin Dashboards + Notice Board)"]
    S14 --> S15["16. Newsletter Subscription (Validated Form + Brochure Link)"]
    S15 --> S16["17. Institutional Footer (Address, Helplines, Policies, Statutory Committees)"]
```

### 3. Group Project Simulation Flow

```mermaid
flowchart LR
    Role["Select Prototype Role"] --> Student["Student Dashboard (Notices, Events, Faculty Messages, Query Form)"]
    Role --> Faculty["Faculty Dashboard (Dept. Circulars, Student Query Queue, Post Notice)"]
    Role --> Admin["Administrator Dashboard (Dept. Metrics, Broadcast Health, Notice Publisher)"]
    Student --> Board["Digital Notice Board (Category Filters: Academic, Exams, Events, Placement, Admin)"]
    Faculty --> Board
    Admin --> Board
```

---

## Local Development

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

---

## Concluding Remark & Key User Benefits

This redesign elevates IIMT Bhubaneswar's digital presence into a structured, transparent, and accessible institutional platform while pairing it with a practical prototype for unified campus communication.

**What users gain from this platform:**
- **Prospective Students & Parents:** Clear discovery of all 9 AICTE-approved and BPUT-affiliated programmes, seat intakes, verified regulatory documents, scholarships, campus facilities, and direct admission links.
- **Current Students:** Instant search across notices and courses, quick access to academic resources (*IIMT Lecture Notes*), statutory committees, 24x7 support helplines, and a preview of centralized query tracking.
- **Faculty & Administration (via the Project Simulation):** A clear blueprint for streamlining department-wise circulars, notice categorization, and student-faculty-administration communication in one place.
- **Recruiters & Academic Partners:** Direct visibility into the Self Development & Placement (SD&P) Cell, verified corporate associations, international MoUs, and institutional memberships.
