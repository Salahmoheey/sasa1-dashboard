# Banque Misr Analytics - interactive dashboard

Open `index.html` (5-second welcome, then the summary page). No install, no server needed. Works offline.

Pages: Executive Overview, Customers, Accounts & Branches, Loans & Risk, Transactions.

## Interactions
- Click any bar, slice, line point, map governorate or table row: every other visual on the page is filtered; the full value stays as a faded bar behind the selected portion.
- Ctrl/Shift + click: multi-select. Click empty space, press Esc, or use the pill at the top to clear.
- "Governorate" dropdown (top right) filters all pages and is remembered while you navigate.
- Dark / light theme toggle (top right).

## Files
index.html (welcome + summary) - overview/customers/accounts/loans/transactions .html
css/style.css - js/app.js (engine) - js/data.js, js/joint.js (data) - js/map.js (Egypt map) - js/chart.umd.js (Chart.js) - js/brand.js (logo + background)

## Settings
Top of js/app.js: CUR (currency label, '' to hide), BRAND.
