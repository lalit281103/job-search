import { useMemo } from 'react';
import { useSavedJobs } from '../hooks/useSavedJobs';
import JobList from '../components/JobList';

function normalizeSavedJob(item) {
  if (!item || typeof item !== 'object') return null;
  const job = { ...item };
  if (job.postedDate && typeof job.postedDate === 'string') {
    job.postedDate = new Date(job.postedDate);
  }
  return job;
}

export default function SavedJobsPage() {
  const { savedJobsList, isSaved, toggleSaved } = useSavedJobs();
  const jobs = useMemo(
    () => savedJobsList.map(normalizeSavedJob).filter(Boolean),
    [savedJobsList]
  );
  const loading = false;

  return (
    <main className="page page--saved">
      <div className="page__container">
        <h1 className="page__title">Saved Jobs</h1>
        <JobList
          jobs={jobs}
          loading={loading}
          error={null}
          onSave={toggleSaved}
          isSaved={isSaved}
          emptyTitle="No saved jobs"
          emptyMessage="Save jobs from the listing to see them here."
        />
      </div>
    </main>
  );
}
