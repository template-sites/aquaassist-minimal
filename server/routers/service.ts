import { z } from 'zod';
import { router, tenantProcedure } from '../trpc';

export const serviceRouter = router({
  // List all service types
  list: tenantProcedure
    .input(z.object({
      category: z.enum(['MAINTENANCE', 'REPAIR', 'OPENING', 'CLOSING', 'ONE_TIME', 'CHEMICAL_ONLY']).optional(),
      isActive: z.boolean().optional(),
    }).optional())
    .query(async ({ ctx, input }) => {
      // TODO: Implement with Prisma
      return { services: [] };
    }),

  // Get single service type
  getById: tenantProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      // TODO: Implement
      return null;
    }),

  // Create new service type
  create: tenantProcedure
    .input(z.object({
      name: z.string(),
      description: z.string().optional(),
      durationMinutes: z.number().min(15).max(480).default(30),
      basePriceCents: z.number().min(0),
      category: z.enum(['MAINTENANCE', 'REPAIR', 'OPENING', 'CLOSING', 'ONE_TIME', 'CHEMICAL_ONLY']).default('MAINTENANCE'),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement
      return { id: 'new-service-id' };
    }),

  // Update service type
  update: tenantProcedure
    .input(z.object({
      id: z.string(),
      name: z.string().optional(),
      description: z.string().optional(),
      durationMinutes: z.number().min(15).max(480).optional(),
      basePriceCents: z.number().min(0).optional(),
      category: z.enum(['MAINTENANCE', 'REPAIR', 'OPENING', 'CLOSING', 'ONE_TIME', 'CHEMICAL_ONLY']).optional(),
      isActive: z.boolean().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement
      return { success: true };
    }),

  // Deactivate service type
  deactivate: tenantProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Set isActive = false
      return { success: true };
    }),
});
