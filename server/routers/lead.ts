import { z } from 'zod';
import { router, tenantProcedure, publicProcedure } from '../trpc';

export const leadRouter = router({
  // List all leads
  list: tenantProcedure
    .input(z.object({
      status: z.enum(['NEW', 'CONTACTED', 'QUOTED', 'QUALIFIED', 'WON', 'LOST']).optional(),
      source: z.string().optional(),
      assignedTo: z.string().optional(),
      hasFollowUp: z.boolean().optional(),
      limit: z.number().min(1).max(100).default(50),
      cursor: z.string().optional(),
    }).optional())
    .query(async ({ ctx, input }) => {
      // TODO: Implement with Prisma
      return { leads: [], nextCursor: null };
    }),

  // Get leads needing follow-up
  needsFollowUp: tenantProcedure
    .query(async ({ ctx }) => {
      // TODO: Get leads where followUpAt <= now and status not WON/LOST
      return { leads: [] };
    }),

  // Get single lead
  getById: tenantProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      // TODO: Implement
      return null;
    }),

  // Capture new lead (public - from website form)
  capture: publicProcedure
    .input(z.object({
      businessSlug: z.string(), // To identify which business
      email: z.string().email(),
      firstName: z.string().optional(),
      lastName: z.string().optional(),
      phone: z.string().optional(),
      address: z.object({
        street: z.string().optional(),
        city: z.string().optional(),
        state: z.string().optional(),
        zip: z.string().optional(),
      }).optional(),
      message: z.string().optional(),
      poolType: z.string().optional(),
      poolSize: z.string().optional(),
      currentProvider: z.string().optional(),
      source: z.string().default('WEBSITE_FORM'),
      sourceDetail: z.string().optional(),
      // UTM parameters
      utmSource: z.string().optional(),
      utmMedium: z.string().optional(),
      utmCampaign: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      // TODO: Implement
      // 1. Look up business by slug
      // 2. Create lead
      // 3. Send notification to business owner
      return { success: true, id: 'new-lead-id' };
    }),

  // Create lead manually (from dashboard)
  create: tenantProcedure
    .input(z.object({
      email: z.string().email(),
      firstName: z.string().optional(),
      lastName: z.string().optional(),
      phone: z.string().optional(),
      address: z.object({
        street: z.string().optional(),
        city: z.string().optional(),
        state: z.string().optional(),
        zip: z.string().optional(),
      }).optional(),
      message: z.string().optional(),
      poolType: z.string().optional(),
      poolSize: z.string().optional(),
      source: z.string().default('MANUAL'),
      sourceDetail: z.string().optional(),
      assignedTo: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement
      return { id: 'new-lead-id' };
    }),

  // Update lead
  update: tenantProcedure
    .input(z.object({
      id: z.string(),
      firstName: z.string().optional(),
      lastName: z.string().optional(),
      phone: z.string().optional(),
      address: z.object({
        street: z.string().optional(),
        city: z.string().optional(),
        state: z.string().optional(),
        zip: z.string().optional(),
      }).optional(),
      message: z.string().optional(),
      poolType: z.string().optional(),
      poolSize: z.string().optional(),
      assignedTo: z.string().optional(),
      followUpAt: z.date().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement
      return { success: true };
    }),

  // Update lead status
  updateStatus: tenantProcedure
    .input(z.object({
      id: z.string(),
      status: z.enum(['NEW', 'CONTACTED', 'QUOTED', 'QUALIFIED', 'WON', 'LOST']),
      lostReason: z.string().optional(), // Required if status = LOST
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement
      return { success: true };
    }),

  // Add quote to lead
  addQuote: tenantProcedure
    .input(z.object({
      id: z.string(),
      quotedAmount: z.number(), // In cents
      notes: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Set quotedAmount, quotedAt, status = QUOTED
      return { success: true };
    }),

  // Convert lead to customer
  convert: tenantProcedure
    .input(z.object({
      id: z.string(),
      // Pool details for first pool
      pool: z.object({
        name: z.string().default('Main Pool'),
        type: z.enum(['INGROUND', 'ABOVE_GROUND', 'SPA', 'SALTWATER']),
        volume: z.number().optional(),
        serviceFrequency: z.enum(['WEEKLY', 'BIWEEKLY', 'MONTHLY']).default('WEEKLY'),
        serviceDay: z.enum(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY']).optional(),
      }).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement
      // 1. Create customer from lead data
      // 2. Create pool if provided
      // 3. Set lead status = WON, convertedAt = now
      return { customerId: 'new-customer-id', poolId: 'new-pool-id' };
    }),

  // Set follow-up reminder
  setFollowUp: tenantProcedure
    .input(z.object({
      id: z.string(),
      followUpAt: z.date(),
      assignedTo: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement
      return { success: true };
    }),

  // Get lead statistics
  stats: tenantProcedure
    .input(z.object({
      startDate: z.date().optional(),
      endDate: z.date().optional(),
    }).optional())
    .query(async ({ ctx, input }) => {
      // TODO: Calculate lead statistics
      return {
        total: 0,
        byStatus: {
          NEW: 0,
          CONTACTED: 0,
          QUOTED: 0,
          QUALIFIED: 0,
          WON: 0,
          LOST: 0,
        },
        bySource: {},
        conversionRate: 0,
        avgTimeToConvert: 0,
      };
    }),

  // Delete lead
  delete: tenantProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Hard delete (leads are not soft deleted)
      return { success: true };
    }),
});
