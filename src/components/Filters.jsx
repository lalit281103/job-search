import { useState } from 'react';

const JOB_TYPES = [
  { value: '', label: 'All types' },
  { value: 'full-time', label: 'Full-time' },
  { value: 'part-time', label: 'Part-time' },
  { value: 'contract', label: 'Contract' },
  { value: 'freelance', label: 'Freelance' },
];

const EXPERIENCE_OPTIONS = [
  { value: '', label: 'Any experience' },
  { value: 'entry', label: 'Entry level' },
  { value: 'mid', label: 'Mid level' },
  { value: 'senior', label: 'Senior level' },
];

export default function Filters({ filters, onFiltersChange, loading }) {
  const [search, setSearch] = useState(filters.search ?? '');
  const [location, setLocation] = useState(filters.location ?? '');
  const [jobType, setJobType] = useState(filters.jobType ?? '');
  const [experience, setExperience] = useState(filters.experience ?? '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onFiltersChange({ search, location, jobType, experience });
  };

  const handleClear = () => {
    setSearch('');
    setLocation('');
    setJobType('');
    setExperience('');
    onFiltersChange({ search: '', location: '', jobType: '', experience: '' });
  };

  return (
    <form className="filters" onSubmit={handleSubmit}>
      <div className="filters__row filters__row--search">
        <input
          type="search"
          className="filters__input filters__input--search"
          placeholder="Job title or keyword"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search jobs"
        />
        <input
          type="text"
          className="filters__input filters__input--location"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          aria-label="Location"
        />
        <select
          className="filters__select"
          value={jobType}
          onChange={(e) => setJobType(e.target.value)}
          aria-label="Job type"
        >
          {JOB_TYPES.map((opt) => (
            <option key={opt.value || 'all'} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <select
          className="filters__select"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          aria-label="Experience level"
        >
          {EXPERIENCE_OPTIONS.map((opt) => (
            <option key={opt.value || 'any'} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <div className="filters__actions">
          <button type="submit" className="filters__btn filters__btn--primary" disabled={loading}>
            {loading ? 'Searching…' : 'Search'}
          </button>
          <button type="button" className="filters__btn filters__btn--secondary" onClick={handleClear}>
            Clear
          </button>
        </div>
      </div>
    </form>
  );
}
