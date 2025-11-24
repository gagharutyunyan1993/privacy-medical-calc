# 🏥 Privacy-First Medical Risk Calculator: MVP Plan

**Status:** Draft
**Version:** 1.0
**Based on proposals from:** Alex, Lion, Sam

---

## 1. Executive Summary

The goal is to build a **Privacy-First Medical Risk Calculator** that runs entirely in the user's browser using **WebAssembly (Pyodide)**. This architecture ensures that sensitive patient data **never leaves the device**, providing "Compliance by Design" (GDPR/HIPAA) without expensive infrastructure or legal overhead.

**Key Value Proposition:**
*   **Zero Data Transmission:** 100% local processing.
*   **Instant Compliance:** No server-side storage of PII.
*   **High Utility:** Complex Python-based medical models running instantly on the client.

---

## 2. Product Scope (MVP)

### Core Features
1.  **Single-Page Application (SPA):** Fast, responsive, installable (PWA potential).
2.  **In-Browser Python Runtime:** Uses Pyodide to execute medical risk models.
3.  **First Risk Model:** **SCORE2 (Cardiovascular Risk)** (Primary candidate per Sam) or **MELD Score** (Simpler alternative per Lion).
    *   *Recommendation:* Start with MELD for the "Hello World" (Day 1-2), then implement SCORE2 for the actual MVP release.
4.  **Privacy "Kill Switch":** Content Security Policy (CSP) that technically prevents data exfiltration.
5.  **Offline Mode:** Works without internet connection after initial load.

### What is OUT of Scope for MVP
*   User Accounts / Auth (One admin password or simple access key is enough).
*   Complex Billing (Manual invoicing initially).
*   Online Python Editor (Code loading via file upload or pre-baked is sufficient).
*   Support for R/Julia models (Python only for now).

---

## 3. Technical Architecture

**Stack:**
*   **Frontend:** React + Vite
*   **Styling:** Tailwind CSS (for premium, trustworthy medical UI)
*   **Runtime:** Pyodide (WebAssembly)
*   **Hosting:** GitHub Pages / Vercel / Netlify (Static hosting only)

**Data Flow:**
1.  User inputs data in React Form.
2.  Data passed to Pyodide (in-memory).
3.  Python script calculates risk.
4.  Result returned to React.
5.  **Network:** NO requests sent with user data.

**Security Measures:**
*   **CSP Headers:** `connect-src 'self' https://cdn.jsdelivr.net;` (Blocks unauthorized uploads).
*   **Disclaimer:** "For educational/research use only" (Risk mitigation).

---

## 4. Implementation Roadmap (12 Weeks)

### Phase 1: The "Proof of Concept" (Weeks 1-2)
*   **Goal:** A working page that calculates MELD score without internet.
*   **Tasks:**
    *   [ ] Initialize React + Vite project.
    *   [ ] Integrate Pyodide.
    *   [ ] Implement MELD Score logic in Python.
    *   [ ] Create basic UI with Tailwind.
    *   [ ] Deploy to Vercel/Netlify.
    *   [ ] **Verification:** Turn off Wi-Fi and verify calculation works.

### Phase 2: The MVP Product (Weeks 3-6)
*   **Goal:** A polished product with the robust SCORE2 model and "Medical Grade" UI.
*   **Tasks:**
    *   [ ] Port SCORE2 algorithm to Python (from publications).
    *   [ ] Create a JSON-based configuration system for forms (as suggested by Alex).
    *   [ ] Implement "Privacy Badge" UI elements (explaining local processing).
    *   [ ] Add strict CSP headers.
    *   [ ] Create a "Developer/Admin" view to upload/swap model files.

### Phase 3: Validation & Pilot (Weeks 7-9)
*   **Goal:** 3 Pilot Clinics using the tool.
*   **Tasks:**
    *   [ ] Prepare the "Sales Demo" (The "Airplane Mode" trick).
    *   [ ] Outreach to Medical IT Directors (LinkedIn).
    *   [ ] Collect feedback on UX and missing inputs.

### Phase 4: Commercialization (Weeks 10-12)
*   **Goal:** First paid contract or paid pilot.
*   **Tasks:**
    *   [ ] Finalize pricing tiers (Starter/Pro/Enterprise).
    *   [ ] Add basic "Audit Log" (local download of calculation history).
    *   [ ] Launch Marketing Landing Page.

---

## 5. Go-to-Market Strategy

**Target Audience:**
*   Medical IT Directors (EU focus due to GDPR).
*   Private Clinics (Faster decision making).

**The "Killer" Demo:**
1.  Open the calculator on a tablet/laptop.
2.  **Turn on Airplane Mode.**
3.  Enter patient data and hit "Calculate".
4.  Show the instant result.
5.  *Pitch:* "Your patient's data never left this room. Physically impossible to leak."

**Pricing (Draft):**
*   **Free:** Basic calculators (BMI, etc.) for awareness.
*   **Pro (€500-5000/yr):** Custom branded calculators (SCORE2, etc.) for clinics.

---

## 6. Immediate Next Steps
1.  **Approve this plan.**
2.  **Initialize the repository.**
3.  **Build the MELD prototype (Phase 1).**
