import { Router } from 'express';

import jobsRouter from './jobs/index.js';
import { jobsDocs } from './jobs/jobs.doc/index.js';

const router = Router().use('/jobs', jobsRouter);

const docs = {
  ...jobsDocs,
};

export { docs, router };
