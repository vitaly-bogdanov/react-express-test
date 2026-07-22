import { createOneJobsDoc } from './create-one.jobs.doc.js';
import { deleteOneJobsDoc } from './delete-one.jobs.doc.js';
import { getListJobsDoc } from './get-list.jobs.doc.js';
import { getOneJobsDoc } from './get-one.jobs.doc.js';

export const jobsDocs = {
  '/api/jobs': {
    ...createOneJobsDoc['/api/jobs'],
    ...getListJobsDoc['/api/jobs'],
  },
  '/api/jobs/{id}': {
    ...getOneJobsDoc['/api/jobs/{id}'],
    ...deleteOneJobsDoc['/api/jobs/{id}'],
  },
};
