// Mock data for the template. Shapes follow the legacy MariaDB tables
// (proyectos, list_pi, requerimientos, requerimientos_detalles) so the
// later backend can map 1:1. Values for the first projects come from the
// legacy dump; anything marked `demo` is illustrative only.

window.CONDIAL = window.CONDIAL || {};

CONDIAL.kpis = {
  activeProjects: 6,
  pendingRequests: 14,
  ordersAwaitingPartner: 6,
  monthlyPayments: 482350.4,
  budgetExecution: 62,
  ordersOnTime: 87,
  requestsServed: 74,
  paymentsWithReceipt: 93,
  pipeline: [
    { stage: 'Logística', count: 9, icon: 'solar:box-linear' },
    { stage: 'Jefe de Obra', count: 5, icon: 'solar:shield-user-linear' },
    { stage: 'Socio', count: 6, icon: 'solar:user-check-rounded-linear' },
    { stage: 'Finanzas', count: 4, icon: 'solar:wallet-money-linear' },
  ],
  activity: [
    { who: 'Logística', what: 'autorizó la OC-0187', project: 'Huánuco RR.SS', when: 'Hace 12 min', tone: 'ok' },
    { who: 'Socio', what: 'rechazó la OS-0042', project: 'Represa Cascapampa', when: 'Hace 1 h', tone: 'bad' },
    { who: 'Finanzas', what: 'registró el pago de la OC-0179', project: 'Obra Rázuri', when: 'Hace 3 h', tone: 'ok' },
    { who: 'J. Aiquipa', what: 'creó el REQ-0311', project: 'Obra Rázuri', when: 'Ayer', tone: 'neutral' },
  ],
};

CONDIAL.projects = [
  {
    id: 2,
    code: 'OIR-001',
    alias: 'Obra Rázuri',
    name: 'Mejoramiento de la infraestructura del Estadio Municipal del Puerto Malabrigo del distrito de Rázuri – provincia de Ascope – departamento de La Libertad – Código N.º 2548438',
    sector: 'estado',
    process: 'Régimen especial de contratación – Obras por Impuestos',
    law: 'Ley N.º 29230',
    entity: 'Municipalidad Distrital de Rázuri',
    location: 'Puerto Malabrigo, Ascope – La Libertad',
    contractNo: 'Adenda N.º 001',
    contractDate: '2023-07-24',
    startDate: '2023-08-28',
    term: '240 días calendario',
    awardedAmount: 6061804.34,
    directCost: 4210756.0,
    technicalFile: 180000.0,
    performanceBond: 29961.0,
    directAdvance: 0,
    materialsAdvance: 0,
    contractor: 'Condial E.I.R.L.',
    contractorRuc: '20491305542',
    legalRep: 'Fanny Aldazabal Maldonado',
    consortium: null,
    worksManager: 'Annie Galindo Anaya',
    portfolioManager: 'Annie Galindo Anaya',
    resident: 'Juan Orlando Aiquipa Nieto',
    bank: 'BBVA',
    cci: '011-211-••••••••••••-04',
    iso: '—',
    status: 'En ejecución',
    progress: 68,
    executed: 2863120.5,
  },
  {
    id: 3,
    code: 'OHUA-001',
    alias: 'Huánuco RR.SS',
    name: 'Ampliación y mejoramiento de la gestión integral de residuos sólidos municipales en la ciudad de Huánuco y adecuada disposición final en las ciudades de Amarilis, Pillco Marca y Santa María del Valle – CUI N.º 2189704',
    sector: 'estado',
    process: 'Licitación Pública Internacional',
    law: 'Ley de Contrataciones del Estado',
    entity: 'UE 003 Gestión Integral de la Calidad Ambiental – MINAM',
    location: 'Huánuco – Huánuco',
    contractNo: 'Contrato N.º 136-2023-MINAM-VMGA-GICA',
    contractDate: '2023-09-14',
    startDate: '2023-09-23',
    term: '240 días calendario',
    awardedAmount: 5078505.25,
    directCost: 3529561.15,
    technicalFile: 0,
    performanceBond: 0,
    directAdvance: 2031402.0,
    materialsAdvance: 0,
    contractor: 'Consorcio Ambiental',
    contractorRuc: '—',
    legalRep: 'Luis Felipe Zanelli Martínez',
    consortium: {
      name: 'Consorcio Ambiental',
      partners: [
        { name: 'Condial E.I.R.L.', ruc: '20491305542', share: 75 },
        { name: 'SIGSA S.A.C.', ruc: '20513261056', share: 25 },
      ],
    },
    worksManager: 'Juan Velásquez Palma',
    portfolioManager: 'Annie Galindo Anaya',
    resident: '—',
    bank: 'BanBif',
    cci: '038-711-••••••••••••-81',
    iso: 'ISO 9001 · 14001 · 45001',
    status: 'En ejecución',
    progress: 54,
    executed: 1922180.0,
  },
  {
    id: 5,
    code: 'ORC-001',
    alias: 'Represa Cascapampa',
    name: 'Represa Cascapampa – Proyecto Especial de Irrigación e Hidroenergético',
    sector: 'estado',
    process: 'Adjudicación Simplificada N.º 001-2022-GRP-PEIHAP',
    law: 'Ley de Contrataciones del Estado',
    entity: 'Proyecto Especial de Irrigación e Hidroenergético – GRP',
    location: 'Piura',
    contractNo: '—',
    contractDate: '2022-11-10',
    startDate: '2022-12-01',
    term: '360 días calendario',
    awardedAmount: 24501700.11,
    directCost: 17028681.58,
    technicalFile: 0,
    performanceBond: 0,
    directAdvance: 0,
    materialsAdvance: 0,
    contractor: 'Condial E.I.R.L.',
    contractorRuc: '20491305542',
    legalRep: 'Fanny Aldazabal Maldonado',
    consortium: null,
    worksManager: 'Annie Galindo Anaya',
    portfolioManager: 'Annie Galindo Anaya',
    resident: '—',
    bank: '—',
    cci: '—',
    iso: '—',
    status: 'En ejecución',
    progress: 41,
    executed: 8120400.0,
  },
  {
    id: 6,
    code: 'OPJ-001',
    alias: 'Poder Judicial',
    name: 'Obra Poder Judicial – Contratación Directa N.º 10-2023-GG-PJ',
    sector: 'estado',
    process: 'Contratación Directa N.º 10-2023-GG-PJ',
    law: 'Ley de Contrataciones del Estado',
    entity: 'Poder Judicial del Perú',
    location: 'Lima',
    contractNo: '—',
    contractDate: '2023-06-15',
    startDate: '2023-07-01',
    term: '300 días calendario',
    awardedAmount: 33958538.72,
    directCost: 23601184.41,
    technicalFile: 0,
    performanceBond: 0,
    directAdvance: 0,
    materialsAdvance: 0,
    contractor: 'Condial E.I.R.L.',
    contractorRuc: '20491305542',
    legalRep: 'Fanny Aldazabal Maldonado',
    consortium: null,
    worksManager: 'Annie Galindo Anaya',
    portfolioManager: 'Annie Galindo Anaya',
    resident: '—',
    bank: '—',
    cci: '—',
    iso: '—',
    status: 'En ejecución',
    progress: 77,
    executed: 21884900.0,
  },
  {
    id: 12,
    code: 'OCT-001',
    alias: 'Tronera – Tramo II',
    name: 'Canal Tronera – Tramo II – Licitación Pública N.º 001-2023-GRP-PEIHAP',
    sector: 'estado',
    process: 'Licitación Pública N.º 001-2023-GRP-PEIHAP',
    law: 'Ley de Contrataciones del Estado',
    entity: 'Proyecto Especial de Irrigación e Hidroenergético – GRP',
    location: 'Piura',
    contractNo: '—',
    contractDate: '2023-10-02',
    startDate: '2023-10-20',
    term: '—',
    awardedAmount: null,
    directCost: null,
    technicalFile: 0,
    performanceBond: 0,
    directAdvance: 0,
    materialsAdvance: 0,
    contractor: 'Condial E.I.R.L.',
    contractorRuc: '20491305542',
    legalRep: 'Fanny Aldazabal Maldonado',
    consortium: null,
    worksManager: 'Annie Galindo Anaya',
    portfolioManager: 'Annie Galindo Anaya',
    resident: '—',
    bank: '—',
    cci: '—',
    iso: '—',
    status: 'Por iniciar',
    progress: 0,
    executed: 0,
  },
  {
    id: 16,
    code: 'OPJ-004',
    alias: 'Subcontrato Poder Judicial',
    name: 'Subcontrato de obra – Sede Poder Judicial',
    sector: 'particular',
    process: 'Contrato privado',
    law: 'Código Civil',
    entity: 'Constructora e Inversiones J&M Nazareth E.I.R.L.',
    location: 'Lima',
    contractNo: '—',
    contractDate: '2024-02-05',
    startDate: '2024-02-19',
    term: '180 días calendario',
    awardedAmount: 2480000.0,
    directCost: 1810400.0,
    technicalFile: 0,
    performanceBond: 0,
    directAdvance: 0,
    materialsAdvance: 0,
    contractor: 'Condial E.I.R.L.',
    contractorRuc: '20491305542',
    legalRep: 'Fanny Aldazabal Maldonado',
    consortium: null,
    worksManager: 'Annie Galindo Anaya',
    portfolioManager: 'Annie Galindo Anaya',
    resident: '—',
    bank: '—',
    cci: '—',
    iso: '—',
    status: 'En ejecución',
    progress: 35,
    executed: 640200.0,
    demo: true,
  },
  {
    id: 90,
    code: 'DEMO-01',
    alias: 'Residencial Los Incas',
    name: 'Edificio multifamiliar Residencial Los Incas – 8 pisos y 2 sótanos',
    sector: 'particular',
    process: 'Contrato privado a suma alzada',
    law: 'Código Civil',
    entity: 'Inmobiliaria privada (demo)',
    location: 'Santiago de Surco – Lima',
    contractNo: 'CT-2025-014',
    contractDate: '2025-03-03',
    startDate: '2025-03-17',
    term: '420 días calendario',
    awardedAmount: 7350000.0,
    directCost: 5512500.0,
    technicalFile: 0,
    performanceBond: 0,
    directAdvance: 735000.0,
    materialsAdvance: 0,
    contractor: 'Condial E.I.R.L.',
    contractorRuc: '20491305542',
    legalRep: 'Fanny Aldazabal Maldonado',
    consortium: null,
    worksManager: 'Annie Galindo Anaya',
    portfolioManager: 'Annie Galindo Anaya',
    resident: '—',
    bank: '—',
    cci: '—',
    iso: '—',
    status: 'En ejecución',
    progress: 22,
    executed: 1203800.0,
    demo: true,
  },
];

// PI structure (list_pi). Leaves carry budget (valor_total) and balance
// (stock); parent totals are computed. The legacy rule keeps "Utilidades"
// as the last item.
CONDIAL.piTemplate = [
  { code: 'A', name: 'Ejecución' },
  { code: 'A.01', name: 'Presupuesto de obras civiles' },
  { code: 'A.01.01', name: 'Obras provisionales' },
  { code: 'A.01.01.01', name: 'Construcciones provisionales' },
  { code: 'A.01.01.01.01', name: 'Almacén, comedor y caseta de guardianía', unit: 'glb', budget: 1000, balance: 250 },
  { code: 'A.01.01.01.02', name: 'Cerco provisional de obra', unit: 'm', budget: 22022, balance: 17617.6 },
  { code: 'A.01.01.01.03', name: 'Cartel de identificación de obra 3.60 x 2.40 m', unit: 'und', budget: 800, balance: 400 },
  { code: 'A.01.01.02', name: 'Servicios básicos' },
  { code: 'A.01.01.02.01', name: 'Alquiler de servicios higiénicos portátiles', unit: 'mes', budget: 4800, balance: 3600 },
  { code: 'A.01.01.02.02', name: 'Instalación provisional de agua', unit: 'glb', budget: 1500, balance: 1125 },
  { code: 'A.01.01.02.03', name: 'Energía eléctrica para la construcción', unit: 'glb', budget: 1260, balance: 945 },
  { code: 'A.01.02', name: 'Estructuras' },
  { code: 'A.01.02.01', name: 'Concreto f\u2019c 210 kg/cm\u00b2', unit: 'm³', budget: 812400, balance: 301250 },
  { code: 'A.01.02.02', name: 'Acero de refuerzo fy 4200', unit: 'kg', budget: 645300, balance: 188420 },
  { code: 'A.01.02.03', name: 'Encofrado y desencofrado', unit: 'm²', budget: 298700, balance: 120900 },
  { code: 'A.01.03', name: 'Arquitectura' },
  { code: 'A.01.03.01', name: 'Muros y tabiques de albañilería', unit: 'm²', budget: 402150, balance: 260300 },
  { code: 'A.01.03.02', name: 'Revoques y enlucidos', unit: 'm²', budget: 286900, balance: 214800 },
  { code: 'A.01.03.03', name: 'Pisos y pavimentos', unit: 'm²', budget: 515600, balance: 488100 },
  { code: 'A.01.04', name: 'Instalaciones eléctricas y sanitarias' },
  { code: 'A.01.04.01', name: 'Instalaciones eléctricas', unit: 'glb', budget: 361200, balance: 250100 },
  { code: 'A.01.04.02', name: 'Instalaciones sanitarias', unit: 'glb', budget: 296000, balance: 201640 },
  { code: 'A.02', name: 'Gastos generales' },
  { code: 'A.02.01', name: 'Personal técnico y administrativo', unit: 'mes', budget: 420000, balance: 168000 },
  { code: 'A.02.02', name: 'Seguros, fianzas y cartas fianza', unit: 'glb', budget: 96500, balance: 41200 },
  { code: 'A.02.03', name: 'Equipos de seguridad (SSOMA)', unit: 'glb', budget: 88400, balance: 39950 },
  { code: 'U', name: 'Utilidades' },
  { code: 'U.01', name: 'Utilidad del contratista', unit: 'glb', budget: 460000, balance: 460000 },
];

CONDIAL.requestTypes = ['Bienes', 'Servicios'];
CONDIAL.requestClasses = ['Materiales', 'Equipos y herramientas', 'Subcontrato', 'Alquiler', 'Servicios generales', 'EPP / SSOMA'];
CONDIAL.units = ['und', 'glb', 'm', 'm²', 'm³', 'kg', 'bls', 'mes', 'día', 'hh'];

// Requirements list (requerimientos). `stage` is where the flow currently is.
CONDIAL.stages = ['Registrado', 'Logística', 'Jefe de Obra', 'Socio', 'Finanzas', 'Pagado', 'Rechazado'];
CONDIAL.requests = [
  { code: 'REQ-0311', projectId: 2, date: '2026-12-17', type: 'Bienes', summary: 'Cemento, arena y piedra para losa del graderío', requester: 'J. Aiquipa', stage: 'Logística',
    reason: 'Vaciado de losa del graderío oriente, frente 2.', needBy: '2026-12-23', receiver: 'J. Aiquipa',
    lines: [
      { id: 1, product: 'Cemento tipo MS', qty: 180, unit: 'bls', code: 'A.01.02.01', supplierId: 102, estPrice: 31.5 },
      { id: 2, product: 'Arena gruesa', qty: 24, unit: 'm³', code: 'A.01.02.01', supplierId: 104, estPrice: 62 },
      { id: 3, product: 'Piedra chancada 1/2"', qty: 20, unit: 'm³', code: 'A.01.02.01', supplierId: 104, estPrice: 78 },
    ] },
  { code: 'REQ-0304', projectId: 2, date: '2026-12-08', type: 'Bienes', summary: 'EPP y alambre para cuadrilla de fierreros', requester: 'J. Aiquipa', stage: 'Logística',
    reason: 'Ingreso de cuadrilla de 12 fierreros la próxima semana.', needBy: '2026-12-15', receiver: 'Almacén de obra',
    lines: [
      { id: 1, product: 'Guantes de cuero', qty: 24, unit: 'und', code: 'A.02.03', supplierId: 106, estPrice: 9.5 },
      { id: 2, product: 'Casco de seguridad', qty: 12, unit: 'und', code: 'A.02.03', supplierId: 106, estPrice: 24 },
      { id: 3, product: 'Alambre negro N.º 16', qty: 150, unit: 'kg', code: 'A.01.02.02', supplierId: 103, estPrice: 6.8 },
    ] },
  { code: 'REQ-0310', projectId: 3, date: '2026-12-16', type: 'Servicios', summary: 'Alquiler de excavadora 320 por 15 días', requester: 'J. Velásquez', stage: 'Socio',
    reason: 'Excavación de la celda 2 del relleno sanitario.', needBy: '2026-12-20', receiver: 'J. Velásquez',
    lines: [{ id: 1, product: 'Alquiler de excavadora 320 con operador', qty: 15, unit: 'día', code: 'A.01.02.03', supplierId: null, estPrice: 2550 }] },
  { code: 'REQ-0309', projectId: 5, date: '2026-12-15', type: 'Bienes', summary: 'Acero corrugado fy 4200 de 1/2"', requester: 'A. Galindo', stage: 'Jefe de Obra',
    reason: 'Armado de muros de la represa, tramo 3.', needBy: '2026-12-22', receiver: 'Almacén de obra',
    lines: [
      { id: 1, product: 'Acero corrugado fy 4200 1/2"', qty: 1300, unit: 'und', code: 'A.01.02.02', supplierId: 103, estPrice: 46.9 },
      { id: 2, product: 'Alambre negro N.º 16', qty: 400, unit: 'kg', code: 'A.01.02.02', supplierId: 103, estPrice: 6.8 },
    ] },
  { code: 'REQ-0308', projectId: 2, date: '2026-12-13', type: 'Bienes', summary: 'EPP para cuadrilla de 20 personas', requester: 'J. Aiquipa', stage: 'Finanzas',
    reason: 'Reposición de EPP del mes.', needBy: '2026-12-16', receiver: 'Almacén de obra',
    lines: [
      { id: 1, product: 'Casco de seguridad', qty: 20, unit: 'und', code: 'A.02.03', supplierId: 106, estPrice: 24 },
      { id: 2, product: 'Guantes de cuero', qty: 40, unit: 'und', code: 'A.02.03', supplierId: 106, estPrice: 9.5 },
    ] },
  { code: 'REQ-0307', projectId: 6, date: '2026-12-12', type: 'Servicios', summary: 'Topografía y replanteo del bloque B', requester: 'A. Galindo', stage: 'Pagado',
    reason: 'Replanteo previo al vaciado de zapatas.', needBy: '2026-12-14', receiver: 'Residente',
    lines: [{ id: 1, product: 'Servicio de topografía y replanteo', qty: 1, unit: 'glb', code: 'A.01.01.01.01', supplierId: null, estPrice: 9800 }] },
  { code: 'REQ-0306', projectId: 5, date: '2026-12-10', type: 'Servicios', summary: 'Transporte de material de préstamo', requester: 'A. Galindo', stage: 'Rechazado',
    reason: 'Traslado de material de cantera a la represa.', needBy: '2026-12-12', receiver: 'Residente',
    lines: [{ id: 1, product: 'Transporte de material de préstamo', qty: 400, unit: 'm³', code: 'A.01.02.01', supplierId: null, estPrice: 53.5 }] },
  { code: 'REQ-0305', projectId: 90, date: '2026-12-09', type: 'Bienes', summary: 'Ladrillo King Kong 18 huecos', requester: 'A. Galindo', stage: 'Pagado',
    reason: 'Tabiquería pisos 3 y 4.', needBy: '2026-12-11', receiver: 'Almacén de obra',
    lines: [{ id: 1, product: 'Ladrillo King Kong 18 huecos', qty: 12000, unit: 'und', code: 'A.01.03.01', supplierId: 101, estPrice: 1.3 }] },
  { code: 'REQ-0303', projectId: 2, date: '2026-12-07', type: 'Servicios', summary: 'Baños químicos portátiles por un mes', requester: 'J. Aiquipa', stage: 'Finanzas',
    reason: 'Servicios higiénicos para el personal del frente 2.', needBy: '2026-12-09', receiver: 'J. Aiquipa',
    lines: [{ id: 1, product: 'Alquiler de baño químico portátil', qty: 4, unit: 'mes', code: 'A.02.03', supplierId: 108, estPrice: 450 }] },
  { code: 'REQ-0302', projectId: 5, date: '2026-12-05', type: 'Bienes', summary: 'Cable y tableros para instalación provisional', requester: 'A. Galindo', stage: 'Finanzas',
    reason: 'Energía provisional para la planta de concreto.', needBy: '2026-12-09', receiver: 'Almacén Cascapampa',
    lines: [
      { id: 1, product: 'Cable NYY 3x10 mm²', qty: 300, unit: 'm', code: 'A.01.02.03', supplierId: 105, estPrice: 18.4 },
      { id: 2, product: 'Tablero eléctrico de obra 12 polos', qty: 2, unit: 'und', code: 'A.01.02.03', supplierId: 105, estPrice: 1250 },
    ] },
  { code: 'REQ-0301', projectId: 3, date: '2026-12-04', type: 'Servicios', summary: 'Póliza SCTR del personal de obra', requester: 'J. Velásquez', stage: 'Finanzas',
    reason: 'Renovación mensual del SCTR (salud y pensión).', needBy: '2026-12-06', receiver: 'Administración de obra',
    lines: [{ id: 1, product: 'Póliza SCTR salud y pensión – diciembre', qty: 1, unit: 'glb', code: 'A.02.03', supplierId: 107, estPrice: 3420 }] },
  { code: 'REQ-0300', projectId: 2, date: '2026-12-03', type: 'Bienes', summary: 'Ladrillo King Kong para tabiquería', requester: 'J. Aiquipa', stage: 'Socio',
    reason: 'Tabiquería de camerinos y servicios higiénicos.', needBy: '2026-12-28', receiver: 'Almacén de obra',
    lines: [{ id: 1, product: 'Ladrillo King Kong 18 huecos', qty: 6000, unit: 'und', code: 'A.01.03.01', supplierId: 101, estPrice: 1.3 }] },
  { code: 'REQ-0299', projectId: 5, date: '2026-12-02', type: 'Bienes', summary: 'Cable y tablero para la planta de concreto', requester: 'A. Galindo', stage: 'Socio',
    reason: 'Ampliación de la energía provisional.', needBy: '2026-12-27', receiver: 'Almacén Cascapampa',
    lines: [
      { id: 1, product: 'Cable NYY 3x10 mm²', qty: 150, unit: 'm', code: 'A.01.02.03', supplierId: 105, estPrice: 18.4 },
      { id: 2, product: 'Tablero eléctrico de obra 12 polos', qty: 1, unit: 'und', code: 'A.01.02.03', supplierId: 105, estPrice: 1250 },
    ] },
];

// Historical imputations (requerimientos_detalles: producto_servicio + id_codigo_pi),
// aggregated per project. Product names come from the most frequent legacy lines.
// Used to suggest a PI code; a product can map to several codes (e.g. ALAMBRE).
CONDIAL.piHistory = [
  { product: 'Cemento tipo MS', code: 'A.01.02.01', projectId: 2, count: 42, last: '2026-12-02' },
  { product: 'Cemento tipo I', code: 'A.01.02.01', projectId: 2, count: 18, last: '2026-11-20' },
  { product: 'Arena gruesa', code: 'A.01.02.01', projectId: 2, count: 31, last: '2026-12-05' },
  { product: 'Piedra chancada 1/2"', code: 'A.01.02.01', projectId: 2, count: 27, last: '2026-12-05' },
  { product: 'Acero corrugado fy 4200 1/2"', code: 'A.01.02.02', projectId: 2, count: 24, last: '2026-11-28' },
  { product: 'Alambre negro N.º 16', code: 'A.01.02.02', projectId: 2, count: 19, last: '2026-11-28' },
  { product: 'Alambre negro N.º 16', code: 'A.01.02.03', projectId: 2, count: 7, last: '2026-10-14' },
  { product: 'Clavos para madera 3"', code: 'A.01.02.03', projectId: 2, count: 11, last: '2026-11-02' },
  { product: 'Triplay fenólico 18 mm', code: 'A.01.02.03', projectId: 2, count: 9, last: '2026-10-30' },
  { product: 'Ladrillo King Kong 18 huecos', code: 'A.01.03.01', projectId: 2, count: 14, last: '2026-12-01' },
  { product: 'Yeso en bolsa', code: 'A.01.03.02', projectId: 2, count: 6, last: '2026-11-11' },
  { product: 'Cerámico 60x60', code: 'A.01.03.03', projectId: 2, count: 5, last: '2026-12-10' },
  { product: 'Malla raschel 80%', code: 'A.01.01.01.02', projectId: 2, count: 4, last: '2026-09-03' },
  { product: 'Calamina galvanizada', code: 'A.01.01.01.01', projectId: 2, count: 3, last: '2026-08-29' },
  { product: 'Alquiler de baño portátil', code: 'A.01.01.02.01', projectId: 2, count: 8, last: '2026-12-01' },
  { product: 'Cable THW 14 AWG', code: 'A.01.04.01', projectId: 2, count: 6, last: '2026-11-25' },
  { product: 'Tubería PVC 4"', code: 'A.01.04.02', projectId: 2, count: 7, last: '2026-11-25' },
  { product: 'Pago por servicio de SCTR', code: 'A.02.02', projectId: 2, count: 36, last: '2026-12-01' },
  { product: 'Casco de seguridad', code: 'A.02.03', projectId: 2, count: 9, last: '2026-11-15' },
  { product: 'Guantes de cuero', code: 'A.02.03', projectId: 2, count: 12, last: '2026-12-08' },
  { product: 'Cemento tipo MS', code: 'A.01.02.01', projectId: 3, count: 25, last: '2026-12-09' },
  { product: 'Acero corrugado fy 4200 1/2"', code: 'A.01.02.02', projectId: 3, count: 17, last: '2026-12-03' },
  { product: 'Pago por servicio de SCTR', code: 'A.02.02', projectId: 3, count: 21, last: '2026-12-01' },
  { product: 'Arena gruesa', code: 'A.01.02.01', projectId: 5, count: 40, last: '2026-12-12' },
  { product: 'Pago por servicio de SCTR', code: 'A.02.02', projectId: 5, count: 33, last: '2026-12-01' },
];

// Suppliers (proveedores). Demo names and documents (RUCs pass the SUNAT
// check digit). `active` mirrors condicion = 1; suppliers are deactivated, never deleted.
CONDIAL.suppliers = [
  { id: 101, docType: 'RUC', docNumber: '20600000072', name: 'Ferretería Industrial Malabrigo S.A.C.', address: 'Av. La Marina 245, Puerto Malabrigo, Ascope', phone: '044 482 110', email: 'ventas@ferremalabrigo.pe', agent: 'No', active: true,
    accounts: [{ bank: 'Banco de Crédito del Perú', currency: 'Soles', number: '570-2214455-0-31', cci: '00257000221445503105' }] },
  { id: 102, docType: 'RUC', docNumber: '20600000145', name: 'Distribuidora de Cementos del Norte S.A.C.', address: 'Panamericana Norte km 560, Trujillo', phone: '044 231 908', email: 'pedidos@cementosnorte.pe', agent: 'Sí', active: true,
    accounts: [{ bank: 'BBVA', currency: 'Soles', number: '0011-0250-0100045678', cci: '01125000010004567811' }] },
  { id: 103, docType: 'RUC', docNumber: '20600000218', name: 'Aceros y Perfiles Trujillo E.I.R.L.', address: 'Jr. Bolognesi 812, Trujillo', phone: '044 209 334', email: 'cotizaciones@acerostrujillo.pe', agent: 'No', active: true,
    accounts: [{ bank: 'Banco de Crédito del Perú', currency: 'Soles', number: '570-1199887-0-12', cci: '00257000119988701214' }] },
  { id: 104, docType: 'RUC', docNumber: '20600000285', name: 'Agregados La Libertad S.R.L.', address: 'Carretera a Chicama km 4, Ascope', phone: '948 110 220', email: 'agregados.lalibertad@gmail.com', agent: 'No', active: true,
    accounts: [{ bank: 'Interbank', currency: 'Soles', number: '600-3001234567', cci: '00360000300123456722' }] },
  { id: 105, docType: 'RUC', docNumber: '20600000358', name: 'Comercial Eléctrica Ascope S.A.C.', address: 'Calle Real 140, Ascope', phone: '044 430 551', email: 'ventas@electricaascope.pe', agent: 'No', active: true,
    accounts: [{ bank: 'BBVA', currency: 'Soles', number: '0011-0250-0100099911', cci: '01125000010009991115' }] },
  { id: 106, docType: 'RUC', docNumber: '20600000421', name: 'Seguridad Total EPP S.A.C.', address: 'Av. América Sur 1520, Trujillo', phone: '044 285 700', email: 'contacto@seguridadtotal.pe', agent: 'Buen Contribuyente', active: true,
    accounts: [{ bank: 'Banco de Crédito del Perú', currency: 'Soles', number: '570-3344556-0-77', cci: '00257000334455607716' }] },
  { id: 107, docType: 'RUC', docNumber: '20600000498', name: 'Aseguradora Andina S.A.', address: 'Av. Javier Prado Este 492, San Isidro, Lima', phone: '01 411 1111', email: 'empresas@aseguradoraandina.pe', agent: 'Sí', active: true,
    accounts: [{ bank: 'Banco de Crédito del Perú', currency: 'Soles', number: '193-1000200-0-45', cci: '00219300100020004518' }] },
  { id: 108, docType: 'RUC', docNumber: '20600000561', name: 'Servicios Sanitarios Portátiles S.A.C.', address: 'Mz. B Lt. 7, Parque Industrial, Trujillo', phone: '949 330 118', email: 'alquiler@sanitariosportatiles.pe', agent: 'No', active: true,
    accounts: [{ bank: 'Interbank', currency: 'Soles', number: '200-3004455661', cci: '00320000300445566139' }] },
  { id: 109, docType: 'RUC', docNumber: '20600000633', name: 'Maderera El Puerto E.I.R.L.', address: 'Av. Grau 77, Puerto Malabrigo', phone: '044 482 905', email: 'madereraelpuerto@hotmail.com', agent: 'No', active: true,
    accounts: [{ bank: 'Caja Trujillo', currency: 'Soles', number: '0011-2233445', cci: '' }] },
  { id: 110, docType: 'DNI', docNumber: '40000001', name: 'Juan Pérez Rojas', address: 'Calle Libertad 15, Rázuri', phone: '951 220 431', email: '', agent: 'No', active: true,
    accounts: [{ bank: 'Banco de la Nación', currency: 'Soles', number: '04-123-456789', cci: '' }] },
  { id: 111, docType: 'RUC', docNumber: '20600000706', name: 'Materiales Chicama S.A.C.', address: 'Av. Industrial 300, Chicama', phone: '044 571 200', email: 'ventas@materialeschicama.pe', agent: 'No', active: false,
    accounts: [{ bank: 'BBVA', currency: 'Soles', number: '0011-0250-0100012345', cci: '01125000010001234510' }] },
];

// Purchase history per product and supplier (requerimientos_detalles.id_proveedor
// + oc_detalles.precio_unitario), aggregated per project.
CONDIAL.supplierHistory = [
  { product: 'Cemento tipo MS', supplierId: 102, projectId: 2, count: 29, lastPrice: 31.5, unit: 'bls', last: '2026-12-02' },
  { product: 'Cemento tipo MS', supplierId: 101, projectId: 2, count: 9, lastPrice: 32.8, unit: 'bls', last: '2026-10-21' },
  { product: 'Cemento tipo MS', supplierId: 111, projectId: 2, count: 4, lastPrice: 29.9, unit: 'bls', last: '2026-05-10' },
  { product: 'Cemento tipo I', supplierId: 102, projectId: 2, count: 18, lastPrice: 29.4, unit: 'bls', last: '2026-11-20' },
  { product: 'Arena gruesa', supplierId: 104, projectId: 2, count: 31, lastPrice: 62.0, unit: 'm³', last: '2026-12-05' },
  { product: 'Piedra chancada 1/2"', supplierId: 104, projectId: 2, count: 27, lastPrice: 78.0, unit: 'm³', last: '2026-12-05' },
  { product: 'Acero corrugado fy 4200 1/2"', supplierId: 103, projectId: 2, count: 21, lastPrice: 46.9, unit: 'und', last: '2026-11-28' },
  { product: 'Acero corrugado fy 4200 1/2"', supplierId: 101, projectId: 2, count: 3, lastPrice: 48.5, unit: 'und', last: '2026-08-14' },
  { product: 'Alambre negro N.º 16', supplierId: 103, projectId: 2, count: 14, lastPrice: 6.8, unit: 'kg', last: '2026-11-28' },
  { product: 'Alambre negro N.º 16', supplierId: 101, projectId: 2, count: 12, lastPrice: 7.2, unit: 'kg', last: '2026-11-02' },
  { product: 'Clavos para madera 3"', supplierId: 101, projectId: 2, count: 11, lastPrice: 6.5, unit: 'kg', last: '2026-11-02' },
  { product: 'Triplay fenólico 18 mm', supplierId: 109, projectId: 2, count: 9, lastPrice: 168.0, unit: 'und', last: '2026-10-30' },
  { product: 'Ladrillo King Kong 18 huecos', supplierId: 101, projectId: 2, count: 14, lastPrice: 1.25, unit: 'und', last: '2026-12-01' },
  { product: 'Cable THW 14 AWG', supplierId: 105, projectId: 2, count: 6, lastPrice: 245.0, unit: 'und', last: '2026-11-25' },
  { product: 'Tubería PVC 4"', supplierId: 101, projectId: 2, count: 7, lastPrice: 38.9, unit: 'und', last: '2026-11-25' },
  { product: 'Alquiler de baño portátil', supplierId: 108, projectId: 2, count: 8, lastPrice: 480.0, unit: 'mes', last: '2026-12-01' },
  { product: 'Pago por servicio de SCTR', supplierId: 107, projectId: 2, count: 36, lastPrice: 1850.0, unit: 'mes', last: '2026-12-01' },
  { product: 'Casco de seguridad', supplierId: 106, projectId: 2, count: 9, lastPrice: 24.0, unit: 'und', last: '2026-11-15' },
  { product: 'Guantes de cuero', supplierId: 106, projectId: 2, count: 12, lastPrice: 9.5, unit: 'und', last: '2026-12-08' },
  { product: 'Malla raschel 80%', supplierId: 101, projectId: 2, count: 4, lastPrice: 4.6, unit: 'm', last: '2026-09-03' },
  { product: 'Calamina galvanizada', supplierId: 110, projectId: 2, count: 3, lastPrice: 38.0, unit: 'und', last: '2026-08-29' },
  { product: 'Cemento tipo MS', supplierId: 102, projectId: 3, count: 25, lastPrice: 33.2, unit: 'bls', last: '2026-12-09' },
  { product: 'Pago por servicio de SCTR', supplierId: 107, projectId: 3, count: 21, lastPrice: 2100.0, unit: 'mes', last: '2026-12-01' },
];


// Product / material catalog. `aliases` are legacy free-text variants merged
// into the canonical name; `piCode` is the usual PI code (optional).
CONDIAL.productCategories = ['Materiales de construcción', 'Acero y fierro', 'Madera y encofrado', 'Eléctricos', 'Sanitarios', 'EPP / SSOMA', 'Combustibles', 'Servicios', 'Seguros'];
CONDIAL.products = [
  { id: 1, name: 'Cemento tipo MS', unit: 'bls', category: 'Materiales de construcción', piCode: 'A.01.02.01', aliases: ['CEMENTO MS', 'CEMENTO TIPO MS 42.5 KG'], active: true },
  { id: 2, name: 'Cemento tipo I', unit: 'bls', category: 'Materiales de construcción', piCode: 'A.01.02.01', aliases: ['CEMENTO PORTLAND TIPO I'], active: true },
  { id: 3, name: 'Arena gruesa', unit: 'm³', category: 'Materiales de construcción', piCode: 'A.01.02.01', aliases: ['ARENA GRUESA LAVADA'], active: true },
  { id: 4, name: 'Piedra chancada 1/2"', unit: 'm³', category: 'Materiales de construcción', piCode: 'A.01.02.01', aliases: ['PIEDRA 1/2'], active: true },
  { id: 5, name: 'Acero corrugado fy 4200 1/2"', unit: 'und', category: 'Acero y fierro', piCode: 'A.01.02.02', aliases: ['FIERRO 1/2', 'VARILLA 1/2 X 9M'], active: true },
  { id: 6, name: 'Alambre negro N.º 16', unit: 'kg', category: 'Acero y fierro', piCode: 'A.01.02.02', aliases: ['ALAMBRE #16'], active: true },
  { id: 7, name: 'Clavos para madera 3"', unit: 'kg', category: 'Madera y encofrado', piCode: 'A.01.02.03', aliases: [], active: true },
  { id: 8, name: 'Triplay fenólico 18 mm', unit: 'und', category: 'Madera y encofrado', piCode: 'A.01.02.03', aliases: ['TRIPLAY 18MM'], active: true },
  { id: 9, name: 'Ladrillo King Kong 18 huecos', unit: 'und', category: 'Materiales de construcción', piCode: 'A.01.03.01', aliases: ['LADRILLO KK 18H'], active: true },
  { id: 10, name: 'Cable THW 14 AWG', unit: 'und', category: 'Eléctricos', piCode: 'A.01.04.01', aliases: [], active: true },
  { id: 11, name: 'Tubería PVC 4"', unit: 'und', category: 'Sanitarios', piCode: 'A.01.04.02', aliases: ['TUBO PVC 4 PULG'], active: true },
  { id: 12, name: 'Casco de seguridad', unit: 'und', category: 'EPP / SSOMA', piCode: 'A.02.03', aliases: [], active: true },
  { id: 13, name: 'Guantes de cuero', unit: 'und', category: 'EPP / SSOMA', piCode: 'A.02.03', aliases: ['GUANTES DE CUERO CAÑA CORTA'], active: true },
  { id: 14, name: 'Diésel B5', unit: 'glb', category: 'Combustibles', piCode: null, aliases: ['DIESEL COMBUSTIBLE', 'DIESEL 2 - PETROLEO'], active: true },
  { id: 15, name: 'Alquiler de baño portátil', unit: 'mes', category: 'Servicios', piCode: 'A.01.01.02.01', aliases: [], active: true },
  { id: 16, name: 'Pago por servicio de SCTR', unit: 'mes', category: 'Seguros', piCode: 'A.02.02', aliases: ['SCTR'], active: true },
  { id: 17, name: 'Malla raschel 80%', unit: 'm', category: 'Materiales de construcción', piCode: 'A.01.01.01.02', aliases: [], active: true },
  { id: 18, name: 'Calamina galvanizada', unit: 'und', category: 'Materiales de construcción', piCode: 'A.01.01.01.01', aliases: [], active: true },
  { id: 19, name: 'Yeso en bolsa', unit: 'bls', category: 'Materiales de construcción', piCode: 'A.01.03.02', aliases: [], active: true },
  { id: 20, name: 'Cerámico 60x60', unit: 'm²', category: 'Materiales de construcción', piCode: 'A.01.03.03', aliases: [], active: true },
];

// Free-text products typed in requirements that are not in the catalog yet.
CONDIAL.pendingProducts = [
  { id: 'np-1', name: 'Cemento Sol tipo I 42.5 kg', unit: 'bls', requestedBy: 'J. Aiquipa', request: 'REQ-0311', projectId: 2, date: '2026-12-17' },
  { id: 'np-2', name: 'Petróleo diésel para grupo electrógeno', unit: 'glb', requestedBy: 'J. Velásquez', request: 'REQ-0310', projectId: 3, date: '2026-12-16' },
  { id: 'np-3', name: 'Cinta de señalización amarilla', unit: 'und', requestedBy: 'A. Galindo', request: 'REQ-0309', projectId: 5, date: '2026-12-15' },
];

// Permissions authorize actions, not just screens. Every user can create requirements.
CONDIAL.roles = {
  Administrador: ['catalogo.gestionar', 'finanzas.ver'],
  'Logística': ['orden.generar', 'orden.autorizar', 'orden.enviar_link_socio'],
  'Jefe/Gerente de Obra': ['orden.validar', 'orden.enviar_link_socio'],
  Finanzas: ['finanzas.ver', 'pago.registrar'],
  Solicitante: [],
};

// System users: roles proposed from their legacy cargo, to be confirmed by Condial.
CONDIAL.users = [
  { id: 1, name: 'Annie Galindo', role: 'Jefe/Gerente de Obra' },
  { id: 2, name: 'Alex Manco', role: 'Jefe/Gerente de Obra' },
  { id: 3, name: 'Jackeline Huari', role: 'Logística' },
  { id: 4, name: 'María Pauyac', role: 'Finanzas' },
  { id: 5, name: 'Rosario Reynoso', role: 'Solicitante' },
  { id: 6, name: 'Miguel Vasquez', role: 'Administrador' },
  { id: 7, name: 'José Luis Benavides', role: 'Administrador' },
];
// The partner is not a system user: he decides groups of orders through a link.
CONDIAL.partner = { name: 'Pablito De Los Backyardigans', linkDays: 7 };
// People who receive orders on site but are not active system users.
CONDIAL.siteContacts = ['Juan Velásquez', 'Juan Aiquipa'];

// Current user (demo): switched from the top bar.
(function () {
  const KEY = 'condial.demo.user';
  let id = 1;
  try {
    id = Number(localStorage.getItem(KEY)) || 1;
  } catch (e) {
    /* storage unavailable: first user */
  }
  CONDIAL.user = CONDIAL.users.find((u) => u.id === id) || CONDIAL.users[0];
  CONDIAL.switchUser = (next) => {
    try {
      localStorage.setItem(KEY, String(next));
    } catch (e) {
      /* ignore */
    }
    location.reload();
  };
})();

// Order catalogs (legacy oc.tipo_oc and oc.comprobante_entregara values).
CONDIAL.orderTypes = [
  { value: 'Compra de materiales e insumos', prefix: 'OC' },
  { value: 'Servicio', prefix: 'OS' },
  { value: 'Compra de activos', prefix: 'OC' },
  { value: 'Pago de impuestos y tasas', prefix: 'OS' },
];
CONDIAL.receiptTypes = ['Factura', 'Boleta', 'Recibo por honorarios', 'Ticket', 'Nota de venta'];
CONDIAL.paymentMethods = ['Transferencia', 'Efectivo', 'Cheque', 'Crédito 15 días', 'Crédito 30 días'];
// Proposed order states (doc 04, section 8).
CONDIAL.orderStatuses = ['En preparación', 'Pendiente de Logística', 'Pendiente de Jefe/Gerente', 'Pendiente del socio', 'Rechazada', 'Aprobada por socio', 'En revisión de Finanzas', 'Observada por Finanzas', 'Pendiente de pago', 'Pagada'];
// Statuses that belong to Finanzas (doc 05, section 7). Only fully approved orders get here.
CONDIAL.financeStatuses = ['Aprobada por socio', 'En revisión de Finanzas', 'Observada por Finanzas', 'Pendiente de pago', 'Pagada'];
// How money leaves the company (separate from the credit term agreed in the order).
CONDIAL.payoutMethods = ['Transferencia', 'Depósito en cuenta', 'Cheque', 'Efectivo'];
// Deductions seen in legacy pagos_finanzas.tipo_impuesto / porcentaje_impuesto. Rates to confirm with Finanzas.
CONDIAL.deductionTypes = [
  { value: 'Ninguna', rate: 0 },
  { value: 'Detracción', rate: 12, note: 'Se deposita en la cuenta de detracciones del proveedor (Banco de la Nación).' },
  { value: 'Retención IGV', rate: 3, note: 'Aplica si Condial es agente de retención.' },
  { value: 'Retención de renta (4.ª categoría)', rate: 8, note: 'Recibos por honorarios.' },
];

const orderEvent = (stage, action, user, at, comment = '') => ({ stage, action, user, at, comment });
CONDIAL.orders = [
  {
    code: 'OC-0341-26', type: 'Compra de materiales e insumos', reqCode: 'REQ-0304', projectId: 2, date: '2026-12-09',
    supplierId: 106, accountIndex: 0, deliveryPlace: 'Almacén de obra – Puerto Malabrigo', attention: 'Juan Aiquipa', payment: 'Transferencia', receipt: 'Factura', deliveryDate: '2026-12-14', reference: 'Cotización N.º 1182', includesIgv: true,
    lines: [
      { lineId: 1, product: 'Guantes de cuero', qty: 24, unit: 'und', code: 'A.02.03', price: 9.2 },
      { lineId: 2, product: 'Casco de seguridad', qty: 12, unit: 'und', code: 'A.02.03', price: 23.5 },
    ],
    quotes: [
      { supplierId: 106, date: '2026-12-08', validity: '2026-12-18', conditions: 'Entrega en 3 días', file: 'cotizacion-1182.pdf', prices: { 1: 9.2, 2: 23.5 } },
      { supplierId: 101, date: '2026-12-08', validity: '2026-12-15', conditions: 'Entrega en 5 días', file: 'cot-ferremalabrigo.pdf', prices: { 1: 10.5, 2: 26 } },
    ],
    selectedQuote: 0, justification: '',
    status: 'Pendiente de Logística',
    history: [orderEvent('Logística', 'Orden generada', 'Jackeline Huari', '2026-12-09T10:24:00')],
  },
  {
    code: 'OS-0118-26', type: 'Servicio', reqCode: 'REQ-0310', projectId: 3, date: '2026-12-16',
    supplierId: 104, accountIndex: 0, deliveryPlace: 'Celda 2 – Relleno sanitario Huánuco', attention: 'Juan Velásquez', payment: 'Crédito 15 días', receipt: 'Factura', deliveryDate: '2026-12-20', reference: 'Cotización ALQ-77', includesIgv: true,
    lines: [{ lineId: 1, product: 'Alquiler de excavadora 320 con operador', qty: 15, unit: 'día', code: 'A.01.02.03', price: 2566.67 }],
    quotes: [{ supplierId: 104, date: '2026-12-16', validity: '2026-12-26', conditions: 'Incluye operador y combustible', file: 'alq-77.pdf', prices: { 1: 2566.67 } }],
    selectedQuote: 0, justification: 'Único proveedor con equipo disponible en la zona.',
    status: 'Pendiente del socio',
    history: [
      orderEvent('Logística', 'Orden generada', 'Jackeline Huari', '2026-12-16T09:10:00'),
      orderEvent('Logística', 'Autorizada', 'Jackeline Huari', '2026-12-16T11:42:00'),
      orderEvent('Jefe/Gerente de Obra', 'Validada', 'Annie Galindo', '2026-12-17T08:05:00', 'Urgente para no detener el frente.'),
    ],
  },
  {
    code: 'OC-0339-26', type: 'Compra de materiales e insumos', reqCode: 'REQ-0309', projectId: 5, date: '2026-12-15',
    supplierId: 103, accountIndex: 0, deliveryPlace: 'Almacén Cascapampa', attention: 'Annie Galindo', payment: 'Transferencia', receipt: 'Factura', deliveryDate: '2026-12-22', reference: 'Cotización AP-2291', includesIgv: true,
    lines: [
      { lineId: 1, product: 'Acero corrugado fy 4200 1/2"', qty: 1300, unit: 'und', code: 'A.01.02.02', price: 46.9 },
      { lineId: 2, product: 'Alambre negro N.º 16', qty: 400, unit: 'kg', code: 'A.01.02.02', price: 6.75 },
    ],
    quotes: [
      { supplierId: 103, date: '2026-12-14', validity: '2026-12-24', conditions: 'Entrega en obra', file: 'ap-2291.pdf', prices: { 1: 46.9, 2: 6.75 } },
      { supplierId: 101, date: '2026-12-14', validity: '2026-12-21', conditions: 'Recojo en tienda', file: 'fm-0921.pdf', prices: { 1: 48.5, 2: 7.2 } },
    ],
    selectedQuote: 0, justification: '',
    status: 'Pendiente de Jefe/Gerente',
    history: [
      orderEvent('Logística', 'Orden generada', 'Jackeline Huari', '2026-12-15T15:30:00'),
      orderEvent('Logística', 'Autorizada', 'Jackeline Huari', '2026-12-15T17:02:00'),
    ],
  },
  {
    code: 'OC-0336-26', type: 'Compra de materiales e insumos', reqCode: 'REQ-0308', projectId: 2, date: '2026-12-13',
    supplierId: 106, accountIndex: 0, deliveryPlace: 'Almacén de obra – Puerto Malabrigo', attention: 'Juan Aiquipa', payment: 'Transferencia', receipt: 'Factura', deliveryDate: '2026-12-16', reference: 'Cotización N.º 1170', includesIgv: true,
    lines: [
      { lineId: 1, product: 'Casco de seguridad', qty: 20, unit: 'und', code: 'A.02.03', price: 24 },
      { lineId: 2, product: 'Guantes de cuero', qty: 40, unit: 'und', code: 'A.02.03', price: 9.5 },
    ],
    quotes: [{ supplierId: 106, date: '2026-12-13', validity: '2026-12-20', conditions: 'Entrega inmediata', file: 'cotizacion-1170.pdf', prices: { 1: 24, 2: 9.5 } }],
    selectedQuote: 0, justification: '',
    status: 'Aprobada por socio',
    history: [
      orderEvent('Logística', 'Orden generada', 'Jackeline Huari', '2026-12-13T09:00:00'),
      orderEvent('Logística', 'Autorizada', 'Jackeline Huari', '2026-12-13T10:15:00'),
      orderEvent('Jefe/Gerente de Obra', 'Validada', 'Annie Galindo', '2026-12-13T16:40:00'),
      orderEvent('Socio', 'Aprobada', 'Pablito De Los Backyardigans', '2026-12-14T08:12:00'),
    ],
  },
  {
    code: 'OS-0112-26', type: 'Servicio', reqCode: 'REQ-0306', projectId: 5, date: '2026-12-10',
    supplierId: 104, accountIndex: 0, deliveryPlace: 'Represa Cascapampa', attention: 'Annie Galindo', payment: 'Crédito 30 días', receipt: 'Factura', deliveryDate: '2026-12-12', reference: 'Cotización T-554', includesIgv: true,
    lines: [{ lineId: 1, product: 'Transporte de material de préstamo', qty: 400, unit: 'm³', code: 'A.01.02.01', price: 53.5 }],
    quotes: [{ supplierId: 104, date: '2026-12-10', validity: '2026-12-17', conditions: 'Volquetes de 15 m³', file: 't-554.pdf', prices: { 1: 53.5 } }],
    selectedQuote: 0, justification: '',
    status: 'Rechazada',
    history: [
      orderEvent('Logística', 'Orden generada', 'Jackeline Huari', '2026-12-10T08:30:00'),
      orderEvent('Logística', 'Autorizada', 'Jackeline Huari', '2026-12-10T09:05:00'),
      orderEvent('Jefe/Gerente de Obra', 'Validada', 'Annie Galindo', '2026-12-10T12:20:00'),
      orderEvent('Socio', 'Rechazada', 'Pablito De Los Backyardigans', '2026-12-11T07:45:00', 'El precio por m³ está sobre el mercado. Pedir al menos otra cotización.'),
    ],
  },
  {
    code: 'OS-0109-26', type: 'Servicio', reqCode: 'REQ-0307', projectId: 6, date: '2026-12-12',
    supplierId: 110, accountIndex: 0, deliveryPlace: 'Sede Poder Judicial – bloque B', attention: 'Annie Galindo', payment: 'Transferencia', receipt: 'Recibo por honorarios', deliveryDate: '2026-12-14', reference: 'Propuesta técnica', includesIgv: false,
    lines: [{ lineId: 1, product: 'Servicio de topografía y replanteo', qty: 1, unit: 'glb', code: 'A.01.01.01.01', price: 9800 }],
    quotes: [{ supplierId: 110, date: '2026-12-11', validity: '2026-12-20', conditions: '2 días de trabajo', file: 'propuesta-topografia.pdf', prices: { 1: 9800 } }],
    selectedQuote: 0, justification: '',
    status: 'Pagada',
    history: [
      orderEvent('Logística', 'Orden generada', 'Jackeline Huari', '2026-12-12T08:00:00'),
      orderEvent('Logística', 'Autorizada', 'Jackeline Huari', '2026-12-12T08:40:00'),
      orderEvent('Jefe/Gerente de Obra', 'Validada', 'Annie Galindo', '2026-12-12T10:00:00'),
      orderEvent('Socio', 'Aprobada', 'Pablito De Los Backyardigans', '2026-12-12T13:30:00'),
      orderEvent('Finanzas', 'Revisión iniciada', 'María Pauyac', '2026-12-14T09:00:00'),
      orderEvent('Finanzas', 'Conforme para pago', 'María Pauyac', '2026-12-14T09:20:00', 'Recibo E001-118 conforme.'),
      orderEvent('Finanzas', 'Pago registrado', 'María Pauyac', '2026-12-15T11:00:00', 'CPF-0002-26 · Op. 00482231'),
    ],
    invoice: { type: 'Recibo por honorarios', number: 'E001-118', date: '2026-12-14', amount: 9800, file: 'rh-e001-118.pdf' },
  },
  {
    code: 'OC-0330-26', type: 'Compra de materiales e insumos', reqCode: 'REQ-0305', projectId: 90, date: '2026-12-09',
    supplierId: 101, accountIndex: 0, deliveryPlace: 'Obra Residencial Los Incas', attention: 'Annie Galindo', payment: 'Transferencia', receipt: 'Factura', deliveryDate: '2026-12-11', reference: 'Cotización FM-0907', includesIgv: true,
    lines: [{ lineId: 1, product: 'Ladrillo King Kong 18 huecos', qty: 12000, unit: 'und', code: 'A.01.03.01', price: 1.28 }],
    quotes: [{ supplierId: 101, date: '2026-12-09', validity: '2026-12-16', conditions: 'Puesto en obra', file: 'fm-0907.pdf', prices: { 1: 1.28 } }],
    selectedQuote: 0, justification: '',
    status: 'Pagada',
    history: [
      orderEvent('Logística', 'Orden generada', 'Jackeline Huari', '2026-12-09T09:00:00'),
      orderEvent('Logística', 'Autorizada', 'Jackeline Huari', '2026-12-09T09:30:00'),
      orderEvent('Jefe/Gerente de Obra', 'Validada', 'Annie Galindo', '2026-12-09T11:10:00'),
      orderEvent('Socio', 'Aprobada', 'Pablito De Los Backyardigans', '2026-12-09T16:00:00'),
      orderEvent('Finanzas', 'Revisión iniciada', 'María Pauyac', '2026-12-10T08:30:00'),
      orderEvent('Finanzas', 'Conforme para pago', 'María Pauyac', '2026-12-10T08:45:00'),
      orderEvent('Finanzas', 'Pago registrado', 'María Pauyac', '2026-12-10T12:15:00', 'CPF-0001-26 · Op. 00471988'),
    ],
    invoice: { type: 'Factura', number: 'F001-00045102', date: '2026-12-10', amount: 15360, file: 'f001-45102.pdf' },
  },
  {
    code: 'OS-0115-26', type: 'Servicio', reqCode: 'REQ-0303', projectId: 2, date: '2026-12-07',
    supplierId: 108, accountIndex: 0, deliveryPlace: 'Frente 2 – Obra Rázuri', attention: 'Juan Aiquipa', payment: 'Crédito 15 días', receipt: 'Factura', deliveryDate: '2026-12-09', reference: 'Cotización SSP-310', includesIgv: true,
    lines: [{ lineId: 1, product: 'Alquiler de baño químico portátil', qty: 4, unit: 'mes', code: 'A.02.03', price: 450 }],
    quotes: [{ supplierId: 108, date: '2026-12-07', validity: '2026-12-14', conditions: 'Incluye limpieza 2 veces por semana', file: 'ssp-310.pdf', prices: { 1: 450 } }],
    selectedQuote: 0, justification: '',
    status: 'Aprobada por socio',
    history: [
      orderEvent('Logística', 'Orden generada', 'Jackeline Huari', '2026-12-07T10:00:00'),
      orderEvent('Logística', 'Autorizada', 'Jackeline Huari', '2026-12-07T10:40:00'),
      orderEvent('Jefe/Gerente de Obra', 'Validada', 'Annie Galindo', '2026-12-07T15:00:00'),
      orderEvent('Socio', 'Aprobada', 'Pablito De Los Backyardigans', '2026-12-08T09:30:00'),
    ],
  },
  {
    code: 'OC-0333-26', type: 'Compra de materiales e insumos', reqCode: 'REQ-0302', projectId: 5, date: '2026-12-05',
    supplierId: 105, accountIndex: 0, deliveryPlace: 'Almacén Cascapampa', attention: 'Annie Galindo', payment: 'Transferencia', receipt: 'Factura', deliveryDate: '2026-12-09', reference: 'Cotización CEA-1450', includesIgv: true,
    lines: [
      { lineId: 1, product: 'Cable NYY 3x10 mm²', qty: 300, unit: 'm', code: 'A.01.02.03', price: 18.2 },
      { lineId: 2, product: 'Tablero eléctrico de obra 12 polos', qty: 2, unit: 'und', code: 'A.01.02.03', price: 1240 },
    ],
    quotes: [{ supplierId: 105, date: '2026-12-05', validity: '2026-12-12', conditions: 'Entrega en obra', file: 'cea-1450.pdf', prices: { 1: 18.2, 2: 1240 } }],
    selectedQuote: 0, justification: '',
    status: 'Pendiente de pago',
    history: [
      orderEvent('Logística', 'Orden generada', 'Jackeline Huari', '2026-12-05T09:00:00'),
      orderEvent('Logística', 'Autorizada', 'Jackeline Huari', '2026-12-05T09:50:00'),
      orderEvent('Jefe/Gerente de Obra', 'Validada', 'Annie Galindo', '2026-12-05T14:30:00'),
      orderEvent('Socio', 'Aprobada', 'Pablito De Los Backyardigans', '2026-12-06T08:00:00'),
      orderEvent('Finanzas', 'Revisión iniciada', 'María Pauyac', '2026-12-10T09:00:00'),
      orderEvent('Finanzas', 'Conforme para pago', 'María Pauyac', '2026-12-10T09:25:00', 'Factura conforme con la orden.'),
    ],
    invoice: { type: 'Factura', number: 'F002-00008841', date: '2026-12-09', amount: 7940, file: 'f002-8841.pdf' },
  },
  {
    code: 'OS-0110-26', type: 'Servicio', reqCode: 'REQ-0301', projectId: 3, date: '2026-12-04',
    supplierId: 107, accountIndex: 0, deliveryPlace: 'Administración de obra Huánuco', attention: 'Juan Velásquez', payment: 'Transferencia', receipt: 'Factura', deliveryDate: '2026-12-06', reference: 'Póliza 2026-SCTR-1188', includesIgv: true,
    lines: [{ lineId: 1, product: 'Póliza SCTR salud y pensión – diciembre', qty: 1, unit: 'glb', code: 'A.02.03', price: 3420 }],
    quotes: [{ supplierId: 107, date: '2026-12-04', validity: '2026-12-31', conditions: 'Cobertura del 1 al 31 de diciembre', file: 'poliza-1188.pdf', prices: { 1: 3420 } }],
    selectedQuote: 0, justification: '',
    status: 'Observada por Finanzas',
    history: [
      orderEvent('Logística', 'Orden generada', 'Jackeline Huari', '2026-12-04T08:20:00'),
      orderEvent('Logística', 'Autorizada', 'Jackeline Huari', '2026-12-04T08:45:00'),
      orderEvent('Jefe/Gerente de Obra', 'Validada', 'Annie Galindo', '2026-12-04T10:10:00'),
      orderEvent('Socio', 'Aprobada', 'Pablito De Los Backyardigans', '2026-12-04T17:30:00'),
      orderEvent('Finanzas', 'Revisión iniciada', 'María Pauyac', '2026-12-09T10:00:00'),
      orderEvent('Finanzas', 'Observada', 'María Pauyac', '2026-12-09T10:30:00', 'La factura está emitida a nombre del consorcio y no de Condial. Pedir al proveedor que la anule y emita una nueva.'),
    ],
    invoice: { type: 'Factura', number: 'F001-00120344', date: '2026-12-08', amount: 3420, file: 'f001-120344.pdf' },
  },
  {
    code: 'OC-0328-26', type: 'Compra de materiales e insumos', reqCode: 'REQ-0300', projectId: 2, date: '2026-12-04',
    supplierId: 101, accountIndex: 0, deliveryPlace: 'Almacén de obra – Puerto Malabrigo', attention: 'Juan Aiquipa', payment: 'Transferencia', receipt: 'Factura', deliveryDate: '2026-12-26', reference: 'Cotización FM-318', includesIgv: true,
    lines: [
      { lineId: 1, product: 'Ladrillo King Kong 18 huecos', qty: 6000, unit: 'und', code: 'A.01.03.01', price: 1.28 },
    ],
    quotes: [{ supplierId: 101, date: '2026-12-04', validity: '2026-12-31', conditions: 'Entrega en obra', file: 'cot-fm-318.pdf', prices: { 1: 1.28 } }],
    selectedQuote: 0, justification: 'Proveedor habitual con stock disponible.',
    status: 'Pendiente del socio',
    history: [
      orderEvent('Logística', 'Orden generada', 'Jackeline Huari', '2026-12-04T09:00:00'),
      orderEvent('Logística', 'Autorizada', 'Jackeline Huari', '2026-12-04T11:00:00'),
      orderEvent('Jefe/Gerente de Obra', 'Validada', 'Annie Galindo', '2026-12-04T16:30:00'),
    ],
  },
  {
    code: 'OC-0327-26', type: 'Compra de materiales e insumos', reqCode: 'REQ-0299', projectId: 5, date: '2026-12-03',
    supplierId: 105, accountIndex: 0, deliveryPlace: 'Almacén Cascapampa', attention: 'Annie Galindo', payment: 'Transferencia', receipt: 'Factura', deliveryDate: '2026-12-26', reference: 'Cotización EA-771', includesIgv: true,
    lines: [
      { lineId: 1, product: 'Cable NYY 3x10 mm²', qty: 150, unit: 'm', code: 'A.01.02.03', price: 18.2 },
      { lineId: 2, product: 'Tablero eléctrico de obra 12 polos', qty: 1, unit: 'und', code: 'A.01.02.03', price: 1240 },
    ],
    quotes: [{ supplierId: 105, date: '2026-12-03', validity: '2026-12-31', conditions: 'Entrega en obra', file: 'cot-ea-771.pdf', prices: { 1: 18.2, 2: 1240 } }],
    selectedQuote: 0, justification: 'Proveedor habitual con stock disponible.',
    status: 'Pendiente del socio',
    history: [
      orderEvent('Logística', 'Orden generada', 'Jackeline Huari', '2026-12-03T09:00:00'),
      orderEvent('Logística', 'Autorizada', 'Jackeline Huari', '2026-12-03T11:00:00'),
      orderEvent('Jefe/Gerente de Obra', 'Validada', 'Alex Manco', '2026-12-03T16:30:00'),
    ],
  },
];

// Payments registered by Finanzas (legacy pagos_finanzas). One payment per order, total amount.
CONDIAL.payments = [
  {
    code: 'CPF-0001-26', orderCode: 'OC-0330-26', date: '2026-12-10', total: 15360, deduction: { type: 'Ninguna', rate: 0, amount: 0, proof: '' }, net: 15360, paid: 15360,
    method: 'Transferencia', operation: '00471988', commission: 0, voucher: 'voucher-00471988.pdf', notes: '', user: 'María Pauyac', at: '2026-12-10T12:15:00',
  },
  {
    code: 'CPF-0002-26', orderCode: 'OS-0109-26', date: '2026-12-15', total: 9800, deduction: { type: 'Retención de renta (4.ª categoría)', rate: 8, amount: 784, proof: '' }, net: 9016, paid: 9016,
    method: 'Transferencia', operation: '00482231', commission: 1, voucher: 'voucher-00482231.pdf', notes: 'Retención de 4.ª categoría declarada en el PDT del mes.', user: 'María Pauyac', at: '2026-12-15T11:00:00',
  },
];

// Groups of orders sent to the partner. One link per group; each order gets its own decision.
CONDIAL.partnerBatches = [];

// Demo persistence: Administración writes here so other pages see the changes.
(function () {
  const KEY = (CONDIAL.storageKey = 'condial.demo.v3');
  // Notices each user dismissed; kept apart because it is not order data.
  CONDIAL.dismissedKey = 'condial.demo.dismissed';
  const KEYS = ['suppliers', 'products', 'pendingProducts', 'requests', 'orders', 'payments', 'partnerBatches'];
  // Also used to re-read changes made in another tab before deciding on an order.
  CONDIAL.restore = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (saved) KEYS.forEach((k) => saved[k] && (CONDIAL[k] = saved[k]));
    } catch (e) {
      /* storage unavailable: keep defaults */
    }
  };
  CONDIAL.restore();
  CONDIAL.persist = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(KEYS.map((k) => [k, CONDIAL[k]]))));
    } catch (e) {
      /* ignore */
    }
  };
  CONDIAL.resetDemo = () => {
    try {
      localStorage.removeItem(KEY);
      localStorage.removeItem(CONDIAL.dismissedKey);
    } catch (e) {
      /* ignore */
    }
  };
  // `doc` is the display form used by comboboxes ("RUC 20…").
  CONDIAL.suppliers.forEach((x) => (x.doc = `${x.docType} ${x.docNumber}`));
})();
