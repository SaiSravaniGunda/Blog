import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Technology', to: '/category/Technology' },
  { label: 'Design', to: '/category/Design' },
  { label: 'Insights', to: '/category/Insights' },
];

const Navbar = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    navigate(`/search?tag=${encodeURIComponent(query.trim())}`);
    setQuery("");
  };

  return (
    <header className="sticky top-0 z-20 border-b border-white/5 bg-black/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-0">
        <Link to="/" className="text-xl font-bold text-orange-400 transition hover:text-orange-300">
          BlazeBlog
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                [
                  'transition-colors hover:text-orange-400',
                  isActive ? 'text-orange-400' : 'text-gray-300',
                ].join(' ')
              }
            >
              {item.label}
            </NavLink>
          ))}

          {/* 🔥 Search Bar */}
          <form onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search tags..."
              className="rounded-lg bg-black/40 px-3 py-1.5 text-sm text-gray-200 border border-white/10 focus:border-orange-400 outline-none"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </form>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
