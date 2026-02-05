import JobCard from './JobCard';
import LoadingSpinner from './LoadingSpinner';
import EmptyState from './EmptyState';

export default function JobList({
  jobs,
  loading,
  error,
  onSave,
  isSaved,
  emptyTitle = 'No jobs found',
  emptyMessage = 'Try adjusting your search or filters.',
}) {
  if (loading) {
    return (
      <div className="job-list job-list--loading">
        <LoadingSpinner />
        <p className="job-list__message">Loading jobs…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="job-list job-list--error">
        <EmptyState
          title="Something went wrong"
          message={error}
          icon="error"
        />
      </div>
    );
  }

  if (!jobs?.length) {
    return (
      <div className="job-list job-list--empty">
        <EmptyState
          title={emptyTitle}
          message={emptyMessage}
          icon="search"
        />
      </div>
    );
  }

  return (
    <ul className="job-list">
      {jobs.map((job) => (
        <li key={job.id} className="job-list__item">
          <JobCard
            job={job}
            onSave={onSave}
            isSaved={isSaved ? isSaved(job.id) : false}
          />
        </li>
      ))}
    </ul>
  );
}
