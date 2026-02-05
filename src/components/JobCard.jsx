import { Link } from 'react-router-dom';

function formatDate(date) {
  if (!date || !(date instanceof Date)) return '';
  const now = new Date();
  const diff = now - date;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  return date.toLocaleDateString();
}

function formatJobType(type) {
  if (!type) return 'Full-time';
  const t = String(type).toLowerCase();
  if (t === 'full-time' || t === 'full time') return 'Full-time';
  if (t === 'part-time' || t === 'part time') return 'Part-time';
  if (t === 'contract' || t === 'freelance') return 'Contract';
  return type.charAt(0).toUpperCase() + type.slice(1);
}

export default function JobCard({ job, onSave, isSaved }) {
  const posted = job.postedDate ? formatDate(job.postedDate) : '';

  return (
    <article className="job-card">
      <Link to={`/job/${job.id}`} className="job-card__link">
        <div className="job-card__main">
          {job.companyLogo && (
            <img
              src={job.companyLogo}
              alt=""
              className="job-card__logo"
              loading="lazy"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          )}
          <div className="job-card__body">
            <h2 className="job-card__title">{job.title}</h2>
            <p className="job-card__company">{job.company}</p>
            <div className="job-card__meta">
              <span className="job-card__location">{job.location || 'Remote'}</span>
              <span className="job-card__dot">·</span>
              <span className="job-card__type">{formatJobType(job.jobType)}</span>
              {posted && (
                <>
                  <span className="job-card__dot">·</span>
                  <span className="job-card__date">{posted}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </Link>
      {onSave && (
        <button
          type="button"
          className={`job-card__save ${isSaved ? 'job-card__save--saved' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            onSave(job);
          }}
          aria-label={isSaved ? 'Unsave job' : 'Save job'}
        >
          {isSaved ? 'Saved' : 'Save'}
        </button>
      )}
    </article>
  );
}
