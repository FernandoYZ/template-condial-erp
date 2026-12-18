# Condial ERP — UI template (MVP)

Static HTML + Tailwind CSS (Play CDN) prototype for client sign-off before building the modules.
Inter font, Solar icons (Iconify), white + orange palette, light glassmorphism.

## Open

Open `index.html` in a browser (internet connection required for the CDNs), or serve the folder:

    python3 -m http.server 8080

## Flow

| Page | Content |
|---|---|
| `index.html` | Login (any credentials go to the dashboard) |
| `dashboard.html` | KPI cards, percentage indicators, approval pipeline, projects (State / Private), shortcuts |
| `proyectos.html` | All projects with State / Private filter |
| `proyecto.html?id=<id>` | Project technical sheet: amounts, intro, contract, consortium, team, documents |
| `pi.html?id=<id>` | Internal Budget (PI) code tree with budget, committed and balance |
| `requerimientos.html` | Requirements list with flow stage; highlights the one just sent |
| `admin.html` | Admin only (gear icon): suppliers (RUC/DNI validation, duplicates, bank accounts, deactivate) and product catalog (variants, usual PI code, review of new products typed in requirements) |
| `requerimiento.html[?id=<id>]` | New requirement: project → data → items (PI code combobox) → send. Sending is blocked while any PI code exceeds its balance |

| `ordenes.html` | Logística tray: requirements to attend (with partial orders) and orders by status |
| `orden-nueva.html?req=<code>` | Generate an order: items to include (partial allowed), quote comparison with cheapest flag and selection rationale, order data, PI balance check, IGV |
| `orden.html?oc=<code>` | Order detail: approval path (Logística → Jefe/Gerente → Socio → Finanzas), decision history, lock after partner approval. "Ver como (demo)" switches role to walk the flow |

| `finanzas.html` | Finanzas tray: only orders with all approvals; to review, observed, pending payment and paid |
| `expediente.html?oc=<code>` | Payment file: approvals from history, supplier invoice check (must match the order), observe / lift observation, total payment with tax deduction (detracción, retención), voucher required, duplicate-payment guard |

Tax deduction rates and suggestions come from legacy usage and must be confirmed with Condial's Finanzas team.

## Simulated latency

Pages show skeletons while a fake request resolves (~0.7–1.1 s), to preview how the UI behaves with a slow API or
HTMX server round-trips. Add `?latency=<ms>` to any page to change it (`?latency=0` disables it, `?latency=3000` slows it down).
Page navigations use cross-document View Transitions (Chrome, Edge, Safari 18.2+).

## Data

`assets/js/data.js` holds mock data shaped after the legacy tables (`proyectos`, `list_pi`,
`requerimientos`, `requerimientos_detalles`). Projects marked `demo` are illustrative.

Changes made in `admin.html`, submitted requirements, orders and payments are stored in the browser (`localStorage`) so the requirement form sees them.
Use "Restablecer datos demo" in Administración to go back to the sample data.
