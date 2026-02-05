import { Link, NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="header__logo">
          JobSearch
        </Link>
        <nav className="header__nav">
          <NavLink
            to="/"
            className={({ isActive }) => `header__link ${isActive ? 'header__link--active' : ''}`}
            end
          >
            Jobs
          </NavLink>
          <NavLink
            to="/saved"
            className={({ isActive }) => `header__link ${isActive ? 'header__link--active' : ''}`}
          >
            Saved Jobs
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
