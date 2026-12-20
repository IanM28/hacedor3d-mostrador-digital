export interface ShopBranding {
  name: string
  tagline?: string
  logoUrl: string
  logoBannerUrl?: string
  watermarkUrl?: string
  watermarkOpacity?: number
  colors: {
    primary: string
    secondary: string
    accent: string
    bgWarm: string
    textDark: string
    textMuted: string
    border: string
  }
  typography: {
    titleFont: string
    bodyFont: string
  }
}

const branding: ShopBranding = {
  name: 'Hacedor 3D',
  tagline: 'Impresión 3D y diseño',
  logoUrl: '/brand/hacedor-3d-logo.png',
  watermarkUrl: '/brand/watermark-hacedor-3d.png',
  watermarkOpacity: 0.1,
  colors: {
    primary: '#477A56',
    secondary: '#B8C6A7',
    accent: '#315C3D',
    bgWarm: '#FBF1E2',
    textDark: '#1D2A21',
    textMuted: '#607064',
    border: '#D7D3C4',
  },
  typography: {
    titleFont: 'Inter, ui-sans-serif, system-ui, sans-serif',
    bodyFont:
      "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
}

export const shopConfig = {
  shopId: 'c1e5b000-0000-4000-8000-000000000001',
  productName: 'Mostrador digital',
  branding,
  defaultPath: '/caja',
  browser: {
    description: `Gestión de caja, ventas y gastos de ${branding.name}.`,
  },
  pwa: {
    name: 'Hacedor 3D',
    backgroundColor: branding.colors.bgWarm,
  },
  locale: 'es-AR',
  businessDateTimeZone: 'UTC',
  displayTimeZone: 'America/Argentina/Buenos_Aires',
  entryEditHour: 12,
  ownerRole: 'dueno',
  cashPaymentMethod: 'efectivo',
  defaultEntryKind: 'venta',
  defaultEntrySource: 'cash_day',
  defaultPaymentMethod: 'efectivo',
  defaultSalesChannel: 'local',
  noteMaxLength: 280,
  movementDetailLimit: 1_000,
  roleLabels: {
    dueno: 'Dueño',
    mostrador: 'Mostrador',
  },
  paymentMethodLabels: {
    efectivo: 'Efectivo',
    mercado_pago: 'Mercado Pago / Transferencia / QR',
    tarjeta: 'Tarjeta',
  },
  expenseCategoryLabels: {
    mercaderia: 'Filamentos / Materiales',
    insumos: 'Insumos / Repuestos',
    sueldos: 'Sueldos',
  },
  salesChannelLabels: {
    local: 'Venta directa / Encargo',
    mayorista: 'Mayorista / Empresas',
  },
  salesChannelSummaryLabels: {
    local: 'Ventas directas',
    mayorista: 'Ventas mayoristas',
  },
  entryKindLabels: {
    venta: 'Venta',
    egreso: 'Egreso',
  },
  entrySourceLabels: {
    cash_day: 'Carga habitual',
    close_adjustment: 'Cargado desde Cierre',
  },
  historyPeriods: [
    { value: 'hoy', label: 'Día' },
    { value: 'semana', label: 'Semana' },
    { value: 'mes', label: 'Mes' },
    { value: 'anio', label: 'Año' },
  ],
  navigationItems: [
    { label: 'Caja del día', path: '/caja', ownerOnly: false },
    { label: 'Historial', path: '/historial', ownerOnly: true },
    { label: 'Cierres', path: '/cierres', ownerOnly: true },
  ],
  entryKinds: ['venta', 'egreso'],
  calendarWeekdayLabels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
  paymentMethods: ['efectivo', 'mercado_pago', 'tarjeta'],
  expenseCategories: ['mercaderia', 'insumos', 'sueldos'],
  salesChannels: ['local', 'mayorista'],
  copy: {
    expenseNotePlaceholder: 'Material, proveedor o motivo del gasto',
    cashDrawerLabel: 'Efectivo en cajón',
    cashDrawerDescription: 'Neto de ventas y egresos en efectivo',
    voidedExcludedFromSummary:
      'Los anulados permanecen visibles y no integran el resumen.',
    cashDayEmptyTitle: 'Todavía no hay movimientos.',
    cashDayEmptyDescription:
      'La primera venta se carga en Registrar movimiento.',
    operationFailed:
      'No se pudo completar la operación. Revisá internet y volvé a intentar.',
    closeAdjustmentTitle: 'Agregar movimiento pendiente',
    closeAdjustmentDescription:
      'Se guardará en la fecha revisada y quedará identificado como carga desde Cierre.',
    closeAdjustmentReasonLabel: 'Justificación obligatoria',
    closeAdjustmentReasonPlaceholder:
      'Ejemplo: Me olvidé de cargar un pedido mayorista',
    historyReport: {
      buttonLabel: 'Descargar PDF',
      documentTitle: 'Informe de caja',
      selectedPeriod: 'Período',
      dateRange: 'Rango',
      issuedAt: 'Emitido',
      generalSummary: 'Resumen general',
      totalSales: 'Total ventas',
      localSales: 'Ventas directas',
      wholesaleSales: 'Ventas mayoristas',
      salesChannelBreakdown: 'Ventas por canal',
      salesChannel: 'Canal',
      totalExpenses: 'Total egresos',
      netBalance: 'Balance neto',
      paymentBreakdown: 'Desglose por medio de pago',
      paymentMethod: 'Medio de pago',
      sales: 'Ventas',
      expenses: 'Egresos',
      net: 'Neto',
      expenseBreakdown: 'Egresos por categoría',
      category: 'Categoría',
      amount: 'Importe',
      dailyBreakdown: 'Desglose día por día',
      weeklyBreakdown: 'Consolidado por semanas',
      monthlyBreakdown: 'Consolidado por meses',
      date: 'Fecha',
      subperiod: 'Subperíodo',
      cashStatus: 'Estado y arqueo del día',
      openStatus: 'Caja abierta',
      closedStatus: 'Caja cerrada',
      openingCash: 'Fondo inicial',
      expectedCash: 'Efectivo esperado',
      countedCash: 'Efectivo contado',
      difference: 'Diferencia',
      movementDetail: 'Detalle de movimientos',
      kind: 'Tipo',
      note: 'Detalle',
      noMovements: 'Sin movimientos activos en el período.',
      voidedDisclaimer: 'Los movimientos anulados están excluidos de los totales.',
      truncatedMovementDetail:
        'El detalle está limitado a los movimientos más recientes; los totales incluyen el período completo.',
    },
  },
} as const

export const shopPageTitle = `${shopConfig.productName} · ${shopConfig.branding.name}`

export type ShopRole = keyof typeof shopConfig.roleLabels

export function isOwnerRole(role: ShopRole): boolean {
  return role === shopConfig.ownerRole
}

export function isCashPaymentMethod(
  method: keyof typeof shopConfig.paymentMethodLabels,
): boolean {
  return method === shopConfig.cashPaymentMethod
}
