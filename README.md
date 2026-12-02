# IIMT Bhubaneswar — Website Redesign & Digital Campus Communication System

A complete redesign and frontend architecture for **Interscience Institute of Management & Technology (IIMT), Bhubaneswar**, built with **React (JavaScript)**, **Vite**, **Tailwind CSS**, **GSAP (ScrollTrigger)**, **Lenis**, **Swiper.js**, **Lucide React**, and **React Hook Form**.

Alongside the institutional website, this project integrates an interactive **Group Project Simulation** demonstrating a centralized Digital Campus Communication System connecting students, faculty, and administration.

---

## Overall Website Architecture Flowchart

```mermaid
flowchart TD
    Root["IIMT Bhubaneswar Website"] --> Global["Global Layout"]
    Root --> Home["Home Page Sections"]
    Root --> Pages["Dedicated Institutional Pages"]
    Root --> Sim["Group Project Simulation"]

    Global --> Ticker["Announcement Ticker (AICTE, BPUT, Admissions, Helplines)"]
    Global --> Nav["Responsive Navbar and Apply CTA"]
    Global --> Search["Global Search Modal (Courses, Notices, Faculty)"]
    Global --> Footer["Institutional Footer (Address, Policies, Statutory Committees)"]

    Home --> H1["Hero Section (Editorial Headline + 4-Plate Campus Switcher)"]
    Home --> H2["Institutional Intro (Est. 2007, Kaizen, Verified Counters)"]
    Home --> H3["Academic Programmes Slider (9 Courses via Swiper.js)"]
    Home --> H4["Why Choose IIMT (6 Core Pillars)"]
    Home --> H5["SD and P Placement Cell (Recruiters and Internship Partners)"]
    Home --> H6["Campus Life Gallery (Filterable Photos and Lightbox)"]
    Home --> H7["Affiliations and Certificates (UNESCO UniTwin, AIMS, ISTD, NHRD, IIC, BPGVS)"]
    Home --> H8["IIMT Lecture Notes (Management and Engineering Books)"]
    Home --> H9["Academic Leadership Voices (Chairman, Director, Principal)"]
    Home --> H10["Virtual Campus Tour (YouTube and Facebook Media)"]
    Home --> H11["News and Announcements (Official Circular Cards)"]
    Home --> H12["Embedded Project Simulation Preview"]
    Home --> H13["Newsletter Subscription (Validated Form)"]

    Pages --> P1["/about (Heritage, Leadership, Disclosures)"]
    Pages --> P2["/vision-mission (Vision, Mission, Ethos)"]
    Pages --> P3["/academics (Filterable Programs and Centres)"]
    P3 --> P3a["/academics/:slug (B.Tech, M.Tech, MBA, MCA Details)"]
    Pages --> P4["/admissions (Seat Matrix, Scholarships, Fee PDF)"]
    Pages --> P5["/placement (SD and P Cell, Recruiters, Photos)"]
    Pages --> P6["/campus-life (Hostels, Library, Labs, Transport)"]
    Pages --> P7["/achievements (AICTE UHV, MoUs, Endowments)"]
    Pages --> P8["/notices (Searchable Official Circulars)"]
    Pages --> P9["/faculty (9 Departments Directory)"]
    Pages --> P10["/contact (Validated Inquiry Form and Helplines)"]

    Sim --> SimModules["9 Core System Modules"]
    Sim --> SimRoles["Role-Based Interactive Dashboard"]
    Sim --> SimBoard["Digital Notice Board (Category Filters)"]

    SimRoles --> R1["Student Dashboard (Notices, Events, Messages, Query Form)"]
    SimRoles --> R2["Faculty Dashboard (Dept. Updates, Query Queue, Post Notice)"]
    SimRoles --> R3["Administrator Dashboard (Dept. Overview, Notice Publisher)"]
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
