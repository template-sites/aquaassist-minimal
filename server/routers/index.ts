import { router } from '../trpc';
import { poolRouter } from './pool';
import { customerRouter } from './customer';
import { serviceRouter } from './service';
import { serviceVisitRouter } from './serviceVisit';
import { serviceLogRouter } from './serviceLog';
import { routeRouter } from './route';
import { technicianRouter } from './technician';
import { invoiceRouter } from './invoice';
import { leadRouter } from './lead';
import { siteRouter } from './site';

export const appRouter = router({
  pool: poolRouter,
  customer: customerRouter,
  service: serviceRouter,
  serviceVisit: serviceVisitRouter,
  serviceLog: serviceLogRouter,
  route: routeRouter,
  technician: technicianRouter,
  invoice: invoiceRouter,
  lead: leadRouter,
  site: siteRouter,
});

export type AppRouter = typeof appRouter;
