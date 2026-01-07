import { z } from 'zod';
import { router, tenantProcedure } from '../trpc';

export const serviceVisitRouter = router({
  // List service visits with filters
  list: tenantProcedure
    .input(z.object({
      status: z.enum(['SCHEDULED', 'EN_ROUTE', 'IN_PROGRESS', 'COMPLETED', 'SKIPPED', 'CANCELLED']).optional(),
      technicianId: z.string().optional(),
      poolId: z.string().optional(),
      startDate: z.date().optional(),
      endDate: z.date().optional(),
      limit: z.number().min(1).max(100).default(50),
      cursor: z.string().optional(),
    }).optional())
    .query(async ({ ctx, input }) => {
      // TODO: Implement with Prisma
      // Include: pool (with customer), service, technician
      return { visits: [], nextCursor: null };
    }),

  // Get visits for a specific date (calendar view)
  byDate: tenantProcedure
    .input(z.object({
      date: z.date(),
      technicianId: z.string().optional(),
    }))
    .query(async ({ ctx, input }) => {
      // TODO: Get all visits scheduled for this date
      return { visits: [] };
    }),

  // Get today's visits for a technician (route view)
  today: tenantProcedure
    .input(z.object({
      technicianId: z.string(),
    }))
    .query(async ({ ctx, input }) => {
      // TODO: Get today's visits in route order
      // Include: pool (with customer, address), service, serviceLog if exists
      return { visits: [], route: null };
    }),

  // Get single visit by ID
  getById: tenantProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      // TODO: Implement
      return null;
    }),

  // Create new service visit
  create: tenantProcedure
    .input(z.object({
      poolId: z.string(),
      serviceId: z.string(),
      technicianId: z.string().optional(),
      scheduledDate: z.date(),
      scheduledTime: z.string().optional(), // "AM", "PM", or "09:00"
      notes: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement
      // 1. Validate pool and service belong to business
      // 2. Calculate pricing from service
      // 3. Generate reference (SV-2024-XXXX)
      // 4. Create visit
      return { id: 'new-visit-id', reference: 'SV-2024-001234' };
    }),

  // Update visit (reschedule, reassign, etc.)
  update: tenantProcedure
    .input(z.object({
      id: z.string(),
      technicianId: z.string().optional(),
      scheduledDate: z.date().optional(),
      scheduledTime: z.string().optional(),
      notes: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement
      return { success: true };
    }),

  // Start visit (tech marks as en route)
  startEnRoute: tenantProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Set status = EN_ROUTE
      return { success: true };
    }),

  // Arrive at pool (tech marks as in progress)
  arrive: tenantProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Set status = IN_PROGRESS, arrivedAt = now
      return { success: true };
    }),

  // Complete visit (requires service log)
  complete: tenantProcedure
    .input(z.object({
      id: z.string(),
      // Service log data included here for single API call
      serviceLog: z.object({
        phLevel: z.number().optional(),
        chlorineLevel: z.number().optional(),
        alkalinity: z.number().optional(),
        calciumHardness: z.number().optional(),
        cyanuricAcid: z.number().optional(),
        saltLevel: z.number().optional(),
        waterTemp: z.number().optional(),
        chemicalsAdded: z.array(z.object({
          type: z.string(),
          product: z.string().optional(),
          amount: z.number(),
          unit: z.string(),
        })).optional(),
        tasksCompleted: z.array(z.string()).optional(),
        beforePhotos: z.array(z.object({
          url: z.string(),
          caption: z.string().optional(),
        })).optional(),
        afterPhotos: z.array(z.object({
          url: z.string(),
          caption: z.string().optional(),
        })).optional(),
        techNotes: z.string().optional(),
        issuesFound: z.string().optional(),
      }).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement
      // 1. Set status = COMPLETED, completedAt = now
      // 2. Create serviceLog if provided
      // 3. Calculate LSI if readings provided
      return { success: true };
    }),

  // Skip visit (gate locked, etc.)
  skip: tenantProcedure
    .input(z.object({
      id: z.string(),
      reason: z.string(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Set status = SKIPPED, skippedReason
      return { success: true };
    }),

  // Cancel visit
  cancel: tenantProcedure
    .input(z.object({
      id: z.string(),
      reason: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Set status = CANCELLED
      return { success: true };
    }),

  // Bulk schedule recurring visits
  scheduleRecurring: tenantProcedure
    .input(z.object({
      poolId: z.string(),
      serviceId: z.string(),
      technicianId: z.string().optional(),
      startDate: z.date(),
      endDate: z.date(),
      frequency: z.enum(['WEEKLY', 'BIWEEKLY', 'MONTHLY']),
      dayOfWeek: z.enum(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY']),
      scheduledTime: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Generate all visits for the date range
      return { created: 0, visitIds: [] };
    }),
});
