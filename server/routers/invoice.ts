import { z } from 'zod';
import { router, tenantProcedure, publicProcedure } from '../trpc';

export const invoiceRouter = router({
  // List invoices with filters
  list: tenantProcedure
    .input(z.object({
      customerId: z.string().optional(),
      status: z.enum(['DRAFT', 'SENT', 'VIEWED', 'PAID', 'OVERDUE', 'CANCELLED']).optional(),
      startDate: z.date().optional(),
      endDate: z.date().optional(),
      limit: z.number().min(1).max(100).default(50),
      cursor: z.string().optional(),
    }).optional())
    .query(async ({ ctx, input }) => {
      // TODO: Implement with Prisma
      // Include: customer
      return { invoices: [], nextCursor: null };
    }),

  // Get overdue invoices
  overdue: tenantProcedure
    .query(async ({ ctx }) => {
      // TODO: Get invoices where status = SENT and dueDate < now
      return { invoices: [], totalOverdueCents: 0 };
    }),

  // Get single invoice
  getById: tenantProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      // TODO: Implement
      // Include: customer, line items, serviceVisits
      return null;
    }),

  // Get invoice by reference (for customer view)
  getByReference: publicProcedure
    .input(z.object({ reference: z.string() }))
    .query(async ({ input }) => {
      // TODO: Implement - public endpoint for customer viewing
      // Mark as VIEWED if first time
      return null;
    }),

  // Generate invoice for a customer/period
  generate: tenantProcedure
    .input(z.object({
      customerId: z.string(),
      periodStart: z.date(),
      periodEnd: z.date(),
      includeVisitIds: z.array(z.string()).optional(), // Specific visits, or auto-detect
      taxRate: z.number().default(0), // 0.0825 for 8.25%
      notes: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement
      // 1. Get completed visits for customer in period
      // 2. Calculate line items from visits
      // 3. Calculate subtotal, tax, total
      // 4. Generate reference (INV-2024-XXXX)
      // 5. Create invoice
      return { id: 'new-invoice-id', reference: 'INV-2024-001234' };
    }),

  // Bulk generate invoices for all customers
  bulkGenerate: tenantProcedure
    .input(z.object({
      periodStart: z.date(),
      periodEnd: z.date(),
      taxRate: z.number().default(0),
      customerIds: z.array(z.string()).optional(), // Specific customers, or all
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Generate invoices for all customers with uninvoiced visits
      return { created: 0, invoiceIds: [] };
    }),

  // Update invoice (add items, adjust, etc.)
  update: tenantProcedure
    .input(z.object({
      id: z.string(),
      lineItems: z.array(z.object({
        description: z.string(),
        quantity: z.number(),
        unitCents: z.number(),
        totalCents: z.number(),
        visitId: z.string().optional(),
      })).optional(),
      taxRate: z.number().optional(),
      discountCents: z.number().optional(),
      notes: z.string().optional(),
      dueDate: z.date().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement
      // Recalculate totals if line items changed
      return { success: true };
    }),

  // Add line item to invoice
  addLineItem: tenantProcedure
    .input(z.object({
      invoiceId: z.string(),
      description: z.string(),
      quantity: z.number().default(1),
      unitCents: z.number(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Add to lineItems JSON, recalculate totals
      return { success: true };
    }),

  // Send invoice to customer
  send: tenantProcedure
    .input(z.object({
      id: z.string(),
      email: z.string().email().optional(), // Override customer email
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement
      // 1. Generate invoice PDF
      // 2. Send via @saas-os/messaging
      // 3. Update status = SENT, sentAt = now
      return { success: true, emailedTo: '' };
    }),

  // Bulk send invoices
  bulkSend: tenantProcedure
    .input(z.object({
      invoiceIds: z.array(z.string()),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Send each invoice
      return { sent: 0, failed: 0 };
    }),

  // Mark invoice as paid
  markPaid: tenantProcedure
    .input(z.object({
      id: z.string(),
      paymentMethod: z.enum(['CARD', 'ACH', 'CHECK', 'CASH']).default('CARD'),
      paidAt: z.date().optional(),
      notes: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Set status = PAID, paidAt, paymentMethod
      return { success: true };
    }),

  // Cancel invoice
  cancel: tenantProcedure
    .input(z.object({
      id: z.string(),
      reason: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Set status = CANCELLED
      return { success: true };
    }),

  // Process payment (Stripe)
  processPayment: publicProcedure
    .input(z.object({
      invoiceId: z.string(),
      paymentMethodId: z.string(),
    }))
    .mutation(async ({ input }) => {
      // TODO: Process payment via Stripe
      return { success: true, paymentIntentId: '' };
    }),

  // Create payment link
  createPaymentLink: tenantProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Create Stripe payment link
      return { url: '' };
    }),

  // Get invoice stats
  stats: tenantProcedure
    .input(z.object({
      startDate: z.date(),
      endDate: z.date(),
    }))
    .query(async ({ ctx, input }) => {
      // TODO: Calculate invoice statistics
      return {
        totalInvoiced: 0,
        totalPaid: 0,
        totalOutstanding: 0,
        totalOverdue: 0,
        invoiceCount: 0,
        avgInvoiceAmount: 0,
      };
    }),

  // Download invoice as PDF
  downloadPdf: tenantProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      // TODO: Generate and return PDF
      return { url: '', expiresAt: new Date() };
    }),
});
