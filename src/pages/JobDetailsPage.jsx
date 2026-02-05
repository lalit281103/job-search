import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchJobById } from '../api/jobsApi';
import { useSavedJobs } from '../hooks/useSavedJobs';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

function formatJobType(type) {
  if (!type) return 'Full-time';
  const t = String(type).toLowerCase();
  if (t === 'full-time' || t === 'full time') return 'Full-time';
  if (t === 'part-time' || t === 'part time') return 'Part-time';
  if (t === 'contract' || t === 'freelance') return 'Contract';
  return type.charAt(0).toUpperCase() + type.slice(1);
}

function formatDate(date) {
  if (!date || !(date instanceof Date)) return '';
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function JobDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isSaved, toggleSaved } = useSavedJobs();

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchJobById(id)
      .then((data) => {
        if (!cancelled) {
          setJob(data);
          if (!data) setError('Job not found');
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [id]);

  if (loading) {
    return (
      <main className="page page--details">
        <div className="page__container page__container--narrow">
          <LoadingSpinner />
          <p className="job-list__message">Loading job…</p>
        </div>
      </main>
    );
  }

  if (error || !job) {
    return (
      <main className="page page--details">
        <div className="page__container page__container--narrow">
          <EmptyState title="Job not found" message={error || 'This job may have been removed.'} icon="error" />
          <button type="button" className="btn btn--primary" onClick={() => navigate('/')}>
            Back to jobs
          </button>
        </div>
      </main>
    );
  }

  const saved = isSaved(job.id);

  return (
    <main className="page page--details">
      <div className="page__container page__container--narrow">
        <button type="button" className="details__back" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <article className="details">
          <header className="details__header">
            <div className="details__company-row">
              {job.companyLogo && (
                <img
                  src={job.companyLogo}
                  alt=""
                  className="details__logo"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              )}
              <div>
                <h1 className="details__title">{job.title}</h1>
                <p className="details__company">{job.company}</p>
              </div>
            </div>
            <div className="details__meta">
              <span>{job.location || 'Remote'}</span>
              <span>·</span>
              <span>{formatJobType(job.jobType)}</span>
              {job.postedDate && (
                <>
                  <span>·</span>
                  <span>Posted {formatDate(job.postedDate)}</span>
                </>
              )}
            </div>
            {job.salary && (
              <p className="details__salary">{job.salary}</p>
            )}
            <div className="details__actions">
              <a
                href={job.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                Apply
              </a>
              <button
                type="button"
                className={`btn btn--secondary ${saved ? 'btn--saved' : ''}`}
                onClick={() => toggleSaved(job)}
              >
                {saved ? 'Saved' : 'Save job'}
              </button>
            </div>
          </header>

          {job.tags?.length > 0 && (
            <section className="details__section">
              <h2 className="details__section-title">Skills</h2>
              <ul className="details__tags">
                {job.tags.map((tag) => (
                  <li key={tag} className="details__tag">{tag}</li>
                ))}
              </ul>
            </section>
          )}

          <section className="details__section">
            <h2 className="details__section-title">About the role</h2>
            <div
              className="details__description"
              dangerouslySetInnerHTML={{
                __html: job.description
                  ? job.description.replace(/\n/g, '<br />')
                  : 'No description available.',
              }}
            />
          </section>
        </article>
      </div>
    </main>
  );
}
