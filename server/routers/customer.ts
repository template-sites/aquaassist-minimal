import { z } from 'zod';
import { router, tenantProcedure } from '../trpc';

export const customerRouter = router({
  // List all customers (pool owners)
  list: tenantProcedure
    .input(z.object({
      search: z.string().optional(),
      hasBalance: z.boolean().optional(),
      limit: z.number().min(1).max(100).default(50),
      cursor: z.string().optional(),
    }).optional())
    .query(async ({ ctx, input }) => {
      // TODO: Implement with Prisma
      // Include: pools count, last service date, balance due
      return { customers: [], nextCursor: null };
    }),

  // Get single customer with full details
  getById: tenantProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      // TODO: Implement
      // Include: pools, recent serviceVisits, invoices, balance
      return null;
    }),

  // Create new customer (pool owner)
  create: tenantProcedure
    .input(z.object({
      firstName: z.string(),
      lastName: z.string(),
      email: z.string().email(),
      phone: z.string().optional(),
      address: z.object({
        street: z.string(),
        city: z.string(),
        state: z.string(),
        zip: z.string(),
      }).optional(),
      notes: z.string().optional(),
      source: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement
      // Check for duplicate email in business
      return { id: 'new-customer-id' };
    }),

  // Update customer
  update: tenantProcedure
    .input(z.object({
      id: z.string(),
      firstName: z.string().optional(),
      lastName: z.string().optional(),
      email: z.string().email().optional(),
      phone: z.string().optional(),
      address: z.object({
        street: z.string(),
        city: z.string(),
        state: z.string(),
        zip: z.string(),
      }).optional(),
      notes: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement
      return { success: true };
    }),

  // Get customer balance (unpaid invoices)
  getBalance: tenantProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      // TODO: Sum of unpaid invoice totals
      return { balanceCents: 0, overdueCount: 0 };
    }),

  // Get customer service history
  serviceHistory: tenantProcedure
    .input(z.object({
      id: z.string(),
      limit: z.number().default(20),
    }))
    .query(async ({ ctx, input }) => {
      // TODO: Get all service visits across all pools
      return { visits: [] };
    }),

  // Soft delete customer
  archive: tenantProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Set deletedAt timestamp
      return { success: true };
    }),
});
