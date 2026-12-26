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
| `requerimiento-ver.html?req=<code>` | Requirement detail: data, items with PI code, how much of each item is already in orders, and the orders it generated |
| `imprimir.html?req=<code>` or `?oc=<code>` | Printable A4 format of a requirement or an order. The font shrinks, and the items split into two columns, so it always fits on one page. Layout and signers are a proposal: Condial has not defined them |
| `admin.html` | Admin only (gear icon): suppliers (RUC/DNI validation, duplicates, bank accounts, deactivate) and product catalog (variants, usual PI code, review of new products typed in requirements) |
| `requerimiento.html[?id=<id>]` | New requirement: project → data → items (PI code combobox) → send. Sending is blocked while any PI code exceeds its balance |

| `ordenes.html` | Logística tray: requirements to attend (with partial orders) and orders by status |
| `orden-nueva.html?req=<code>` | Generate an order: items to include (partial allowed), quote comparison with cheapest flag and optional comment on the choice, order data, PI balance check, IGV |
| `orden.html?oc=<code>` | Order detail: approval path (Logística → Jefe/Gerente → Socio → Finanzas), decision history, lock after partner approval. Actions depend on the current user's permissions; the partner decides through a link |
| `ordenes.html#partner` | Group validated orders and prepare one link for the partner; replace the link or undo the group |
| `aprobar.html?t=<token>` | Partner page, without navigation. Each order shows its purpose and how its quote compares, expands to the full detail and support, and is approved or rejected on its card; the rest can be approved together. He can leave some undecided and return with the same link. It expires after 7 days and stops working when replaced |

| `finanzas.html` | Finanzas tray: only orders with all approvals; to review, observed, pending payment and paid |
| `expediente.html?oc=<code>` | Payment file: approvals from history, supplier invoice check (must match the order), observe / lift observation, total payment with tax deduction (detracción, retención), voucher required, duplicate-payment guard |

Tax deduction rates and suggestions come from legacy usage and must be confirmed with Condial's Finanzas team.

## Roles

`CONDIAL.roles` in `assets/js/data.js` maps each role to its permissions; pages ask `C.can('<permission>')`.
Switch users from the avatar in the top bar (demo). Every user can create requirements.

| Role | Can |
|---|---|
| Administrador | Manage suppliers and products, view Finanzas |
| Logística | Generate and authorize orders, send groups to the partner |
| Jefe/Gerente de Obra | Validate orders, send groups to the partner |
| Finanzas | Review payment files and register payments |
| Solicitante | Create requirements and view |

The same Logística user may generate and authorize an order (confirmed 2026-12-21).

The partner is not a user. Validated orders are sent to him in groups; the tray shows the link only until emails exist.
These checks are UI only. In production the backend must enforce every permission, store only a hash of the link token,
email the link straight to the partner and never show it to internal users: whoever holds it can decide the orders.

## Simulated latency

Pages show skeletons while a fake request resolves (~0.7–1.1 s), to preview how the UI behaves with a slow API or
HTMX server round-trips. Add `?latency=<ms>` to any page to change it (`?latency=0` disables it, `?latency=3000` slows it down).
Page navigations use cross-document View Transitions (Chrome, Edge, Safari 18.2+).

## Notifications and toasts

- The bell opens a drawer with one notice per order waiting for the current user; each one links to its order.
- Notices and toasts are dismissed by swiping sideways (finger or mouse) or with their close button.
  Dismissing hides the notice, never the task: the order stays in its tray and in the pending count, and it
  notifies again when something new happens to it. Dismissed notices can be shown again from the drawer.
- `CONDIAL.toast(type, text, title)` is a plain JS and CSS port of the shape, timings and easing of
  [Sileo](https://github.com/hiaaryan/sileo) (MIT license); the React library itself is not a dependency.
  Errors stay until the user closes them. With reduced motion enabled, toasts do not animate.
- `CONDIAL.createDrawer()` is the shared side panel, also used by the supplier and product forms.

## Data

`assets/js/data.js` holds mock data shaped after the legacy tables (`proyectos`, `list_pi`,
`requerimientos`, `requerimientos_detalles`). Projects marked `demo` are illustrative.

Changes made in `admin.html`, submitted requirements, orders and payments are stored in the browser (`localStorage`) so the requirement form sees them.
Use "Restablecer datos demo" in Administración to go back to the sample data.
