const API_BASE_URL = import.meta.env.VITE_JOB_API_BASE_URL || 'https://remotive.com/api';
const API_KEY = import.meta.env.VITE_JOB_API_KEY || '';

export const apiConfig = {
  baseUrl: API_BASE_URL,
  apiKey: API_KEY,
  endpoints: {
    jobs: '/remote-jobs',
  },
  defaultParams: {
    limit: 20,
  },
  paramMap: {
    search: 'search',
    location: 'candidate_required_location',
    jobType: 'job_type',
    category: 'category',
  },
};

export default apiConfig;
