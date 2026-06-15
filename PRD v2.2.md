# PRODUCT REQUIREMENTS DOCUMENT (PRD v2.2)
## Project: EduYatra — Localized AI Exam Prep & Global Placement Hub
**Context:** June 2026 Production Specification (Nepal Market: Urban + Rural Provinces)
**Target Exams:** IELTS Academic/General, PTE Academic, Digital SAT
**Operational Constraints:** Optimized for a 2-developer team using Cursor AI & Claude

---

## 1. Core Thesis & Strategic Moat
EduYatra combines automated high-fidelity language feedback, real-time exam metrics tracking, automated cross-border university eligibility logic, and a vetted domestic agency directory within a mobile-first, face-free user interface. 

### Hard Structural Restrictions
* **Digital SAT Boundary:** The Digital SAT incorporates NO written essay component. The SAT prep module runs entirely on multiple-choice question (MCQ) mechanics, rule-based grading, and step-by-step mathematical logic walkthroughs handled via low-cost Claude Haiku 4.5 models.
* **Speaking Pipeline Realism:** Phonetic pronunciation scoring is impossible from raw text transcripts. To preserve user trust, conversational audio tracking metrics are rendered strictly as "Content & Fluency Indicators." Pronunciation feedback is deferred to a Phase 3+ implementation using SpeechAce or Azure Pronunciation Assessment.
* **The Identity Pivot:** Due to external professional engagements, the brand utilizes zero face-branding or instructor photos. The UI leans strictly on a high-end, institutional typographic layout to build trust.

---

## 2. Competitive Features (Optimized from Alfa PTE Teardown)
* **High-Yield Prediction Tags:** Question items include an active `is_prediction` flag in PostgreSQL, allowing the dashboard to surface an aggregate "Prediction Questions Pool" counter to tap into student demand for targeted prep.
* **The Progress Ledger:** Replaces vague loading screens with fractional task completion matrices (e.g., `Read Aloud: 18 / 1552`, `Write from Dictation: 0 / 3638`) to gamify practice.
* **Inline Quick-Test Sandbox:** Low-friction microphone input and text fields sit directly inside the dashboard viewport, allowing immediate 10-second checks without deep navigation transitions.

---

## 3. Monetization Framework & Tier Configuration
The application leverages domestic payment gateways (Khalti + eSewa) split across three user brackets:

* **Free Tier:** 3 writing submissions/mo, 3 speaking sessions/mo, inline sandbox usage, and basic global college browsing.
* **Rural Tier (500 NPR/mo):** 8 writing submissions/mo, 5 speaking runs. Activates Progressive Web App (PWA) offline service-worker caching for question banks under low-connectivity 3G networks in rural districts (e.g., Dang, Jumla).
* **Premium Tier (1,000 NPR/mo):** 40 Sonnet writing calls/mo ceiling and 60 speaking evaluations/mo hard caps to protect margins. Includes weekly AI diagnostics via Haiku, dynamic study calendars, and listing referral discounts at verified consultancies.