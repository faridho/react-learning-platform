import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Atom, CheckCircle2, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { CATEGORIES, TOPICS } from '../data/topics';

function getSystemScheme() {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredScheme() {
  try {
    const val = localStorage.getItem('color-scheme');
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

export default function Layout({ completedIds, children }) {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [storedScheme, setStoredScheme] = useState(getStoredScheme);
  const [systemScheme, setSystemScheme] = useState(getSystemScheme);

  const renderedScheme = storedScheme ?? systemScheme;

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onMediaChange = (e) => setSystemScheme(e.matches ? 'dark' : 'light');
    media.addEventListener('change', onMediaChange);

    const onStorage = (e) => {
      if (e.key === 'color-scheme') {
        setStoredScheme(e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : null);
      }
    };
    window.addEventListener('storage', onStorage);

    return () => {
      media.removeEventListener('change', onMediaChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  useEffect(() => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.content = storedScheme ?? 'light dark';
    }
  }, [storedScheme]);

  const toggleTheme = () => {
    const target = renderedScheme === 'dark' ? 'light' : 'dark';
    const currentSys = getSystemScheme();
    if (target === currentSys) {
      try {
        localStorage.removeItem('color-scheme');
      } catch {}
      setStoredScheme(null);
    } else {
      try {
        localStorage.setItem('color-scheme', target);
      } catch {}
      setStoredScheme(target);
    }
  };

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TOPICS;
    return TOPICS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q) ||
        String(t.num).includes(q)
    );
  }, [query]);

  const progressPct = Math.round((completedIds.length / TOPICS.length) * 100);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-left">
          <button
            type="button"
            className="menu-btn"
            aria-label={sidebarOpen ? 'Tutup menu materi' : 'Buka menu materi'}
            onClick={() => setSidebarOpen((prev) => !prev)}
          >
            {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          <Link to="/" className="brand-link">
            <span className="brand-logo" aria-hidden="true">
              <Atom size={19} />
            </span>
            <span>ReactLab ID</span>
          </Link>
        </div>

        <div className="header-right">
          <div className="progress-pill" title="Progres belajar kamu">
            <span>
              {completedIds.length}/{TOPICS.length} Selesai
            </span>
            <div className="progress-bar-mini" aria-hidden="true">
              <div className="progress-bar-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={renderedScheme === 'dark' ? 'Ubah ke tema terang' : 'Ubah ke tema gelap'}
          >
            {renderedScheme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            <span>{renderedScheme === 'dark' ? 'Terang' : 'Gelap'}</span>
          </button>
        </div>
      </header>

      <div
        className={`sidebar-backdrop ${sidebarOpen ? 'is-open' : ''}`}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      <aside className={`app-sidebar ${sidebarOpen ? 'is-open' : ''}`} aria-label="Daftar Materi React">
        <div className="sidebar-search">
          <div className="search-input-wrap">
            <Search size={15} className="search-icon" />
            <input
              type="search"
              className="search-input"
              placeholder={`Cari ${TOPICS.length} materi React...`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Cari materi React"
            />
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-group">
            <NavLink to="/" end className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <span className="nav-item-left">
                <span className="nav-num">00</span>
                <span className="nav-label">Beranda Kurikulum</span>
              </span>
            </NavLink>
          </div>

          {CATEGORIES.map((cat) => {
            const items = filteredTopics.filter((t) => t.category === cat.id);
            if (items.length === 0) return null;
            return (
              <div key={cat.id} className="nav-group">
                <div className="nav-group-title">{cat.label}</div>
                {items.map((topic) => {
                  const isDone = completedIds.includes(topic.id);
                  return (
                    <NavLink
                      key={topic.id}
                      to={`/materi/${topic.id}`}
                      className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                      <span className="nav-item-left">
                        <span className="nav-num">{String(topic.num).padStart(2, '0')}</span>
                        <span className="nav-label">{topic.title.replace(/^React /, '')}</span>
                      </span>
                      {isDone && <CheckCircle2 size={14} className="nav-done-icon" aria-label="Selesai" />}
                    </NavLink>
                  );
                })}
              </div>
            );
          })}
        </nav>
      </aside>

      <main className="app-main">{children}</main>
    </div>
  );
}
