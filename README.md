# GatePass — Event Entry Pass & QR Scanner

**Made by Yatharth Ladkat**

GatePass is a web-based entry pass generator and gate verification system for events. Upload a registrations CSV (`name`, `email`, `year`, `branch`), generate a unique QR entry pass for every attendee, and validate passes in real time at the gate using any smartphone.

---

## Features

- **Unique Entry Passes:** Generates a unique, persistent ticket ID and QR code for each person in the registrations list.
- **Attendee Pass View (`/p/#<token>`):** Clean digital ticket displaying the attendee's name, event details, and scannable QR code.
- **Gate Scanner (`/gate/`):** Turns any phone camera into a live QR scanner that verifies whether a scanned ticket ID is **Valid (Green)**, **Already Scanned (Red)**, or **Invalid (Pink)**.
- **Duplicate & Blank Row Handling:** Automatically cleans up duplicate registrations and blank rows from `registrations.csv`.
- **Live Check-in Counter:** Organiser dashboard tracks total passes generated and live check-ins.

---

## Project Structure

```text
gatepass/
├── index.html          # Organiser dashboard (sign-in, event creation, CSV upload, pass links)
├── p/index.html        # Attendee digital pass (QR code + ticket details)
├── gate/index.html     # Gate QR scanner (camera validation + name lookup)
├── config.js           # Supabase URL, anon key, and auth settings
├── schema.sql          # Database tables, RLS policies, and scan RPC functions
├── registrations.csv   # Sample registrations list (name, email, year, branch)
├── assets/
│   ├── css/            # Modern Slate & Indigo UI stylesheet
│   └── js/             # Modular ES6 scripts (core, csv, organiser, pass, gate, scanner)
└── vendor/             # supabase-js, jsQR, qrcode-generator
```

## How to Use

1. **Organiser:** Open `index.html`, sign in with your email magic link, create an event, and upload `registrations.csv` to generate unique passes.
2. **Attendee:** Open a generated pass link (`/p/#<token>`) to view the digital ticket and QR code.
3. **Gate Verification:** Open `/gate/`, enter the event's 8-character gate code, and scan any pass QR code to verify its validity.
