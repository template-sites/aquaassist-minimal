import { initTRPC, TRPCError } from '@trpc/server';
import { type Session } from 'next-auth';

// Context type
interface Context {
  session: Session | null;
}

// Extended context with businessId
interface TenantContext extends Context {
  session: Session & { businessId: string };
  businessId: string;
}

// Initialize tRPC
const t = initTRPC.context<Context>().create();

export const router = t.router;
export const publicProcedure = t.procedure;

// Protected procedure - requires authentication
export const protectedProcedure = t.procedure.use(async ({ ctx, next }) => {
  if (!ctx.session || !ctx.session.user) {
    throw new TRPCError({ code: 'UNAUTHORIZED', message: 'Not authenticated' });
  }
  return next({
    ctx: {
      session: ctx.session,
    },
  });
});

// Tenant procedure - requires authentication AND business context
export const tenantProcedure = protectedProcedure.use(async ({ ctx, next }) => {
  // In a real app, businessId comes from session or URL
  const businessId = (ctx.session as any).businessId;

  if (!businessId) {
    throw new TRPCError({
      code: 'FORBIDDEN',
      message: 'No business selected. Please select a business first.'
    });
  }

  return next({
    ctx: {
      session: ctx.session,
      businessId,
    } as TenantContext,
  });
});
