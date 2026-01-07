// =============================================================================
// SERVICE VISIT STATUS
// =============================================================================

export const SERVICE_VISIT_STATUS = {
  SCHEDULED: 'SCHEDULED',
  EN_ROUTE: 'EN_ROUTE',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
  SKIPPED: 'SKIPPED',
  CANCELLED: 'CANCELLED',
} as const;

export type ServiceVisitStatus = keyof typeof SERVICE_VISIT_STATUS;

// =============================================================================
// INVOICE STATUS
// =============================================================================

export const INVOICE_STATUS = {
  DRAFT: 'DRAFT',
  SENT: 'SENT',
  VIEWED: 'VIEWED',
  PAID: 'PAID',
  OVERDUE: 'OVERDUE',
  CANCELLED: 'CANCELLED',
} as const;

export type InvoiceStatus = keyof typeof INVOICE_STATUS;

// =============================================================================
// LEAD STATUS
// =============================================================================

export const LEAD_STATUS = {
  NEW: 'NEW',
  CONTACTED: 'CONTACTED',
  QUOTED: 'QUOTED',
  QUALIFIED: 'QUALIFIED',
  WON: 'WON',
  LOST: 'LOST',
} as const;

export type LeadStatus = keyof typeof LEAD_STATUS;

// =============================================================================
// ROUTE STATUS
// =============================================================================

export const ROUTE_STATUS = {
  PLANNED: 'PLANNED',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
} as const;

export type RouteStatus = keyof typeof ROUTE_STATUS;

// =============================================================================
// POOL TYPES
// =============================================================================

export const POOL_TYPES = {
  INGROUND: 'INGROUND',
  ABOVE_GROUND: 'ABOVE_GROUND',
  SPA: 'SPA',
  SALTWATER: 'SALTWATER',
} as const;

export type PoolType = keyof typeof POOL_TYPES;

// =============================================================================
// POOL SURFACES
// =============================================================================

export const POOL_SURFACES = {
  PLASTER: 'PLASTER',
  VINYL: 'VINYL',
  FIBERGLASS: 'FIBERGLASS',
  TILE: 'TILE',
  PEBBLE: 'PEBBLE',
} as const;

export type PoolSurface = keyof typeof POOL_SURFACES;

// =============================================================================
// SERVICE CATEGORIES
// =============================================================================

export const SERVICE_CATEGORIES = {
  MAINTENANCE: 'MAINTENANCE',
  REPAIR: 'REPAIR',
  OPENING: 'OPENING',
  CLOSING: 'CLOSING',
  ONE_TIME: 'ONE_TIME',
  CHEMICAL_ONLY: 'CHEMICAL_ONLY',
} as const;

export type ServiceCategory = keyof typeof SERVICE_CATEGORIES;

// =============================================================================
// SERVICE FREQUENCY
// =============================================================================

export const SERVICE_FREQUENCIES = {
  WEEKLY: 'WEEKLY',
  BIWEEKLY: 'BIWEEKLY',
  MONTHLY: 'MONTHLY',
  ONE_TIME: 'ONE_TIME',
} as const;

export type ServiceFrequency = keyof typeof SERVICE_FREQUENCIES;

// =============================================================================
// DAYS OF WEEK
// =============================================================================

export const DAYS_OF_WEEK = [
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
  'SUNDAY',
] as const;

export type DayOfWeek = typeof DAYS_OF_WEEK[number];

// =============================================================================
// CHEMICAL TYPES
// =============================================================================

export const CHEMICAL_TYPES = [
  'chlorine',
  'acid',
  'soda_ash',
  'stabilizer',
  'salt',
  'algaecide',
  'phosphate_remover',
  'clarifier',
  'shock',
  'calcium',
  'other',
] as const;

export type ChemicalType = typeof CHEMICAL_TYPES[number];

// =============================================================================
// COMMON TASKS
// =============================================================================

export const COMMON_TASKS = [
  'Skimmed surface',
  'Brushed walls',
  'Brushed steps',
  'Vacuumed pool',
  'Emptied skimmer basket',
  'Emptied pump basket',
  'Checked filter pressure',
  'Backwashed filter',
  'Cleaned filter cartridge',
  'Tested water chemistry',
  'Added chemicals',
  'Inspected equipment',
  'Cleaned tile line',
  'Checked salt cell',
  'Cleaned salt cell',
] as const;

// =============================================================================
// IDEAL WATER CHEMISTRY RANGES
// =============================================================================

export const IDEAL_RANGES = {
  ph: { min: 7.2, max: 7.6, unit: 'pH' },
  chlorine: { min: 1.0, max: 3.0, unit: 'ppm' },
  alkalinity: { min: 80, max: 120, unit: 'ppm' },
  calciumHardness: { min: 200, max: 400, unit: 'ppm' },
  cyanuricAcid: { min: 30, max: 50, unit: 'ppm' },
  saltLevel: { min: 2700, max: 3400, unit: 'ppm' },
  waterTemp: { min: 78, max: 84, unit: '°F' },
} as const;

// =============================================================================
// LEAD SOURCES
// =============================================================================

export const LEAD_SOURCES = {
  WEBSITE_FORM: 'WEBSITE_FORM',
  GOOGLE_ADS: 'GOOGLE_ADS',
  YELP: 'YELP',
  FACEBOOK: 'FACEBOOK',
  REFERRAL: 'REFERRAL',
  DOORHANGER: 'DOORHANGER',
  YARD_SIGN: 'YARD_SIGN',
  NEXTDOOR: 'NEXTDOOR',
  MANUAL: 'MANUAL',
} as const;

export type LeadSource = keyof typeof LEAD_SOURCES;
