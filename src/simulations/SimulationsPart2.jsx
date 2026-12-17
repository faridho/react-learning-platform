import { lazy, Suspense, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import moduleStyles from './DemoButton.module.css';

export function FormsSim() {
  const [name, setName] = useState('');

  return (
    <div className="sim-stack">
      <div>
        <label className="sim-label" htmlFor="form-name">Controlled Input (value + onChange)</label>
        <input
          id="form-name"
          className="sim-input"
          style={{ width: '100%', maxWidth: 340 }}
          placeholder="Ketik nama kamu..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="sim-output">
        <div>Nilai state <code>name</code>: <strong>{name ? `"${name}"` : '"" (kosong)'}</strong></div>
        <div>Panjang karakter: <strong>{name.length}</strong></div>
      </div>
    </div>
  );
}

export function FormsSubmitSim() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setStatus({ ok: false, msg: 'Masukkan alamat email yang valid (mengandung @).' });
      return;
    }
    setStatus({ ok: true, msg: `Formulir terkirim tanpa reload! Email: ${email}` });
  };

  return (
    <div className="sim-stack">
      <form onSubmit={handleSubmit} className="sim-row">
        <input
          type="text"
          className="sim-input"
          placeholder="nama@contoh.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit" className="sim-btn sim-btn-primary">Kirim (onSubmit)</button>
      </form>
      {status && (
        <div
          className="sim-output"
          style={{
            borderColor: status.ok ? 'var(--success)' : 'var(--danger)',
            color: status.ok ? 'var(--success)' : 'var(--danger)',
          }}
        >
          {status.msg}
        </div>
      )}
    </div>
  );
}

export function TextareaSim() {
  const [bio, setBio] = useState('Belajar React itu seru karena komponennya mudah digunakan ulang.');
  const wordCount = bio.trim() ? bio.trim().split(/\s+/).length : 0;

  return (
    <div className="sim-stack">
      <div>
        <label className="sim-label" htmlFor="sim-bio">Controlled &lt;textarea&gt;</label>
        <textarea
          id="sim-bio"
          rows={3}
          className="sim-textarea"
          style={{ width: '100%' }}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />
      </div>
      <div className="sim-output sim-row" style={{ justifyContent: 'space-between' }}>
        <span>Jumlah kata: <strong>{wordCount}</strong></span>
        <span>Jumlah karakter: <strong>{bio.length}</strong></span>
      </div>
    </div>
  );
}

export function SelectSim() {
  const [framework, setFramework] = useState('react');

  const descriptions = {
    react: 'React: Library UI deklaratif berbasis komponen dari Meta.',
    nextjs: 'Next.js: Framework full-stack React dengan SSR & App Router.',
    remix: 'Remix: Framework React yang fokus pada standar web & nested routing.',
  };

  return (
    <div className="sim-stack">
      <div>
        <label className="sim-label" htmlFor="sim-select">Pilih Teknologi</label>
        <select
          id="sim-select"
          className="sim-select"
          value={framework}
          onChange={(e) => setFramework(e.target.value)}
        >
          <option value="react">React</option>
          <option value="nextjs">Next.js</option>
          <option value="remix">Remix</option>
        </select>
      </div>
      <div className="sim-output">
        <div>Value terpilih: <code>"{framework}"</code></div>
        <div style={{ marginTop: 4, color: 'var(--text-secondary)' }}>{descriptions[framework]}</div>
      </div>
    </div>
  );
}

export function MultipleInputsSim() {
  const [form, setForm] = useState({
    nama: 'Andi Pratama',
    kota: 'Bandung',
    peran: 'Frontend Developer',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="sim-stack">
      <div className="sim-row">
        <div style={{ flex: '1 1 160px' }}>
          <label className="sim-label" htmlFor="mi-nama">name="nama"</label>
          <input id="mi-nama" name="nama" className="sim-input" style={{ width: '100%' }} value={form.nama} onChange={handleChange} />
        </div>
        <div style={{ flex: '1 1 160px' }}>
          <label className="sim-label" htmlFor="mi-kota">name="kota"</label>
          <input id="mi-kota" name="kota" className="sim-input" style={{ width: '100%' }} value={form.kota} onChange={handleChange} />
        </div>
        <div style={{ flex: '1 1 160px' }}>
          <label className="sim-label" htmlFor="mi-peran">name="peran"</label>
          <input id="mi-peran" name="peran" className="sim-input" style={{ width: '100%' }} value={form.peran} onChange={handleChange} />
        </div>
      </div>
      <div className="sim-output" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
        {JSON.stringify(form)}
      </div>
    </div>
  );
}

export function CheckboxSim() {
  const [agree, setAgree] = useState(true);
  const [skills, setSkills] = useState(['JSX', 'Props']);
  const options = ['JSX', 'Props', 'Hooks', 'Router'];

  const toggleSkill = (skill) => {
    setSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  return (
    <div className="sim-stack">
      <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
        <span>Single Checkbox — Setuju syarat & ketentuan (<code>{String(agree)}</code>)</span>
      </label>

      <div>
        <div className="sim-label">Multi-Checkbox (Array State):</div>
        <div className="sim-row">
          {options.map((opt) => (
            <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={skills.includes(opt)}
                onChange={() => toggleSkill(opt)}
              />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="sim-output">
        Dipilih: <code>{JSON.stringify(skills)}</code>
      </div>
    </div>
  );
}

export function RadioSim() {
  const [plan, setPlan] = useState('pro');
  const plans = [
    { id: 'free', label: 'Gratis (Rp 0/bln)' },
    { id: 'pro', label: 'Pro (Rp 99.000/bln)' },
    { id: 'team', label: 'Tim (Rp 299.000/bln)' },
  ];

  return (
    <div className="sim-stack">
      <div className="sim-row">
        {plans.map((p) => (
          <label key={p.id} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
            <input
              type="radio"
              name="sim-plan"
              value={p.id}
              checked={plan === p.id}
              onChange={(e) => setPlan(e.target.value)}
            />
            <span>{p.label}</span>
          </label>
        ))}
      </div>
      <div className="sim-output">
        Paket aktif: <strong>{plan.toUpperCase()}</strong>
      </div>
    </div>
  );
}

export function PortalsSim() {
  const [open, setOpen] = useState(false);
  const [parentClicks, setParentClicks] = useState(0);

  return (
    <div
      className="sim-stack"
      onClick={() => setParentClicks((c) => c + 1)}
      style={{ position: 'relative' }}
    >
      <div className="sim-row">
        <button
          type="button"
          className="sim-btn sim-btn-primary"
          onClick={(e) => {
            e.stopPropagation();
            setOpen(true);
          }}
        >
          Buka Modal via createPortal
        </button>
        <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
          Klik parent tercatat: <strong>{parentClicks}x</strong>
        </span>
      </div>

      <div className="sim-output">
        Klik tombol di dalam modal nanti juga akan memicu event bubbling ke kotak induk ini!
      </div>

      {open &&
        createPortal(
          <div
            onClick={() => setOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 100,
              background: 'rgba(15, 23, 42, 0.6)',
              display: 'grid',
              placeItems: 'center',
              padding: '1rem',
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                background: 'var(--bg-surface)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-strong)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.5rem',
                maxWidth: 420,
                width: '100%',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <span className="sim-pill">Dirender di document.body</span>
              <h3 style={{ margin: '0.65rem 0 0.4rem' }}>Modal Portal Aktif</h3>
              <p style={{ margin: '0 0 1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Elemen ini berada di luar DOM parent simulasi, langsung di dalam <code>&lt;body&gt;</code>.
              </p>
              <button type="button" className="sim-btn sim-btn-primary" onClick={() => setOpen(false)}>
                Tutup Modal
              </button>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

function createDelayedLazy(delayMs) {
  return lazy(
    () =>
      new Promise((resolve) => {
        setTimeout(() => {
          resolve(import('./LazyDemoCard'));
        }, delayMs);
      })
  );
}

export function SuspenseSim() {
  const [LazyComp, setLazyComp] = useState(null);
  const [loadedAt, setLoadedAt] = useState('');

  const triggerLoad = () => {
    setLoadedAt(new Date().toLocaleTimeString('id-ID'));
    setLazyComp(() => createDelayedLazy(900));
  };

  return (
    <div className="sim-stack">
      <div className="sim-row">
        <button type="button" className="sim-btn sim-btn-primary" onClick={triggerLoad}>
          {LazyComp ? 'Muat Ulang Lazy Component (900ms)' : 'Muat Lazy Component'}
        </button>
        {LazyComp && (
          <button type="button" className="sim-btn" onClick={() => setLazyComp(null)}>
            Reset
          </button>
        )}
      </div>

      {LazyComp ? (
        <Suspense
          fallback={
            <div className="sim-output" style={{ color: 'var(--accent)', fontWeight: 600 }}>
              ⏳ Memuat komponen secara asinkron (Suspense fallback)...
            </div>
          }
        >
          <LazyComp loadedAt={loadedAt} />
        </Suspense>
      ) : (
        <div className="sim-output" style={{ color: 'var(--text-muted)' }}>
          Klik tombol di atas untuk menguji <code>&lt;Suspense fallback=...&gt;</code>.
        </div>
      )}
    </div>
  );
}

export function CssStylingSim() {
  const [bg, setBg] = useState('#0284c7');
  const [padding, setPadding] = useState(16);
  const [radius, setRadius] = useState(10);

  return (
    <div className="sim-stack">
      <div className="sim-row">
        <div>
          <label className="sim-label" htmlFor="css-bg">backgroundColor</label>
          <input id="css-bg" type="color" value={bg} onChange={(e) => setBg(e.target.value)} />
        </div>
        <div>
          <label className="sim-label" htmlFor="css-pad">padding: {padding}px</label>
          <input id="css-pad" type="range" min={8} max={32} value={padding} onChange={(e) => setPadding(Number(e.target.value))} />
        </div>
        <div>
          <label className="sim-label" htmlFor="css-rad">borderRadius: {radius}px</label>
          <input id="css-rad" type="range" min={0} max={28} value={radius} onChange={(e) => setRadius(Number(e.target.value))} />
        </div>
      </div>

      <div
        style={{
          backgroundColor: bg,
          padding: `${padding}px`,
          borderRadius: `${radius}px`,
          color: '#ffffff',
          fontWeight: 600,
          textAlign: 'center',
        }}
      >
        Elemen dengan Inline Style Object React
      </div>
    </div>
  );
}

export function CssModulesSim() {
  const [variant, setVariant] = useState('moduleBtn');

  return (
    <div className="sim-stack">
      <div className="sim-row">
        <button
          type="button"
          className={moduleStyles[variant]}
          onClick={() => setVariant((v) => (v === 'moduleBtn' ? 'altBtn' : 'moduleBtn'))}
        >
          Klik untuk Ganti Class Module
        </button>
      </div>
      <div className="sim-output">
        Nama class unik hasil hash CSS Modules: <code>{moduleStyles[variant]}</code>
      </div>
    </div>
  );
}

export function CssInJsSim() {
  const [primary, setPrimary] = useState(true);
  const [size, setSize] = useState('md');

  const sizeMap = {
    sm: { padding: '6px 12px', fontSize: '0.8rem' },
    md: { padding: '10px 18px', fontSize: '0.92rem' },
    lg: { padding: '14px 26px', fontSize: '1.05rem' },
  };

  return (
    <div className="sim-stack">
      <div className="sim-row">
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <input type="checkbox" checked={primary} onChange={(e) => setPrimary(e.target.checked)} />
          <span>Prop <code>primary=&#123;{String(primary)}&#125;</code></span>
        </label>
        <select className="sim-select" value={size} onChange={(e) => setSize(e.target.value)}>
          <option value="sm">size="sm"</option>
          <option value="md">size="md"</option>
          <option value="lg">size="lg"</option>
        </select>
      </div>

      <div>
        <button
          type="button"
          style={{
            background: primary ? 'var(--accent)' : 'var(--bg-surface)',
            color: primary ? 'var(--accent-contrast)' : 'var(--text-primary)',
            border: '1px solid var(--accent)',
            borderRadius: '8px',
            fontWeight: 600,
            cursor: 'pointer',
            ...sizeMap[size],
          }}
        >
          Styled Button ({size})
        </button>
      </div>
    </div>
  );
}

export function RouterSim() {
  const location = useLocation();
  const [tab, setTab] = useState('/beranda');

  const views = {
    '/beranda': 'Halaman Beranda — Menampilkan ringkasan aplikasi SPA.',
    '/kursus/react': 'Halaman Kursus — Parameter dinamis :slug = "react".',
    '/profil': 'Halaman Profil — Berpindah instan tanpa reload halaman!',
  };

  return (
    <div className="sim-stack">
      <div className="sim-output">
        URL Browser saat ini (dari <code>useLocation()</code>):{' '}
        <code>{location.pathname}</code>
      </div>

      <div className="sim-row">
        {Object.keys(views).map((path) => (
          <button
            key={path}
            type="button"
            className={`sim-btn ${tab === path ? 'sim-btn-primary' : ''}`}
            onClick={() => setTab(path)}
          >
            &lt;Link to="{path}"&gt;
          </button>
        ))}
      </div>

      <div className="sim-output">
        <span className="sim-pill">Route Aktif: {tab}</span>
        <p style={{ margin: '0.5rem 0 0' }}>{views[tab]}</p>
      </div>
    </div>
  );
}
