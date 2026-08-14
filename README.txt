PLANT PRE-CHECK LIVE
====================
This build is connected to the existing Supabase project.

Host the contents of this folder on any HTTPS static host (GitHub Pages, Netlify, Cloudflare Pages, etc.).
Open index.html through the hosted URL. Do not run by double-clicking the file if you want PWA/service-worker features.

Features:
- Existing Plant Inspection Checklist UI
- Online inspection records
- PDFs uploaded to Supabase Storage
- Live dashboard with realtime refresh
- Search/date history
- Local IndexedDB copy retained as a fallback

UPGRADE v2
----------
- Download all matching inspection PDFs as a single ZIP.
- Dashboard one-click ZIP for the selected date.
- History ZIP respects current date/search filters.
- Cleaner dashboard/history presentation.
- Restored visible Backup/Restore controls already expected by app.js.
- Core inspection, signature, PDF generation, Supabase save and realtime logic retained.

UPGRADE v3
----------
- Settings now save operators, machines and checklist items to Supabase.
- Settings dialog close/add/delete behavior repaired.
- Saved inspections can be permanently deleted, including their Supabase PDF.
- Live Dashboard redesigned to a cleaner table/card layout based on the approved visual direction.
- Core inspection form, signatures, PDF generation, live saving and bulk ZIP remain unchanged.

V4 FIXED
- jsPDF save crash fixed with bundled library + fallback loader.
- Machine selection remembered and retained after save.
- Machine-specific questions loaded from Supabase, with bundled fallback copies.

V5 STABLE FIX
-------------
- Fixed machineSelect startup crash that disabled Dashboard, Saved Inspections and Settings.
- Startup event handlers now bind safely so one missing element cannot break the entire app.
- Machine choice is remembered and retained after save.
- Machine-specific questions remain enabled.
- Added support for Multi Head Edging Machine -> Edging checklist.
- Added a visible 'v5 stable' marker under online status for deployment checking.

V6 FIX
------
- Settings dialog now scrolls properly for long operator/machine/question lists.
- Comments are required ONLY when an answer is No.
- Yes and N/A never require comments.
- No remains highlighted/reported as an issue in PDFs, history and dashboard.

V7 FACTORY OPERATIONS SYSTEM
----------------------------
Existing Prestart Checklist remains the core/default workflow.

New live Supabase modules:
- Operations Dashboard: prestarts, issues, maintenance and low-stock summary.
- Maintenance: create jobs, assign, priority, due date, status updates and delete.
- Inventory: items, minimum stock, locations, +/- stock adjustment and low-stock warnings.
- Documents: upload/open/delete SOPs, manuals, maintenance and safety files.
- Reports: date-range summaries for prestarts and maintenance.
- Existing Saved Inspections, PDF generation, signatures, bulk PDF ZIP, machine memory,
  machine-specific questions, Settings and realtime prestart dashboard remain in place.

V8 ADMIN EDITABLE SYSTEM
------------------------
- First Settings open creates an Admin PIN; later admin edits/deletes require it.
- PIN is verified server-side and admin writes use a protected Supabase Edge Function.
- Prestart fields can be renamed, shown/hidden and made required/optional.
- Operators can be added, renamed and deleted live.
- Machines can be added, renamed and deleted live.
- Each machine's checklist can be edited, added, removed and reordered live.
- Inventory categories and units can be added/renamed/deleted live.
- Inventory items support edit, minimum stock, category, unit and live low-stock bars.
- Inventory, maintenance, document deletion and saved inspection deletion are PIN protected.
- Existing worker prestart submission remains available without the admin PIN.
