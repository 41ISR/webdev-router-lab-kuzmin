import { NavLink, useNavigate } from 'react-router-dom';

const navLinkClass = ({ isActive }) => `nav-item${isActive ? ' active' : ''}`;

export default function Header() {
  const navigate = useNavigate();

  function handleSearchKeyDown(event) {
    if (event.key !== 'Enter') return;

    const query = event.currentTarget.value.trim();
    if (!query) return;

    navigate(`/search?q=${encodeURIComponent(query)}`);
    event.currentTarget.value = '';
  }

  return (
    <header className="header">
      <div className="header-inner">
        <NavLink to="/" className="logo">
          <span className="logo-icon">▶</span>
          <span>MovieBox</span>
        </NavLink>

        <nav className="nav">
          <NavLink to="/" end className={navLinkClass}>Главная</NavLink>
          <NavLink to="/movies" className={navLinkClass}>Фильмы</NavLink>
          <NavLink to="/about" className={navLinkClass}>О проекте</NavLink>
        </nav>

        <div className="search">
          <span className="search-icon">⌕</span>
          <input
            type="text"
            placeholder="Поиск фильмов"
            onKeyDown={handleSearchKeyDown}
          />
        </div>
      </div>
    </header>
  );
}
