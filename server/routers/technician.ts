import { z } from 'zod';
import { router, tenantProcedure } from '../trpc';

export const technicianRouter = router({
  // List all technicians
  list: tenantProcedure
    .input(z.object({
      isActive: z.boolean().optional(),
    }).optional())
    .query(async ({ ctx, input }) => {
      // TODO: Implement with Prisma
      // Include: today's visit count, total pools assigned
      return { technicians: [] };
    }),

  // Get single technician
  getById: tenantProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      // TODO: Implement
      // Include: stats, certifications, recent routes
      return null;
    }),

  // Create new technician
  create: tenantProcedure
    .input(z.object({
      name: z.string(),
      phone: z.string().optional(),
      email: z.string().email().optional(),
      cpoCertified: z.boolean().default(false),
      cpoExpiration: z.date().optional(),
      afoCertified: z.boolean().default(false),
      afoExpiration: z.date().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement
      return { id: 'new-tech-id' };
    }),

  // Update technician
  update: tenantProcedure
    .input(z.object({
      id: z.string(),
      name: z.string().optional(),
      phone: z.string().optional(),
      email: z.string().email().optional(),
      photoUrl: z.string().optional(),
      cpoCertified: z.boolean().optional(),
      cpoExpiration: z.date().optional(),
      afoCertified: z.boolean().optional(),
      afoExpiration: z.date().optional(),
      isActive: z.boolean().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement
      return { success: true };
    }),

  // Update technician location (from mobile app)
  updateLocation: tenantProcedure
    .input(z.object({
      id: z.string(),
      latitude: z.number(),
      longitude: z.number(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Update lastLatitude, lastLongitude, lastLocationAt
      return { success: true };
    }),

  // Get technician's schedule for a date range
  schedule: tenantProcedure
    .input(z.object({
      id: z.string(),
      startDate: z.date(),
      endDate: z.date(),
    }))
    .query(async ({ ctx, input }) => {
      // TODO: Get all visits for this tech in date range
      return { visits: [] };
    }),

  // Get technician's current location
  location: tenantProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      // TODO: Return last known location
      return {
        latitude: null,
        longitude: null,
        lastUpdated: null,
      };
    }),

  // Get all technician locations (dispatch view)
  allLocations: tenantProcedure
    .query(async ({ ctx }) => {
      // TODO: Return all active tech locations
      return { locations: [] };
    }),

  // Get technician performance stats
  performance: tenantProcedure
    .input(z.object({
      id: z.string(),
      startDate: z.date(),
      endDate: z.date(),
    }))
    .query(async ({ ctx, input }) => {
      // TODO: Calculate performance metrics
      return {
        totalVisits: 0,
        completedVisits: 0,
        skippedVisits: 0,
        avgTimePerVisit: 0,
        totalMiles: 0,
        avgRating: null,
      };
    }),

  // Deactivate technician
  deactivate: tenantProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Set isActive = false
      // Also need to reassign any future visits
      return { success: true };
    }),

  // Link technician to user account (for login)
  linkToUser: tenantProcedure
    .input(z.object({
      technicianId: z.string(),
      userId: z.string(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Set userId on technician
      return { success: true };
    }),
});
