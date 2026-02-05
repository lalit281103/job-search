import { useState, useEffect, useCallback } from 'react';
import { fetchJobs } from '../api/jobsApi';
import { useSavedJobs } from '../hooks/useSavedJobs';
import Filters from '../components/Filters';
import JobList from '../components/JobList';

export default function JobListingPage() {
  const [jobs, setJobs] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    jobType: '',
    experience: '',
    limit: 20,
  });

  const { isSaved, toggleSaved } = useSavedJobs();

  const loadJobs = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await fetchJobs(filters);
    setJobs(result.jobs);
    setTotal(result.total);
    if (result.error) setError(result.error);
    setLoading(false);
  }, [filters]);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  const handleFiltersChange = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  return (
    <main className="page page--listing">
      <div className="page__container">
        <h1 className="page__title">Find your next role</h1>
        <Filters
          filters={filters}
          onFiltersChange={handleFiltersChange}
          loading={loading}
        />
        {!loading && !error && jobs.length > 0 && (
          <p className="page__count">
            {total} {total === 1 ? 'job' : 'jobs'} found
          </p>
        )}
        <JobList
          jobs={jobs}
          loading={loading}
          error={error}
          onSave={toggleSaved}
          isSaved={isSaved}
        />
      </div>
    </main>
  );
}
