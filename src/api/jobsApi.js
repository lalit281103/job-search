import { apiConfig } from '../config/api';

function buildQueryParams(filters) {
  const { baseUrl, defaultParams, paramMap } = apiConfig;
  const isRemotive = baseUrl.includes('remotive.com');

  const params = new URLSearchParams();

  if (isRemotive) {
    params.set('limit', String(filters.limit ?? defaultParams.limit));
    if (filters.search?.trim()) params.set('search', filters.search.trim());
    if (filters.category?.trim()) params.set('category', filters.category.trim());
    if (filters.tag?.trim()) params.set('tag', filters.tag.trim());
  }

  return params.toString();
}

function normalizeJob(raw) {
  const published = raw.publication_date || raw.published_at || raw.created_at;
  const date = published ? new Date(published) : null;
  return {
    id: String(raw.id),
    title: raw.title || 'Untitled',
    company: raw.company_name || raw.company?.name || 'Company',
    companyLogo: raw.company_logo_url || raw.company_logo,
    location: raw.candidate_required_location || raw.location || 'Remote',
    jobType: raw.job_type || 'full-time',
    category: raw.category,
    postedDate: date,
    description: raw.description || '',
    url: raw.url || '#',
    salary: raw.salary,
    tags: Array.isArray(raw.tags) ? raw.tags : [],
  };
}

function filterJobs(jobs, filters) {
  let list = [...jobs];
  const loc = (filters.location || '').toLowerCase().trim();
  const jobType = (filters.jobType || '').toLowerCase().trim();

  if (loc) {
    list = list.filter((j) => (j.location || '').toLowerCase().includes(loc));
  }
  if (jobType) {
    list = list.filter((j) => (j.jobType || '').toLowerCase() === jobType);
  }
  return list;
}

export async function fetchJobs(filters = {}) {
  const { baseUrl, apiKey, endpoints } = apiConfig;
  const query = buildQueryParams(filters);
  const url = `${baseUrl}${endpoints.jobs}${query ? `?${query}` : ''}`;

  const headers = {};
  if (apiKey) headers['Authorization'] = `Bearer ${apiKey}`;

  try {
    const res = await fetch(url, { headers });
    if (!res.ok) throw new Error(`API error: ${res.status} ${res.statusText}`);

    const data = await res.json();
    const rawList = data.jobs ?? data.results ?? (Array.isArray(data) ? data : []);
    const normalized = rawList.map(normalizeJob);
    const filtered = filterJobs(normalized, filters);
    const total = data['total-job-count'] ?? data.count ?? filtered.length;

    return { jobs: filtered, total };
  } catch (err) {
    console.error('fetchJobs error:', err);
    return { jobs: [], total: 0, error: err.message };
  }
}

export async function fetchJobById(id) {
  const { jobs } = await fetchJobs({ limit: 100 });
  const job = jobs.find((j) => j.id === id);
  return job || null;
}
