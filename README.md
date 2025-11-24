# 🏥 Privacy-First Medical Risk Calculator

> **Zero Data Exfiltration.** Medical risk models running 100% client-side using WebAssembly.

![Privacy Badge](https://img.shields.io/badge/Privacy-First-green) ![License](https://img.shields.io/badge/License-MIT-blue)

## 🔒 Why This Exists
Standard medical calculators often send patient data to a server for processing. This creates GDPR/HIPAA compliance risks and requires complex legal agreements.

**This project is different.**
It uses **Pyodide (WebAssembly)** to run Python medical models **entirely inside your browser**.
- ❌ No data is sent to any server.
- ❌ No cookies or trackers.
- ✅ Works offline (Airplane Mode).
- ✅ Instant compliance by design.

## 🚀 Features
- **Multi-Model Support:** Includes **MELD Score** (Liver) and **SCORE2** (Cardiovascular).
- **Privacy Badge:** Visual indicator verifying offline status.
- **Developer Console:** Load your own custom Python models (JSON + .py) on the fly without redeploying.
- **Medical Grade UI:** Clean, high-contrast interface designed for clinical settings.

## 🛠️ Tech Stack
- **Frontend:** React + Vite
- **Runtime:** Pyodide (Python in WebAssembly)
- **Styling:** Tailwind CSS
- **Security:** Strict Content Security Policy (CSP)

## 📦 Installation & Usage

### Online Demo
[Link to your GitHub Pages will go here]

### Local Development
1. Clone the repo:
   ```bash
   git clone https://github.com/gagharutyunyan1993/privacy-medical-calc.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run dev server:
   ```bash
   npm run dev
   ```

## 🛡️ Disclaimer
**For educational and research purposes only.**
This software is not a certified Medical Device (MDR/FDA). It is intended to assist medical professionals in calculations, but clinical decisions should never be based solely on this tool.

## 📄 License
MIT License. Free for commercial and private use.
