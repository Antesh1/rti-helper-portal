# RTI Helper Portal

A clean, mobile-responsive civic web portal for drafting Right to Information (RTI Act, 2005) applications in **English** and **हिन्दी (Hindi)**.

## Project Structure

```text
rti-helper-portal/
├── index.html                  # Root entry redirecting to ./home/index.html
├── assets/
│   ├── css/
│   │   └── styles.css          # Shared design tokens, header, footer, responsive utilities
│   └── js/
│       └── main.js             # Mobile navigation drawer, toast notifications, EN/HI toggle
├── home/
│   ├── index.html              # Home page (Hero, RTI Act key facts, 3-step guide, templates, FAQ)
│   └── home.css
├── rti-generator/
│   ├── index.html              # RTI Format Generator page (Live letter preview, copy/download/print)
│   ├── generator.css
│   └── generator.js
└── contact/
    ├── index.html              # Contact & Official RTI resources page
    ├── contact.css
    └── contact.js
```

## Features

- **Separate Folder Architecture**: Dedicated folders for `home/`, `rti-generator/`, and `contact/`.
- **Bilingual UI (EN / हिं)**: Switch between English and Hindi across all pages.
- **RTI Format Generator**:
  - Live formatted Section 6(1) RTI application preview in English or Hindi.
  - Pre-built templates (Civic/Road Work, Delayed Application, Exam Answer Sheet).
  - Dynamic point-wise question builder, fee/BPL exemption options, Copy, `.txt` Download, and Print/PDF support.
- **Mobile-First Responsive Design**: Sticky header with accessible mobile menu drawer and responsive grid layouts.

## Run Locally

Start any static HTTP server from the project root:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.
