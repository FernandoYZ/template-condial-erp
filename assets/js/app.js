// Shared helpers and layout pieces for the Condial ERP template.

(function () {
  const C = window.CONDIAL;

  const penFormatter = new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'PEN',
    minimumFractionDigits: 2,
  });

  const compactFormatter = new Intl.NumberFormat('es-PE', {
    notation: 'compact',
    maximumFractionDigits: 1,
  });

  C.money = (value) => (value == null ? 'Por definir' : penFormatter.format(value));
  C.compact = (value) => (value == null ? '—' : 'S/ ' + compactFormatter.format(value));
  C.date = (iso) =>
    iso ? new Date(iso + 'T00:00:00').toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';

  C.escape = (text) =>
    String(text ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);

  C.initials = (text) =>
    String(text)
      .replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ ]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 2)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('');

  C.param = (name) => new URLSearchParams(location.search).get(name);

  // Text normalization for matching (accents, case, punctuation).
  C.norm = (text) =>
    String(text ?? '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toUpperCase()
      .replace(/[^A-Z0-9]+/g, ' ')
      .trim();

  // Peruvian document validators.
  C.validateRuc = (ruc) => {
    if (!/^(10|15|17|20)\d{9}$/.test(ruc)) return false;
    const weights = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2];
    const sum = weights.reduce((s, w, i) => s + w * Number(ruc[i]), 0);
    let digit = 11 - (sum % 11);
    if (digit === 10) digit = 0;
    if (digit === 11) digit = 1;
    return digit === Number(ruc[10]);
  };
  C.validateDni = (dni) => /^\d{8}$/.test(dni) && !/^(\d)\1{7}$/.test(dni);
  C.validateCci = (cci) => /^\d{20}$/.test(String(cci).replace(/\D/g, '')) && String(cci).replace(/\D/g, '').length === 20;
  C.projectIdFromUrl = () => Number(C.param('id'));
  C.findProject = (id) => C.projects.find((p) => p.id === id) || null;
  C.getProject = (id) => C.findProject(id) || C.projects[0];

  // Simulated API / server latency so skeletons can be reviewed.
  // Override with ?latency=<ms> (0 disables it).
  C.latency = (base = 700) => {
    const override = C.param('latency');
    const ms = override != null ? Number(override) : base + Math.random() * 400;
    return new Promise((resolve) => setTimeout(resolve, ms));
  };

  // PI rows scaled to the project's direct cost, with parent totals rolled up.
  C.buildPi = (project) => {
    const baseTotal = C.piTemplate.reduce((sum, r) => sum + (r.budget || 0), 0);
    // No direct cost yet means no PI amounts loaded: show the structure in zero.
    const factor = project.directCost ? project.directCost / baseTotal : 0;
    const rows = C.piTemplate.map((r) => ({
      ...r,
      depth: r.code.split('.').length - 1,
      budget: r.budget != null ? Math.round(r.budget * factor * 100) / 100 : 0,
      balance: r.balance != null ? Math.round(r.balance * factor * 100) / 100 : 0,
      isLeaf: r.budget != null,
    }));
    rows.forEach((row) => {
      if (row.isLeaf) return;
      const children = rows.filter((r) => r.isLeaf && r.code.startsWith(row.code + '.'));
      row.budget = children.reduce((s, r) => s + r.budget, 0);
      row.balance = children.reduce((s, r) => s + r.balance, 0);
    });
    return rows;
  };

  C.piTotals = (rows) => {
    const leaves = rows.filter((r) => r.isLeaf);
    const budget = leaves.reduce((s, r) => s + r.budget, 0);
    const balance = leaves.reduce((s, r) => s + r.balance, 0);
    const committed = budget - balance;
    return { budget, balance, committed, pct: budget ? Math.round((committed / budget) * 100) : 0 };
  };

  // ---------- Roles and permissions ----------
  // UI only: the backend must check the same permission on every operation.
  C.can = (permission) => (C.roles[C.user.role] || []).includes(permission);
  C.requirePermission = (permission) => {
    if (C.can(permission)) return;
    document.querySelector('main').innerHTML = `<div class="card p-10 text-center"><p class="font-medium">No tienes permiso para ver esta página</p><p class="mt-1 text-sm text-ink-500">Tu rol es ${C.escape(C.user.role)}.</p></div>`;
    throw new Error('missing permission: ' + permission);
  };
  // Orders waiting for the current user.
  C.myPendingOrders = () =>
    C.orders.filter(
      (o) =>
        (C.can('orden.autorizar') && o.status === 'Pendiente de Logística') ||
        (C.can('orden.validar') && o.status === 'Pendiente de Jefe/Gerente') ||
        (C.can('orden.enviar_link_socio') && o.status === 'Pendiente del socio' && !C.batchOf(o)) ||
        (C.can('pago.registrar') && o.status !== 'Pagada' && C.financeStatuses.includes(o.status))
    );
  C.myPending = () => C.myPendingOrders().length;

  // ---------- Partner batches: several orders, one link, one decision per order ----------
  const newLink = () => ({
    token: Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join(''),
    expiresAt: new Date(Date.now() + C.partner.linkDays * 86400000).toISOString(),
  });
  C.batchOf = (order) => C.partnerBatches.find((b) => b.orders.includes(order.code)) || null;
  C.batchOrders = (batch) => batch.orders.map(C.orderByCode).filter(Boolean);
  C.batchPending = (batch) => C.batchOrders(batch).filter((o) => o.status === 'Pendiente del socio');
  // Validated orders that are not in any batch yet.
  C.ordersToSend = () => C.orders.filter((o) => o.status === 'Pendiente del socio' && !C.batchOf(o));
  C.createBatch = (codes) => {
    const allowed = C.ordersToSend().map((o) => o.code).filter((code) => codes.includes(code));
    if (!allowed.length) return null;
    const seq = C.partnerBatches.reduce((max, b) => Math.max(max, Number(b.code.split('-')[1])), 0) + 1;
    const batch = { code: `ENV-${String(seq).padStart(4, '0')}`, orders: allowed, createdBy: C.user.name, createdAt: new Date().toISOString(), ...newLink() };
    C.partnerBatches.push(batch);
    return batch;
  };
  // The previous link stops working.
  C.renewBatchLink = (batch) => Object.assign(batch, newLink());
  // Undecided orders go back to the list; decided ones stay as part of the batch.
  C.undoBatch = (batch) => {
    batch.orders = C.batchOrders(batch).filter((o) => o.status !== 'Pendiente del socio').map((o) => o.code);
    Object.assign(batch, newLink());
    if (!batch.orders.length) C.partnerBatches = C.partnerBatches.filter((b) => b !== batch);
  };
  C.batchUrl = (batch) => new URL(`aprobar.html?t=${batch.token}`, location.href).href;
  C.batchByToken = (token) => (token && C.partnerBatches.find((b) => b.token === token)) || null;
  // 'invalid' | 'done' | 'expired' | 'active'
  C.batchState = (batch) => {
    if (!batch) return 'invalid';
    if (!C.batchPending(batch).length) return 'done';
    return Date.now() >= new Date(batch.expiresAt).getTime() ? 'expired' : 'active';
  };

  // ---------- Orders domain helpers ----------
  C.supplier = (id) => C.suppliers.find((x) => x.id === id) || null;
  C.requestByCode = (code) => C.requests.find((r) => r.code === code) || null;
  C.orderByCode = (code) => C.orders.find((o) => o.code === code) || null;
  C.ordersOf = (reqCode) => C.orders.filter((o) => o.reqCode === reqCode);
  C.isActiveOrder = (o) => o.status !== 'Rechazada';

  // Quantity of a requirement line already placed in non-rejected orders.
  C.orderedQty = (reqCode, lineId) =>
    C.ordersOf(reqCode)
      .filter(C.isActiveOrder)
      .reduce((s, o) => s + o.lines.filter((l) => l.lineId === lineId).reduce((t, l) => t + l.qty, 0), 0);

  C.pendingLines = (req) =>
    (req.lines || []).map((l) => ({ ...l, remaining: Math.max(0, l.qty - C.orderedQty(req.code, l.id)) })).filter((l) => l.remaining > 0);

  C.requestAmount = (req) => (req.lines || []).reduce((s, l) => s + l.qty * (l.estPrice || 0), 0);

  // A requirement's stage follows its most recent order; without orders it keeps its own.
  const STAGE_BY_STATUS = {
    'En preparación': 'Logística',
    'Pendiente de Logística': 'Logística',
    'Pendiente de Jefe/Gerente': 'Jefe de Obra',
    'Pendiente del socio': 'Socio',
    Rechazada: 'Rechazado',
    'Aprobada por socio': 'Finanzas',
    'En revisión de Finanzas': 'Finanzas',
    'Observada por Finanzas': 'Finanzas',
    'Pendiente de pago': 'Finanzas',
    Pagada: 'Pagado',
  };
  C.requestStage = (req) => {
    const orders = C.ordersOf(req.code);
    if (!orders.length) return req.stage;
    if (C.pendingLines(req).length && orders.every((o) => o.status !== 'Pendiente de Logística')) return 'Logística';
    return STAGE_BY_STATUS[orders[orders.length - 1].status] || req.stage;
  };

  C.orderTotals = (order) => {
    const gross = order.lines.reduce((s, l) => s + l.qty * (Number(l.price) || 0), 0);
    const taxable = ['Factura', 'Boleta'].includes(order.receipt);
    if (order.includesIgv) {
      const subtotal = taxable ? gross / 1.18 : gross;
      return { subtotal, igv: gross - subtotal, total: gross };
    }
    const igv = taxable ? gross * 0.18 : 0;
    return { subtotal: gross, igv, total: gross + igv };
  };

  C.nextOrderCode = (type) => {
    const prefix = (C.orderTypes.find((t) => t.value === type) || C.orderTypes[0]).prefix;
    const seq = C.orders.filter((o) => o.code.startsWith(prefix + '-')).map((o) => Number(o.code.split('-')[1])).reduce((a, b) => Math.max(a, b), 0) + 1;
    return `${prefix}-${String(seq).padStart(4, '0')}-${String(new Date().getFullYear()).slice(2)}`;
  };

  C.statusStyle = (status) =>
    ({
      'En preparación': 'bg-ink-100 text-ink-600',
      'Pendiente de Logística': 'bg-sky-50 text-sky-700',
      'Pendiente de Jefe/Gerente': 'bg-violet-50 text-violet-700',
      'Pendiente del socio': 'bg-brand-50 text-brand-700',
      Rechazada: 'bg-rose-50 text-rose-700',
      'Aprobada por socio': 'bg-emerald-50 text-emerald-700',
      'En revisión de Finanzas': 'bg-amber-50 text-amber-700',
      'Observada por Finanzas': 'bg-rose-50 text-rose-700',
      'Pendiente de pago': 'bg-amber-50 text-amber-700',
      Pagada: 'bg-emerald-100 text-emerald-800',
    })[status] || 'bg-ink-100 text-ink-600';

  C.stageStyle = (stage) =>
    ({
      'Logística': 'bg-sky-50 text-sky-700',
      'Jefe de Obra': 'bg-violet-50 text-violet-700',
      Socio: 'bg-brand-50 text-brand-700',
      Finanzas: 'bg-amber-50 text-amber-700',
      Pagado: 'bg-emerald-50 text-emerald-700',
      Rechazado: 'bg-rose-50 text-rose-700',
    })[stage] || 'bg-ink-100 text-ink-600';

  // ---------- Finance helpers ----------
  C.paymentOf = (orderCode) => C.payments.find((p) => p.orderCode === orderCode) || null;
  C.isApprovedBySocio = (o) => o.history.some((e) => e.stage === 'Socio' && e.action === 'Aprobada');
  // Required approvals for Finanzas (doc 05 §2): who and when, from the immutable history.
  C.approvalChecks = (o) => [
    { label: 'Logística autorizó', ev: [...o.history].reverse().find((e) => e.stage === 'Logística' && e.action === 'Autorizada') },
    { label: 'Jefe/Gerente de Obra validó', ev: [...o.history].reverse().find((e) => e.stage === 'Jefe/Gerente de Obra' && e.action === 'Validada') },
    { label: 'Socio aprobó', ev: [...o.history].reverse().find((e) => e.stage === 'Socio' && e.action === 'Aprobada') },
  ];
  C.nextPaymentCode = () => {
    const seq = C.payments.map((p) => Number(p.code.split('-')[1])).reduce((a, b) => Math.max(a, b), 0) + 1;
    return `CPF-${String(seq).padStart(4, '0')}-${String(new Date().getFullYear()).slice(2)}`;
  };
  C.round2 = (n) => Math.round((Number(n) || 0) * 100) / 100;
  // Suggested deduction from legacy usage; Finanzas confirms or changes it.
  C.suggestDeduction = (o, total) => {
    if (o.receipt === 'Recibo por honorarios' && total > 1500) return { type: 'Retención de renta (4.ª categoría)', why: 'Recibo por honorarios mayor a S/ 1,500.' };
    if (o.type === 'Servicio' && o.receipt === 'Factura' && total > 700) return { type: 'Detracción', why: 'Servicio con factura mayor a S/ 700. Verifica el porcentaje según el tipo de servicio.' };
    return null;
  };
  C.daysSince = (iso) => Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 86400000));

  C.dateTime = (iso) =>
    new Date(iso).toLocaleString('es-PE', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });

  const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Swipe sideways (finger or mouse) to dismiss. Vertical scrolling keeps working: see .swipeable.
  C.swipeToDismiss = (el, onDismiss) => {
    let start = null;
    let dx = 0;
    let dragging = false;
    el.classList.add('swipeable');

    const settle = (to, opacity, done) => {
      el.style.transition = reducedMotion() ? 'none' : 'translate 0.22s ease-out, opacity 0.22s ease-out';
      el.style.translate = to;
      el.style.opacity = opacity;
      setTimeout(() => {
        if (dragging) return;
        el.style.transition = '';
        done?.();
      }, reducedMotion() ? 0 : 220);
    };

    el.addEventListener('dragstart', (e) => e.preventDefault());
    el.addEventListener('pointerdown', (e) => {
      if (start || !e.isPrimary || e.button !== 0) return;
      start = { id: e.pointerId, x: e.clientX, y: e.clientY, at: e.timeStamp };
      dx = 0;
      dragging = false;
    });
    // On window, so the gesture also ends when the pointer is released outside before the drag starts.
    const move = (e) => {
      if (!start || e.pointerId !== start.id) return;
      dx = e.clientX - start.x;
      if (!dragging) {
        if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - start.y)) return;
        dragging = true;
        el.setPointerCapture(e.pointerId);
        el.style.transition = 'none';
      }
      el.style.translate = `${dx}px 0`;
      el.style.opacity = String(Math.max(0.2, 1 - Math.abs(dx) / el.offsetWidth));
    };
    const end = (e) => {
      if (!start || e.pointerId !== start.id) return;
      const speed = Math.abs(dx) / Math.max(1, e.timeStamp - start.at);
      const dismiss = dragging && e.type === 'pointerup' && (Math.abs(dx) > el.offsetWidth * 0.35 || (speed > 0.5 && Math.abs(dx) > 40));
      start = null;
      if (!dragging) return;
      // The click that follows a drag must not open the link underneath.
      const swallow = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
      };
      el.addEventListener('click', swallow, { capture: true, once: true });
      setTimeout(() => el.removeEventListener('click', swallow, { capture: true }), 0);
      dragging = false;
      if (dismiss) {
        stop();
        settle(`${Math.sign(dx) * 110}% 0`, '0', onDismiss);
      } else settle('0 0', '1');
    };
    const stop = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    return stop;
  };

  // Toasts: a dark pill that stretches into a panel and shrinks back before leaving.
  // Shape, timings and easing adapted from Sileo (https://github.com/hiaaryan/sileo, MIT license)
  // to plain JS and CSS transitions; see the .toast rules in app.css.
  // Plain strokes: the badge already draws the circle around them.
  const glyph = (path) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}" /></svg>`;
  const CROSS = 'M6 6l12 12M18 6L6 18';
  const TOAST_TYPES = {
    success: { icon: 'M5 12.5l4.5 4.5L19 7.5', color: '#34d399', title: 'Listo' },
    error: { icon: CROSS, color: '#fb7185', title: 'Error' },
    warning: { icon: 'M12 5v8M12 18.5v.01', color: '#fbbf24', title: 'Atención' },
    info: { icon: 'M12 5.5v.01M12 11v8', color: '#fb923c', title: 'Información' },
  };
  const TOAST = { limit: 3, height: 40, radius: 16, blur: 8, expandAt: 150, collapseAt: 4000, dismissAt: 6000, exit: 600 };
  let toastSeq = 0;

  const toastStack = () => {
    let stack = document.getElementById('toast-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'toast-stack';
      stack.className = 'toast-stack';
      stack.setAttribute('aria-live', 'polite');
      document.body.appendChild(stack);
    }
    return stack;
  };

  C.toast = (type, text, title) => {
    const cfg = TOAST_TYPES[type] || TOAST_TYPES.info;
    const isError = cfg === TOAST_TYPES.error;
    const heading = title || cfg.title;
    const stack = toastStack();
    const live = () => [...stack.children].filter((t) => !t.classList.contains('leaving'));

    // Errors stay until closed, so a repeated one updates the text instead of piling up.
    const key = isError ? heading : '';
    const repeated = isError && live().find((t) => t.dataset.key === key);
    if (repeated) return repeated.update(text);

    const filterId = `toast-goo-${++toastSeq}`;
    const el = document.createElement('div');
    el.className = 'toast';
    el.dataset.key = key;
    el.setAttribute('role', isError ? 'alert' : 'status');
    el.style.setProperty('--tone', cfg.color);
    el.innerHTML = `
      <svg class="toast-shape" aria-hidden="true">
        <filter id="${filterId}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="${TOAST.blur}" result="blur" />
          <feColorMatrix in="blur" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10" result="goo" />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
        <g filter="url(#${filterId})">
          <rect class="toast-pill" rx="${TOAST.radius}" />
          <rect class="toast-panel" y="${TOAST.height}" rx="${TOAST.radius}" />
        </g>
      </svg>
      <div class="toast-head">
        <span class="toast-badge">${glyph(cfg.icon)}</span>
        <p class="toast-title">${C.escape(heading)}</p>
        <button type="button" class="toast-close" aria-label="Cerrar aviso">${glyph(CROSS)}</button>
      </div>
      <p class="toast-text"></p>`;
    stack.appendChild(el);

    const body = el.querySelector('.toast-text');
    const filter = el.querySelector('filter');
    const width = el.offsetWidth;
    const pillWidth = Math.min(width, el.querySelector('.toast-head').offsetWidth);
    el.style.setProperty('--pill-w', `${pillWidth}px`);
    el.style.setProperty('--pill-x', `${(width - pillWidth) / 2}px`);
    el.update = (next) => {
      body.textContent = next;
      const panelHeight = Math.max(50, body.offsetHeight);
      const margin = TOAST.blur * 2;
      el.style.setProperty('--panel-h', `${panelHeight}px`);
      // A fixed region, so the filter area does not change while the shape moves.
      Object.entries({ x: -margin, y: -margin, width: width + margin * 2, height: TOAST.height + panelHeight + margin * 3 }).forEach(([k, v]) =>
        filter.setAttribute(k, v)
      );
    };
    el.update(text);

    const bornAt = performance.now();
    let timers = [];
    const after = (ms, fn) => timers.push(setTimeout(fn, ms));
    const clear = () => {
      timers.forEach(clearTimeout);
      timers = [];
    };
    const setOpen = (open) => el.classList.toggle('open', open);
    // Shrinks back to the pill while it fades, and gives its place back to the other toasts.
    el.dismiss = () => {
      if (el.classList.contains('leaving')) return;
      clear();
      stopSwipe();
      setOpen(false);
      el.classList.add('leaving');
      setTimeout(() => el.remove(), reducedMotion() ? 0 : TOAST.exit);
    };
    const stopSwipe = C.swipeToDismiss(el, el.dismiss);
    el.querySelector('.toast-close').addEventListener('click', el.dismiss);

    // Errors wait for the user. The rest shrink and leave, unless someone is reading them.
    const schedule = (collapseAt, dismissAt) => {
      if (isError) return;
      after(collapseAt, () => setOpen(false));
      after(dismissAt, el.dismiss);
    };
    const hold = () => {
      if (el.classList.contains('leaving')) return;
      clear();
      setOpen(true);
    };
    const release = () => {
      if (el.classList.contains('leaving') || el.matches(':hover') || el.contains(document.activeElement)) return;
      clear();
      // Never less than the time it had left, in case the pointer only brushed it.
      const age = performance.now() - bornAt;
      schedule(Math.max(1000, TOAST.collapseAt - age), Math.max(2500, TOAST.dismissAt - age));
    };
    el.addEventListener('pointerenter', hold);
    el.addEventListener('pointerleave', release);
    el.addEventListener('focusin', hold);
    el.addEventListener('focusout', () => setTimeout(release, 0));

    // Errors never make room for other toasts: only their user closes them.
    const extra = live().length - TOAST.limit;
    if (extra > 0) live().filter((t) => t !== el && !t.dataset.key).slice(0, extra).forEach((t) => t.dismiss());

    el.getBoundingClientRect(); // commit the starting state, so the entrance animates
    el.classList.add('ready');
    after(TOAST.expandAt, () => setOpen(true));
    schedule(TOAST.collapseAt, TOAST.dismissAt);
  };

  // Right-side drawer shared by every page. `body` and `footer` are trusted HTML.
  // Any [data-close] element inside closes it, and so do Escape and the overlay.
  C.createDrawer = ({ id, title = '', body = '', footer = '', width = 'max-w-xl', onClose }) => {
    document.body.insertAdjacentHTML(
      'beforeend',
      `<div id="${id}" class="fixed inset-0 z-50 hidden" aria-hidden="true">
        <div data-close id="${id}-overlay" class="absolute inset-0 bg-ink-900/20 backdrop-blur-[2px] transition-opacity opacity-0"></div>
        <aside id="${id}-panel" role="dialog" aria-modal="true" aria-labelledby="${id}-title" tabindex="-1" class="absolute right-0 top-0 h-full w-full ${width} bg-white shadow-lift flex flex-col outline-none translate-x-full transition-transform duration-300 motion-reduce:transition-none">
          <header class="flex items-center justify-between px-6 h-16 border-b border-ink-100 shrink-0">
            <h2 id="${id}-title" class="text-base font-semibold tracking-tight">${C.escape(title)}</h2>
            <button type="button" data-close class="size-9 grid place-items-center rounded-xl hover:bg-ink-50 text-ink-500" aria-label="Cerrar"><iconify-icon icon="solar:close-circle-linear" class="text-xl"></iconify-icon></button>
          </header>
          ${body}
          ${footer ? `<footer class="flex items-center justify-between gap-3 px-6 py-4 border-t border-ink-100 shrink-0">${footer}</footer>` : ''}
        </aside>
      </div>`
    );
    const root = document.getElementById(id);
    const overlay = document.getElementById(`${id}-overlay`);
    const panel = document.getElementById(`${id}-panel`);
    let isOpen = false;
    let hideTimer = null;
    let opener = null;

    const drawer = {
      root,
      panel,
      get isOpen() {
        return isOpen;
      },
      open(nextTitle) {
        if (nextTitle) document.getElementById(`${id}-title`).textContent = nextTitle;
        if (!isOpen) opener = document.activeElement;
        isOpen = true;
        clearTimeout(hideTimer);
        root.classList.remove('hidden');
        root.setAttribute('aria-hidden', 'false');
        requestAnimationFrame(() => {
          if (!isOpen) return;
          overlay.classList.remove('opacity-0');
          panel.classList.remove('translate-x-full');
        });
        panel.focus({ preventScroll: true });
      },
      close() {
        if (!isOpen) return;
        isOpen = false;
        overlay.classList.add('opacity-0');
        panel.classList.add('translate-x-full');
        if (opener?.isConnected) opener.focus({ preventScroll: true });
        hideTimer = setTimeout(() => {
          root.classList.add('hidden');
          root.setAttribute('aria-hidden', 'true');
        }, 300);
        onClose?.();
      },
    };
    root.addEventListener('click', (e) => {
      if (e.target.closest('[data-close]')) drawer.close();
    });
    document.addEventListener('keydown', (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') return drawer.close();
      if (e.key !== 'Tab') return;
      // Keep the keyboard inside the dialog, but let it reach the toasts above it.
      if (document.activeElement?.closest('.toast')) return;
      const items = [...panel.querySelectorAll('a[href], button, input, select, textarea')].filter((x) => !x.disabled && x.offsetParent);
      const first = items[0];
      const last = items[items.length - 1];
      const at = document.activeElement;
      if (e.shiftKey && (at === first || at === panel)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && at === last) {
        e.preventDefault();
        first.focus();
      }
    });
    return drawer;
  };

  // ---------- Notifications ----------
  // One per order waiting for the current user. Dismissing hides the notice, never the task: the
  // order stays in its tray and in the pending count. A new event on the order notifies again.
  const readDismissed = () => {
    try {
      return JSON.parse(localStorage.getItem(C.dismissedKey) || '{}');
    } catch (e) {
      return {};
    }
  };
  const writeDismissed = (ids) => {
    try {
      localStorage.setItem(C.dismissedKey, JSON.stringify({ ...readDismissed(), [C.user.id]: ids }));
    } catch (e) {
      /* storage unavailable: the notice comes back on the next page */
    }
  };
  const NOTICE_BY_STATUS = {
    'Pendiente de Logística': { title: 'Orden por autorizar', icon: 'solar:clipboard-check-linear' },
    'Pendiente de Jefe/Gerente': { title: 'Orden por validar', icon: 'solar:check-read-linear' },
    'Pendiente del socio': { title: 'Orden por enviar al socio', icon: 'solar:plain-linear' },
    'Aprobada por socio': { title: 'Orden por revisar', icon: 'solar:bill-list-linear' },
    'En revisión de Finanzas': { title: 'Revisión en curso', icon: 'solar:bill-list-linear' },
    'Observada por Finanzas': { title: 'Orden observada', icon: 'solar:danger-triangle-linear' },
    'Pendiente de pago': { title: 'Orden por pagar', icon: 'solar:wallet-money-linear' },
  };
  C.notifications = () =>
    C.myPendingOrders()
      .map((order) => {
        const at = order.history[order.history.length - 1]?.at || order.date;
        return {
          id: `${order.code}|${order.status}|${at}`,
          at,
          order,
          ...(NOTICE_BY_STATUS[order.status] || { title: order.status, icon: 'solar:bell-linear' }),
          href: `${C.can('pago.registrar') ? 'expediente' : 'orden'}.html?oc=${encodeURIComponent(order.code)}`,
        };
      })
      .sort((a, b) => String(b.at).localeCompare(String(a.at)));

  let noticesDrawer = null;
  let noticeCleanups = [];
  const renderNotices = () => {
    // Listeners of the replaced list must not outlive it.
    noticeCleanups.forEach((stop) => stop());
    noticeCleanups = [];
    const all = C.notifications();
    const known = new Set(all.map((n) => n.id));
    const dismissed = (readDismissed()[C.user.id] || []).filter((id) => known.has(id));
    const visible = all.filter((n) => !dismissed.includes(n.id));
    const list = document.getElementById('notices-list');
    list.innerHTML = visible.length
      ? visible
          .map(
            (n) => `
        <li class="notice" data-notice="${C.escape(n.id)}">
          <a href="${n.href}" class="flex items-start gap-3 p-4 pr-12 rounded-2xl">
            <span class="grid place-items-center size-10 rounded-xl shrink-0 ${C.statusStyle(n.order.status)}"><iconify-icon icon="${n.icon}" class="text-xl"></iconify-icon></span>
            <span class="min-w-0">
              <span class="block text-sm font-medium">${C.escape(n.title)}</span>
              <span class="block text-[13px] text-ink-600 truncate"><span class="font-mono">${C.escape(n.order.code)}</span> · ${C.escape(C.supplier(n.order.supplierId)?.name || 'Sin proveedor')}</span>
              <span class="block mt-0.5 text-[12px] text-ink-500">${C.money(C.orderTotals(n.order).total)} · ${C.dateTime(n.at)}</span>
            </span>
          </a>
          <button type="button" data-dismiss class="absolute right-2 top-2 size-9 grid place-items-center rounded-xl text-ink-400 hover:text-ink-900 hover:bg-ink-50" aria-label="Descartar aviso de ${C.escape(n.order.code)}"><iconify-icon icon="solar:close-circle-linear" class="text-lg"></iconify-icon></button>
        </li>`
          )
          .join('')
      : `<li class="py-16 text-center">
          <iconify-icon icon="solar:bell-off-linear" class="text-3xl text-ink-300"></iconify-icon>
          <p class="mt-2 text-sm font-medium">No tienes avisos</p>
          ${all.length ? '<p class="mt-1 text-[13px] text-ink-500">Descartaste los avisos, pero las órdenes siguen pendientes.</p>' : ''}
        </li>`;
    document.getElementById('notices-count').textContent = all.length
      ? `${all.length} ${all.length === 1 ? 'orden' : 'órdenes'} por atender`
      : 'No tienes órdenes por atender';
    document.getElementById('notices-hint').classList.toggle('hidden', !visible.length);
    const restore = document.getElementById('notices-restore');
    restore.classList.toggle('hidden', !dismissed.length);
    restore.textContent = `Mostrar descartados (${dismissed.length})`;
    document.getElementById('bell-dot')?.classList.toggle('hidden', !all.length);

    list.querySelectorAll('[data-notice]').forEach((item) => {
      const dismiss = () => {
        const index = [...list.children].indexOf(item);
        const hadFocus = item.contains(document.activeElement);
        writeDismissed([...dismissed, item.dataset.notice]);
        renderNotices();
        if (!hadFocus) return;
        const buttons = list.querySelectorAll('[data-dismiss]');
        (buttons[Math.min(index, buttons.length - 1)] || noticesDrawer.panel).focus();
      };
      noticeCleanups.push(C.swipeToDismiss(item, dismiss));
      item.querySelector('[data-dismiss]').addEventListener('click', dismiss);
    });
  };

  C.openNotifications = () => {
    if (!noticesDrawer) {
      noticesDrawer = C.createDrawer({
        id: 'notices',
        title: 'Notificaciones',
        width: 'max-w-md',
        body: `<div class="flex-1 overflow-y-auto overflow-x-hidden scroll-thin px-4 py-4">
            <p id="notices-hint" class="px-2 pb-3 text-[12px] text-ink-500">Desliza un aviso para descartarlo. La orden seguirá pendiente.</p>
            <ul id="notices-list" class="space-y-2"></ul>
          </div>`,
        footer: `<p id="notices-count" class="text-[13px] text-ink-600" aria-live="polite"></p>
          <button type="button" id="notices-restore" class="text-[13px] font-medium text-brand-600 hover:text-brand-700"></button>`,
      });
      document.getElementById('notices-restore').addEventListener('click', () => {
        writeDismissed([]);
        renderNotices();
        noticesDrawer.panel.focus();
      });
    }
    renderNotices();
    noticesDrawer.open();
  };

  // Skeleton building blocks.
  C.sk = (classes) => `<div class="skeleton ${classes}"></div>`;
  C.skCard = (lines = 3, classes = '') =>
    `<div class="card p-5 space-y-3 ${classes}">${C.sk('h-10 w-10 rounded-xl')}${Array.from({ length: lines }, (_, i) =>
      C.sk(`h-3 ${i === 0 ? 'w-1/2 h-5' : i % 2 ? 'w-4/5' : 'w-3/5'}`)
    ).join('')}</div>`;

  // Top navigation: every item has a real destination or is clearly unavailable.
  C.renderTopbar = (active) => {
    const host = document.getElementById('topbar');
    if (!host) return;
    const links = [
      { key: 'home', label: 'Inicio', href: 'dashboard.html', icon: 'solar:home-2-linear' },
      { key: 'projects', label: 'Proyectos', href: 'proyectos.html', icon: 'solar:buildings-2-linear' },
      { key: 'requests', label: 'Requerimientos', href: 'requerimientos.html', icon: 'solar:clipboard-list-linear' },
      { key: 'orders', label: 'Órdenes', href: 'ordenes.html', icon: 'solar:document-text-linear' },
      { key: 'finance', label: 'Finanzas', href: 'finanzas.html', icon: 'solar:wallet-money-linear' },
    ].filter((l) => l.key !== 'finance' || C.can('finanzas.ver'));
    const waiting = C.myPending();
    // Bottom tab bar (mobile): the five main sections; Administración stays in the header.
    const tabs = [
      ...links.filter((l) => !l.soon).map((l) => (l.key === 'requests' ? { ...l, short: 'Requerim.' } : l)),
    ];
    host.innerHTML = `
      <header class="sticky top-0 z-40">
        <div class="glass border-x-0 border-t-0 !border-b-ink-200/60">
          <div class="mx-auto max-w-[1400px] px-5 lg:px-8 h-16 flex items-center gap-3 md:gap-6">
            <a href="dashboard.html" class="flex items-center gap-2.5 shrink-0">
              <span class="grid place-items-center size-9 rounded-xl bg-ink-900 text-white font-semibold">C</span>
              <span class="leading-tight">
                <span class="block text-[15px] font-semibold tracking-tight">Condial</span>
                <span class="block text-[11px] text-ink-500 -mt-0.5">ERP de Obras</span>
              </span>
            </a>
            <nav class="hidden md:flex items-center gap-1 text-sm">
              ${links
                .map((l) =>
                  l.soon
                    ? `<span class="flex items-center gap-1.5 px-3 py-2 rounded-xl text-ink-400 cursor-not-allowed" title="Disponible en la siguiente fase">
                        <iconify-icon icon="${l.icon}" class="text-[17px]"></iconify-icon>${l.label}
                        <span class="text-[10px] font-medium px-1.5 py-px rounded-md bg-ink-100 text-ink-500">Próximamente</span>
                      </span>`
                    : `<a href="${l.href}" ${l.key === active ? 'aria-current="page"' : ''} class="relative flex items-center gap-1.5 px-3 py-2 rounded-xl transition ${
                        l.key === active ? 'text-ink-900 font-medium bg-ink-900/[.05]' : 'text-ink-500 hover:text-ink-900 hover:bg-ink-900/[.03]'
                      }">
                        <iconify-icon icon="${l.icon}" class="text-[17px]"></iconify-icon>${l.label}
                        ${l.key === active ? '<span class="absolute -bottom-[13px] left-3 right-3 h-0.5 rounded-full bg-brand-500"></span>' : ''}
                      </a>`
                )
                .join('')}
            </nav>
            <div class="ml-auto flex items-center gap-2">
              ${
                C.can('catalogo.gestionar')
                  ? `<a href="admin.html" class="grid place-items-center size-9 rounded-xl transition ${
                      active === 'admin' ? 'bg-ink-900 text-white' : 'text-ink-600 hover:bg-ink-900/[.04]'
                    }" aria-label="Administración" title="Administración: proveedores y productos" ${active === 'admin' ? 'aria-current="page"' : ''}>
                      <iconify-icon icon="solar:settings-linear" class="text-xl"></iconify-icon>
                    </a>`
                  : ''
              }
              <button type="button" class="relative grid place-items-center size-9 rounded-xl hover:bg-ink-900/[.04] text-ink-600" aria-label="Notificaciones" aria-haspopup="dialog" onclick="CONDIAL.openNotifications()">
                <iconify-icon icon="solar:bell-linear" class="text-xl"></iconify-icon>
                <span id="bell-dot" class="absolute top-2 right-2 size-2 rounded-full bg-brand-500 ring-2 ring-white ${waiting ? '' : 'hidden'}"></span>
              </button>
              <div class="flex items-center gap-2.5 pl-2 ml-1 border-l border-ink-200">
                <span class="relative flex items-center gap-2.5 rounded-xl focus-within:ring-2 focus-within:ring-brand-500" title="Solo para la demo: cambia de usuario para recorrer el flujo">
                <span class="grid place-items-center size-9 rounded-full bg-brand-100 text-brand-800 text-xs font-semibold">${C.initials(C.user.name)}</span>
                <span class="hidden lg:block leading-tight">
                  <span class="block text-sm font-medium">${C.escape(C.user.name)}</span>
                  <span class="block text-[11px] text-ink-500">${C.escape(C.user.role)} <span class="px-1 rounded bg-ink-100">demo</span></span>
                </span>
                <select class="absolute inset-0 w-full opacity-0 cursor-pointer" aria-label="Cambiar de usuario (demo)" onchange="CONDIAL.switchUser(this.value)">
                  ${C.users.map((u) => `<option value="${u.id}" ${u.id === C.user.id ? 'selected' : ''}>${C.escape(u.name)} · ${C.escape(u.role)}</option>`).join('')}
                </select>
                </span>
                <a href="index.html" class="grid place-items-center size-9 rounded-xl hover:bg-ink-900/[.04] text-ink-500" aria-label="Cerrar sesión" title="Cerrar sesión">
                  <iconify-icon icon="solar:logout-2-linear" class="text-lg"></iconify-icon>
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>
      <nav class="tabbar md:hidden" aria-label="Navegación principal">
        <div class="glass-strong border-x-0 border-b-0 !border-t-ink-200/60">
          <div class="mx-auto max-w-md grid ${tabs.length === 5 ? 'grid-cols-5' : 'grid-cols-4'} px-2 pt-1.5 pb-1">
            ${tabs
              .map(
                (l) => `<a href="${l.href}" ${l.key === active ? 'aria-current="page"' : ''} class="flex flex-col items-center gap-0.5 py-1 rounded-xl transition ${
                  l.key === active ? 'text-brand-600' : 'text-ink-500 active:bg-ink-900/[.04]'
                }">
                  <iconify-icon icon="${l.key === active ? l.icon.replace('-linear', '-bold') : l.icon}" class="text-[22px]"></iconify-icon>
                  <span class="text-[10.5px] ${l.key === active ? 'font-semibold' : 'font-medium'}">${l.short || l.label}</span>
                </a>`
              )
              .join('')}
          </div>
        </div>
      </nav>`;
    document.body.classList.add('has-tabbar');
  };

  // Breadcrumb + project sub-navigation (views only; actions live as buttons).
  C.renderProjectNav = (project, active) => {
    const host = document.getElementById('project-nav');
    if (!host) return;
    const tabs = [
      { key: 'sheet', label: 'Ficha técnica', href: `proyecto.html?id=${project.id}` },
      { key: 'pi', label: 'Presupuesto Interno (PI)', href: `pi.html?id=${project.id}` },
    ];
    host.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-4">
        <nav class="flex items-center gap-1.5 text-sm text-ink-500" aria-label="Ruta">
          <a href="proyectos.html" class="hover:text-ink-900">Proyectos</a>
          <iconify-icon icon="solar:alt-arrow-right-linear" class="text-ink-300"></iconify-icon>
          <span class="text-ink-900 font-medium">${C.escape(project.alias)}</span>
        </nav>
        <div class="flex items-center gap-3">
          <div class="segmented">
            ${tabs
              .map(
                (t) =>
                  `<a href="${t.href}" aria-current="${t.key === active ? 'page' : 'false'}" class="px-3.5 py-1.5 rounded-[.6rem] text-[13px] font-medium transition ${
                    t.key === active ? 'bg-white text-ink-900 shadow-sm' : 'text-ink-600 hover:text-ink-900'
                  }">${t.label}</a>`
              )
              .join('')}
          </div>
          <a href="requerimiento.html?id=${project.id}" class="h-9 px-3.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-[13px] font-medium flex items-center gap-1.5 transition">
            <iconify-icon icon="solar:add-circle-linear" class="text-base"></iconify-icon> Requerimiento para esta obra
          </a>
        </div>
      </div>`;
  };

  // Accessible combobox: type to filter, arrows to move, Enter to pick, Esc to close.
  // items: [{ value, label, sub, meta, disabled }]
  C.combobox = (root, { items, placeholder, onSelect, emptyText = 'Sin resultados' }) => {
    const listId = 'combo-' + Math.random().toString(36).slice(2, 8);
    root.classList.add('relative');
    root.innerHTML = `
      <div class="relative">
        <iconify-icon icon="solar:magnifer-linear" class="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400"></iconify-icon>
        <input class="field !pl-10 !pr-9" role="combobox" aria-expanded="false" aria-controls="${listId}" aria-autocomplete="list" autocomplete="off" placeholder="${C.escape(placeholder)}" />
        <iconify-icon icon="solar:alt-arrow-down-linear" class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 pointer-events-none"></iconify-icon>
      </div>
      <div id="${listId}" role="listbox" class="combo-list scroll-thin hidden"></div>`;
    const input = root.querySelector('input');
    const list = root.querySelector('[role=listbox]');
    let filtered = items;
    let activeIndex = 0;
    let selected = null;

    const highlight = (text, term) => {
      const safe = C.escape(text);
      if (!term) return safe;
      const i = text.toLowerCase().indexOf(term);
      if (i < 0) return safe;
      return C.escape(text.slice(0, i)) + '<mark>' + C.escape(text.slice(i, i + term.length)) + '</mark>' + C.escape(text.slice(i + term.length));
    };

    const renderList = () => {
      const term = input.value.trim().toLowerCase();
      filtered = items.filter((it) => (it.value + ' ' + it.label).toLowerCase().includes(term));
      activeIndex = Math.min(activeIndex, Math.max(filtered.length - 1, 0));
      list.innerHTML = filtered.length
        ? filtered
            .map(
              (it, i) => `
          <div class="combo-option" role="option" data-i="${i}" aria-selected="${i === activeIndex}">
            <span class="font-mono text-[12px] text-ink-500 shrink-0">${highlight(it.value, term)}</span>
            <span class="min-w-0 flex-1"><span class="block truncate">${highlight(it.label, term)}</span>${it.sub ? `<span class="block text-[11px] text-ink-500 truncate">${C.escape(it.sub)}</span>` : ''}</span>
            ${it.meta ? `<span class="text-[11px] shrink-0 ${it.metaClass || 'text-ink-500'}">${C.escape(it.meta)}</span>` : ''}
          </div>`
            )
            .join('')
        : `<p class="px-3 py-4 text-center text-[13px] text-ink-500">${emptyText}</p>`;
    };

    const open = () => {
      renderList();
      list.classList.remove('hidden');
      input.setAttribute('aria-expanded', 'true');
    };
    const close = () => {
      list.classList.add('hidden');
      input.setAttribute('aria-expanded', 'false');
      if (selected) input.value = `${selected.value} · ${selected.label}`;
    };
    const pick = (it) => {
      selected = it;
      close();
      onSelect?.(it);
    };

    input.addEventListener('focus', () => {
      input.select();
      open();
    });
    input.addEventListener('input', () => {
      activeIndex = 0;
      open();
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeIndex = Math.min(activeIndex + 1, filtered.length - 1);
        open();
        list.querySelector(`[data-i="${activeIndex}"]`)?.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeIndex = Math.max(activeIndex - 1, 0);
        open();
        list.querySelector(`[data-i="${activeIndex}"]`)?.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        if (!list.classList.contains('hidden') && filtered[activeIndex]) {
          e.preventDefault();
          pick(filtered[activeIndex]);
        }
      } else if (e.key === 'Escape') {
        close();
      }
    });
    list.addEventListener('mousedown', (e) => {
      const opt = e.target.closest('[data-i]');
      if (!opt) return;
      e.preventDefault();
      pick(filtered[Number(opt.dataset.i)]);
    });
    input.addEventListener('blur', () => setTimeout(close, 100));

    return {
      input,
      get value() {
        return selected?.value ?? null;
      },
      set(value) {
        selected = items.find((it) => it.value === value) || null;
        input.value = selected ? `${selected.value} · ${selected.label}` : '';
      },
      setItems(next) {
        items = next;
        selected = null;
        input.value = '';
      },
    };
  };
})();
