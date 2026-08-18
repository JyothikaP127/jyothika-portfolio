# Portfolio Website Specification — Patcha Jyothika

Status: **Finalized — pending your go-ahead to begin implementation.**
Source of truth: `CV.pdf` (short), `Detailed_CV.pdf` (detailed), `profile.jpeg`. No fabricated content.

---

## 1. Purpose

A personal portfolio site for a B.Tech (Mathematics and Computing) student at IISc Bengaluru, built for a university spec-driven-development assignment. It should credibly represent Jyothika's real academic background, internship, research, and projects to viewers evaluating her for internships, research collaboration, or academic/technical opportunities — not a generic "software developer" template.

## 2. Target audience

- Recruiters/hiring managers screening for ML/AI/software internships or research roles.
- Faculty or research collaborators (e.g., evaluating fit for research assistantships).
- Peers/coursework reviewers (this assignment's grader).

## 3. Personal branding direction

Positioned as an **IISc Math & Computing student working across applied ML, healthcare AI, OCR/document AI, and privacy-conscious computing research** — technically credible, precise, understated. Tone: factual and specific (real metrics, real methods, real findings) rather than "passionate developer" filler. Visual identity should feel closer to a research/academic-tech portfolio than a flashy product-designer site.

**Recruiter-lens revision:** the combination in her actual CVs — healthcare ML, OCR/document AI, and privacy/surveillance research, held by one Math & Computing undergrad — is itself the distinctive angle, and doesn't need embellishment to stand out. The site's job is to get a technical reader to that evidence fast: within the first screen or two they should see real methods (SimCLR/MoCo/VICReg/Barlow Twins, PRS pipelines, LangGraph agents), not education stats or volunteering first. Personality comes from precise, specific writing (real metric names, real findings) and a small custom mark, not from generic "passionate about tech" copy.

## 4. Website structure (single-page, sectioned)

1. Navbar (sticky/fixed)
2. Hero
3. About
4. Experience (TANUH AI internship — moved above Education)
5. Projects (independent/research work — moved above Education)
6. Skills
7. Education (condensed relative to earlier draft)
8. Beyond the Code (compact leadership/activities strip — renamed from "Activities & Leadership"; standalone "Achievements" section removed, see §12)
9. Contact
10. Footer

Rationale: a technical recruiter or interviewer scans top-to-bottom for proof of ability first. Experience and Projects are now the first substantial content after the personal intro — ahead of Education — because CGPA/school scores are confirmatory, not differentiating, for this audience; the internship and projects are the differentiators. Leadership/volunteering activities are real and worth keeping (they show initiative and organization), but are sequenced last, before Contact, so they read as a rounding-out note rather than competing with the technical evidence for attention.

One-page scroll with anchor navigation is appropriate at this content volume — no need for separate routed pages, which keeps scope realistic for the assignment.

## 5. Navigation

- Sticky top nav: name/logo mark (left), links to About, Experience, Projects, Skills, Education, Contact (right, in page order), plus a "Download CV" button.
- Active-section highlighting on scroll (scrollspy).
- Mobile: hamburger menu → slide-down/slide-in panel, closes on link click, full keyboard operability (Esc to close, focus trapped while open).
- Smooth scroll to anchors, respecting `prefers-reduced-motion`.

## 6. Hero section

- Name: **Patcha Jyothika**.
- Role line: "B.Tech Student, Mathematics and Computing — Indian Institute of Science (IISc), Bengaluru".
- Framing line replaced from a generic interest list with a **concrete-capability sentence built from real work**, e.g. along the lines of "Building applied ML systems — from genetic-data risk prediction and OCR pipelines to LangGraph-based agentic AI" — grounded entirely in the TANUH internship (still just a rephrasing of real CV content, not new information), so the very first thing a reader sees is evidence, not a keyword cloud.
- Profile photo (`profile.jpeg`) placed prominently (e.g., right-aligned or circular/framed portrait), used as-is, not stylistically altered beyond standard framing (crop/border/shadow) or converted to illustration.
- Primary CTA: "View Work" (scrolls to Experience). Secondary CTA: "Download CV" (serves `CV.pdf`). Reordered so the primary action leads with evidence rather than immediately funneling the visitor off-page to the PDF.
- Small personal wordmark/monogram ("PJ") in the nav, doubling as the "back to top" anchor — a low-risk, CV-safe way to make the site feel authored rather than templated.
- No fake metrics/stat counters here (no "X projects completed" badges — not in source data).

## 7. About section

Short narrative (3–5 sentences) grounded only in CV facts: current year/program at IISc, current research/internship focus, and stated research interests, ending on one sentence that names the specific combination that makes her background distinctive — healthcare ML, document/OCR AI, and privacy-preserving-systems research together — since that combination is real (drawn directly from the internship and the two projects) and doesn't need embellishment. CGPA is *not* repeated here (it already lives in Education) to keep this section's attention on what she works on, not her transcript. No invented personality claims.

## 8. Experience section

Positioned immediately after About — this is the strongest, most differentiating evidence in the CVs (a real AI CoE internship, not coursework), so it leads.

**TANUH AI Centre of Excellence, IISc — Engineering Intern, May 2026 – Jul 2026 (Diabetes Vertical).**
Presented as one experience entry containing three sub-project cards/tabs (not duplicated again under Projects), explicitly ranked by technical weight rather than the CV's listed order:
1. **Early GDM Prediction** (featured/largest card) — models (Logistic Regression, XGBoost, TabNet), PRS pipeline, and the concrete finding (genetics-only did not significantly improve over clinical-only prediction) — the finding is foregrounded because a stated, specific negative result is stronger recruiter signal than a generic "built a model" claim.
2. **OCR Pipeline for Handwritten Medical Documents** (featured/largest card, equal weight to #1) — PaddleOCR + custom SVTR models, evaluation via CER/Word/Character Accuracy, comparison against Gemma 4.
3. **Agentic AI Pipeline** (smaller, clearly labeled "In Progress") — LangGraph multi-agent system, named agents — kept present (it's real, current work) but visually secondary since it's explicitly unfinished in the CV.

Each sub-project: technologies as tags, 2–4 factual bullets, no invented metrics beyond what's in the CVs.

## 9. Projects section

Positioned directly after Experience, before Skills/Education. Two project cards, no longer equal-weight — one flagship, one secondary:

1. **Self-Supervised Learning** (Mar–Apr 2026) — **flagship/featured card**, given the most visual space in this section. Rationale: this is self-directed reproduction of four SOTA papers (SimCLR, MoCo, VICReg, Barlow Twins) with real evaluation methodology (linear probing, cosine similarity, corruption-robustness ablations) and a supervised-vs-self-supervised comparison — the single strongest piece of evidence in either CV that she can independently implement and evaluate research-grade deep learning, not just apply library calls. Problem framing: learning representations without labels. Tools tags: PyTorch, NumPy, Matplotlib.
2. **Reimagining Human Agency in the Age of Big Tech** (May 2026 – Aug 2026, research under Prof. Sanjit Chatterjee, IISc) — secondary card. Problem: privacy/surveillance/human agency in computing systems. Approach: literature review (Chaum's blind signatures, mixnets, Nym Network), a designed and administered privacy-awareness survey, study of tracking mechanisms. Valuable for research/faculty-facing readers even though it's lighter on "software built" than the SSL project.

No "View Code"/"Live Demo" links (none exist in source material) — cards are description-only, expandable for full detail (modal or expand-in-place) rather than cramming everything into a fixed-height card. Deliberately limited to these two + the internship's three — not diluted with every activity.

## 10. Skills section

Category order changed to lead with the axes the user asked to emphasize (AI/ML and software/development) rather than starting with plain language names:
1. Machine Learning (Scikit-learn, PyTorch, XGBoost, TabNet)
2. Deep Learning (CNNs, Self-Supervised Learning, Contrastive Learning, Representation Learning, Transfer Learning)
3. Generative/Agentic AI (LangGraph, LangChain, OpenAI API, Ollama, Prompt Engineering)
4. OCR & Document AI (PaddleOCR, SVTR, Gemma 4, Image Preprocessing, OCR Evaluation)
5. Software Engineering (Git, Linux, VS Code, Virtual Environments)
6. Programming Languages (Python, C, Java, Bash)
7. Data Science (NumPy, Pandas, Matplotlib, Hypothesis)
8. Core CS (Data Structures, Algorithms, OS, Computer Architecture, Memory Management, Performance Optimization, Automata Theory)

Rendered as grouped tag/pill clusters, not one big tag soup. No invented proficiency percentages/bars (CVs give no proficiency levels — a "Python 90%" bar would be fabricated).

## 11. Education section (condensed)

Moved after Skills — it confirms credibility rather than differentiating her, so it no longer needs to sit ahead of the technical sections. IISc entry (program, CGPA, expected 2028) stays visually primary since it's the one credential a technical reader actually checks. Class X/XII entries are condensed into a single compact line each (school name, percentage, year) rather than a full table row each — real information, just visually minor. The full relevant-coursework list moves into a collapsible "show more" — supporting detail, not headline content.

## 12. Beyond the Code section (renamed from "Activities & Leadership")

The previous standalone **Achievements** block is removed as its own section: every bullet in it ("built ML pipelines for healthcare," "developed OCR systems," "worked on SOTA SSL methods," "contributed to privacy research," "active in technical/cultural leadership") is a restatement of what the Experience and Projects cards already show with more specificity — keeping it as a separate section would literally reproduce the CV rather than adding signal, which runs against the goal of this revision. Nothing from it is lost: the underlying facts already live in the Experience/Projects cards where they're more credible (with real methods and metrics attached).

What remains is a single compact section for the five Positions of Responsibility (Workshop Volunteer – SysML 2.0, Volunteer – AI by HER, Open Day Volunteer, Event Coordinator – Footprints/Pravega, Cultural Coordinator – TSS): small list/grid, title + org + one line each, placed last before Contact so it reads as "also organizes and leads" rather than competing with the technical sections for primary attention.

## 13. Contact section

Per your confirmation, display:
- Email: `jyothikap32@gmail.com` (mailto: link)
- LinkedIn: `linkedin.com/in/jyothika-p-74561333b`
- GitHub: `github.com/JyothikaP127`

No phone number, address, or DOB (none provided, and not to be shown regardless per your content rules). Simple icon-link row or cards; optionally an accessible "Copy email" affordance.

## 14. Footer

Name, short tagline, copyright year, and repeated icon links (email/LinkedIn/GitHub) + back-to-top control. No fake company/site-map links.

## 15. CV download functionality

"Download CV" button (nav + hero) links directly to `CV.pdf` (opens/downloads the short CV only, per your decision). File served from the site's public/static assets folder.

## 16. Profile photo placement

`profile.jpeg` used verbatim in the Hero (primary) and optionally echoed smaller in the About section or nav avatar. No AI regeneration/filters that alter her actual appearance — cropping/framing/border/shadow treatments are fine.

## 17. Visual design

Clean, editorial, "research portfolio" aesthetic: generous white space, strong type hierarchy, restrained color, card-based content blocks with subtle borders/shadows rather than heavy gradients. Avoid: gradients as a dominant device, stock illustrations, 3D/glassmorphism, particle backgrounds, crowded sections.

## 18. Color palette

Neutral base (off-white/white background, near-black text) with **one** accent color used consistently for links/CTAs/highlights — a deep indigo/teal-leaning tone (fits an academic/technical feel, avoids the generic "AI purple gradient" look). Exact hex values to be finalized against WCAG AA contrast during implementation (per the `dataviz`/design contrast-checking approach), not decided arbitrarily here.

## 19. Typography

A modern, highly-legible sans-serif for UI/body text (e.g., Inter/similar) paired with a slightly distinctive display face for the name/section headings to avoid the "default template" look — evaluated for real distinctiveness, not decoration. Clear scale: hero name largest, section headers consistent, body text ≥16px, generous line-height for readability.

## 20. Animation and interaction strategy

Subtle only: fade/slide-in on scroll for section entrances (once, not looping), hover states on cards/buttons/links (elevation or underline, not color-shift gimmicks), smooth-scroll nav. No auto-playing carousels, no parallax gimmicks, no excessive motion. All animation respects `prefers-reduced-motion: reduce`.

## 21. Responsive design

Mobile-first breakpoints (mobile / tablet / desktop). Nav collapses to hamburger below tablet width. Project/experience cards reflow from multi-column grid → single column. Touch targets ≥44px on mobile. Images (profile photo) scale via responsive sizing, no fixed pixel overflow.

## 22. Accessibility

Semantic HTML landmarks (`nav`, `main`, `section`, `footer`), heading hierarchy (single `h1` in hero, ordered `h2`/`h3` per section), alt text on the profile photo, visible focus states on all interactive elements, sufficient color contrast (AA), keyboard-operable nav/menu/any expandable cards, `aria-label`s on icon-only links (email/LinkedIn/GitHub).

## 23. Technical architecture

- **Stack**: React + Vite, styled with **Tailwind CSS**.
- **Structure**: content (CV-derived facts) kept in a small typed data file (e.g., `src/data/profile.ts`) separate from presentational components, so section components (`Hero`, `About`, `Experience`, `Projects`, `Skills`, `Education`, `Activities`, `Contact`) — rendered in that page order — pull from that data rather than hardcoding text inline. Experience and Projects cards carry an explicit `featured: boolean` (or rank) field in the data so the "flagship vs. secondary" sizing described in §8–9 is driven by data, not hardcoded per-component layout.
- **Assets**: `profile.jpeg` and `CV.pdf` served from a static assets/public folder, referenced by relative path (no external hosting).
- **Reusability**: shared primitives (`SectionHeading`, `Card`, `Tag`, `Button`) reused across sections rather than one-off styles per section.
- **Version control**: project will be initialized with `git init` at the start of implementation.

## 24. Deployment strategy

Deployment host to be decided later — implementation will focus on getting the site built, tested, and running correctly locally first (Vite dev server + production build). Since Vite output is a static build, it will remain deployable to Vercel/Netlify/GitHub Pages whenever a hosting decision is made, without architecture changes.

---

## Confirmed build decisions

1. **Framework**: React + Vite.
2. **Styling**: Tailwind CSS.
3. **Git**: repository will be initialized (`git init`) before scaffolding.
4. **Deployment**: deferred — build and local testing only for now.

Implementation will proceed strictly from this spec and the CV content, followed by the testing pass from the original requirements (build/runtime errors, broken images/links, responsiveness, accessibility, overflow, dead buttons).
