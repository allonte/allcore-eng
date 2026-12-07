# ALLCORE Engineering — Internal workspace

A lightweight internal MVP for client management, quotations, invoices and payment tracking.

## Run

Open `index.html` in a modern browser, or serve this folder with any static web server. No build step or third-party runtime library is required.

## Included

- Client directory with contact details, company type and internal notes.
- Itemised quotations and invoices with editable quantities, rates and VAT.
- Print-ready documents with client acceptance, payment terms, and M-Pesa Paybill **542542**, Account **03107186836150**.
- Invoice payment recording and paid/outstanding overview.
- Browser-local persistence and JSON workspace export.
- Message-to-quotation draft assistant: paste a client request, extract likely scope items, then review and price the draft.

## Important operating note

This is a local single-browser MVP. Records are stored in that browser's local storage and do not sync between staff. Use **Company settings → Export workspace data** for a backup. Before staff rely on it for shared or confidential records, add authenticated access, a server database, automated backups, access controls and an audit trail. Confirm applicable VAT and commercial terms with your accountant before issuing official documents.

The message assistant currently extracts scope locally using text rules. It is not connected to a generative AI model. A real AI integration needs a server-side provider endpoint and secret API key; do not place provider keys in browser code. Client messages should only be sent to a provider approved by the company.
