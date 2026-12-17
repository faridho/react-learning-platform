import React, { useState } from 'react';

export function JsxIntroSim() {
  const [tag, setTag] = useState('h3');
  const [text, setText] = useState('Halo, dunia React!');
  const Tag = tag;

  return (
    <div className="sim-stack">
      <div className="sim-row">
        <div>
          <label className="sim-label" htmlFor="jsx-tag">Pilih Tag JSX</label>
          <select id="jsx-tag" className="sim-select" value={tag} onChange={(e) => setTag(e.target.value)}>
            <option value="h3">&lt;h3&gt;</option>
            <option value="p">&lt;p&gt;</option>
            <option value="blockquote">&lt;blockquote&gt;</option>
          </select>
        </div>
        <div style={{ flex: 1, minWidth: 200 }}>
          <label className="sim-label" htmlFor="jsx-text">Isi Teks</label>
          <input
            id="jsx-text"
            className="sim-input"
            style={{ width: '100%' }}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>
      </div>

      <div className="sim-output">
        <span className="sim-pill">Hasil Render UI</span>
        <Tag style={{ margin: '0.6rem 0 0' }}>{text || '(kosong)'}</Tag>
      </div>

      <div className="sim-output" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
        <div style={{ color: 'var(--text-muted)', marginBottom: 4 }}>Hasil Kompilasi JS:</div>
        <code>{`React.createElement('${tag}', null, '${text}')`}</code>
      </div>
    </div>
  );
}

export function JsxExpressionsSim() {
  const [harga, setHarga] = useState(50000);
  const [qty, setQty] = useState(2);
  const [diskon, setDiskon] = useState(10);

  const subtotal = harga * qty;
  const total = Math.round(subtotal * (1 - diskon / 100));

  return (
    <div className="sim-stack">
      <div className="sim-row">
        <div>
          <label className="sim-label" htmlFor="exp-harga">Harga Satuan (Rp)</label>
          <input
            id="exp-harga"
            type="number"
            className="sim-input"
            value={harga}
            min={0}
            step={5000}
            onChange={(e) => setHarga(Number(e.target.value) || 0)}
          />
        </div>
        <div>
          <label className="sim-label" htmlFor="exp-qty">Jumlah: {qty}</label>
          <input
            id="exp-qty"
            type="range"
            min={1}
            max={10}
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
          />
        </div>
        <div>
          <label className="sim-label" htmlFor="exp-diskon">Diskon: {diskon}%</label>
          <input
            id="exp-diskon"
            type="range"
            min={0}
            max={50}
            step={5}
            value={diskon}
            onChange={(e) => setDiskon(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="sim-output">
        <div>Ekspresi <code>{`{harga * qty}`}</code>: <strong>Rp {subtotal.toLocaleString('id-ID')}</strong></div>
        <div>
          Ekspresi <code>{`{subtotal * (1 - diskon / 100)}`}</code>:{' '}
          <strong style={{ color: 'var(--success)' }}>Rp {total.toLocaleString('id-ID')}</strong>
        </div>
      </div>
    </div>
  );
}

export function JsxAttributesSim() {
  const [isDisabled, setIsDisabled] = useState(false);
  const [radius, setRadius] = useState(8);
  const [bgColor, setBgColor] = useState('#0284c7');
  const [clicks, setClicks] = useState(0);

  return (
    <div className="sim-stack">
      <div className="sim-row">
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={isDisabled}
            onChange={(e) => setIsDisabled(e.target.checked)}
          />
          <span><code>disabled=&#123;{String(isDisabled)}&#125;</code></span>
        </label>

        <div>
          <label className="sim-label" htmlFor="attr-radius">borderRadius: {radius}px</label>
          <input
            id="attr-radius"
            type="range"
            min={0}
            max={24}
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
          />
        </div>

        <div>
          <label className="sim-label" htmlFor="attr-color">backgroundColor</label>
          <input
            id="attr-color"
            type="color"
            value={bgColor}
            onChange={(e) => setBgColor(e.target.value)}
          />
        </div>
      </div>

      <div className="sim-output sim-row">
        <button
          type="button"
          disabled={isDisabled}
          title={isDisabled ? 'Tombol sedang dinonaktifkan' : 'Klik tombol ini!'}
          onClick={() => setClicks((c) => c + 1)}
          style={{
            backgroundColor: bgColor,
            color: '#ffffff',
            borderRadius: `${radius}px`,
            padding: '10px 18px',
            border: 'none',
            fontWeight: 600,
            cursor: isDisabled ? 'not-allowed' : 'pointer',
            opacity: isDisabled ? 0.5 : 1,
          }}
        >
          Tombol Dinamis ({clicks}x)
        </button>
        <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
          Arahkan kursor untuk melihat atribut <code>title</code>.
        </span>
      </div>
    </div>
  );
}

export function JsxIfStatementsSim() {
  const [score, setScore] = useState(78);

  let predikat = 'Perlu Belajar Lagi';
  let warna = 'var(--danger)';
  if (score >= 85) {
    predikat = 'Sangat Baik (A)';
    warna = 'var(--success)';
  } else if (score >= 70) {
    predikat = 'Baik (B)';
    warna = 'var(--accent)';
  } else if (score >= 60) {
    predikat = 'Cukup (C)';
    warna = 'var(--warning)';
  }

  return (
    <div className="sim-stack">
      <div>
        <label className="sim-label" htmlFor="if-score">Nilai Ujian: <strong>{score}</strong></label>
        <input
          id="if-score"
          type="range"
          min={0}
          max={100}
          value={score}
          onChange={(e) => setScore(Number(e.target.value))}
          style={{ width: '100%' }}
        />
      </div>

      <div className="sim-output">
        <p style={{ margin: '0 0 0.4rem' }}>
          Hasil <code>if / else if</code> di luar JSX: <strong style={{ color: warna }}>{predikat}</strong>
        </p>
        <p style={{ margin: 0 }}>
          Hasil Ternary <code>{`score >= 60 ? 'Lulus' : 'Mengulang'`}</code>:{' '}
          <strong>{score >= 60 ? '✅ Lulus' : '❌ Mengulang'}</strong>
        </p>
      </div>
    </div>
  );
}

function MiniProfileCard({ name, role, active }) {
  return (
    <div className="sim-output" style={{ flex: '1 1 180px' }}>
      <div style={{ fontWeight: 700 }}>{name}</div>
      <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{role}</div>
      <span
        className="sim-pill"
        style={{
          marginTop: '0.45rem',
          background: active ? 'var(--success-soft)' : 'var(--bg-subtle)',
          color: active ? 'var(--success)' : 'var(--text-muted)',
        }}
      >
        {active ? 'Online' : 'Offline'}
      </span>
    </div>
  );
}

export function ComponentsSim() {
  const [members, setMembers] = useState([
    { id: 1, name: 'Sinta Dewi', role: 'UI Engineer', active: true },
    { id: 2, name: 'Budi Santoso', role: 'React Dev', active: false },
  ]);
  const [newName, setNewName] = useState('');

  const addMember = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setMembers((prev) => [
      ...prev,
      { id: Date.now(), name: newName.trim(), role: 'Anggota Baru', active: true },
    ]);
    setNewName('');
  };

  return (
    <div className="sim-stack">
      <form onSubmit={addMember} className="sim-row">
        <input
          className="sim-input"
          placeholder="Nama anggota baru..."
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <button type="submit" className="sim-btn sim-btn-primary">
          + Tambah &lt;MiniProfileCard /&gt;
        </button>
      </form>
      <div className="sim-row">
        {members.map((m) => (
          <MiniProfileCard key={m.id} name={m.name} role={m.role} active={m.active} />
        ))}
      </div>
    </div>
  );
}

class CounterClassDemo extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0, lastAction: 'Inisialisasi constructor' };
  }

  increment = () => {
    this.setState((prev) => ({ count: prev.count + 1, lastAction: 'this.setState(+1)' }));
  };

  decrement = () => {
    this.setState((prev) => ({ count: prev.count - 1, lastAction: 'this.setState(-1)' }));
  };

  reset = () => {
    this.setState({ count: 0, lastAction: 'this.setState(reset)' });
  };

  render() {
    return (
      <div className="sim-stack">
        <div className="sim-row">
          <button type="button" className="sim-btn" onClick={this.decrement}>-1</button>
          <strong style={{ fontSize: '1.2rem', minWidth: 40, textAlign: 'center' }}>{this.state.count}</strong>
          <button type="button" className="sim-btn sim-btn-primary" onClick={this.increment}>+1</button>
          <button type="button" className="sim-btn" onClick={this.reset}>Reset</button>
        </div>
        <div className="sim-output">
          <code>this.state</code> saat ini: <code>{JSON.stringify(this.state)}</code>
        </div>
      </div>
    );
  }
}

export function ClassComponentsSim() {
  return <CounterClassDemo />;
}

function ProductChild({ name, price, inStock }) {
  return (
    <div className="sim-output">
      <span className="sim-pill">Komponen Anak (&lt;ProductChild /&gt;)</span>
      <h4 style={{ margin: '0.5rem 0 0.2rem' }}>{name || 'Produk Tanpa Nama'}</h4>
      <p style={{ margin: '0 0 0.25rem' }}>Harga: Rp {Number(price).toLocaleString('id-ID')}</p>
      <small style={{ color: inStock ? 'var(--success)' : 'var(--danger)', fontWeight: 600 }}>
        {inStock ? '● Stok Tersedia' : '● Stok Habis'}
      </small>
    </div>
  );
}

export function PropsSim() {
  const [name, setName] = useState('Keyboard Mekanik');
  const [price, setPrice] = useState(650000);
  const [inStock, setInStock] = useState(true);

  return (
    <div className="sim-stack">
      <div className="sim-row">
        <div>
          <label className="sim-label" htmlFor="prop-name">Prop name</label>
          <input id="prop-name" className="sim-input" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label className="sim-label" htmlFor="prop-price">Prop price</label>
          <input
            id="prop-price"
            type="number"
            className="sim-input"
            value={price}
            step={50000}
            onChange={(e) => setPrice(Number(e.target.value) || 0)}
          />
        </div>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginTop: '1.2rem' }}>
          <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} />
          <span><code>inStock</code></span>
        </label>
      </div>
      <ProductChild name={name} price={price} inStock={inStock} />
    </div>
  );
}

function CourseBadge({ title, level = 'Pemula (Default)', duration = 30 }) {
  return (
    <div className="sim-output">
      <strong>{title}</strong>
      <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: 4 }}>
        Level: <strong>{level}</strong> • Durasi: <strong>{duration} menit</strong>
      </div>
    </div>
  );
}

export function PropsDestructuringSim() {
  const [passLevel, setPassLevel] = useState(true);
  const [passDuration, setPassDuration] = useState(false);

  return (
    <div className="sim-stack">
      <div className="sim-row">
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <input type="checkbox" checked={passLevel} onChange={(e) => setPassLevel(e.target.checked)} />
          <span>Kirim prop <code>level="Menengah"</code></span>
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <input type="checkbox" checked={passDuration} onChange={(e) => setPassDuration(e.target.checked)} />
          <span>Kirim prop <code>duration=&#123;90&#125;</code></span>
        </label>
      </div>
      <CourseBadge
        title="Fundamental React"
        level={passLevel ? 'Menengah' : undefined}
        duration={passDuration ? 90 : undefined}
      />
    </div>
  );
}

function AlertBox({ type, children }) {
  const palette = {
    info: { bg: 'var(--accent-soft)', border: 'var(--accent)' },
    success: { bg: 'var(--success-soft)', border: 'var(--success)' },
    warning: { bg: 'var(--warning-soft)', border: 'var(--warning)' },
  }[type];

  return (
    <div
      style={{
        padding: '0.9rem 1rem',
        borderRadius: 'var(--radius-sm)',
        background: palette.bg,
        borderLeft: `4px solid ${palette.border}`,
      }}
    >
      {children}
    </div>
  );
}

export function PropsChildrenSim() {
  const [type, setType] = useState('info');
  const [contentMode, setContentMode] = useState('text');

  return (
    <div className="sim-stack">
      <div className="sim-row">
        <select className="sim-select" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="info">type="info"</option>
          <option value="success">type="success"</option>
          <option value="warning">type="warning"</option>
        </select>
        <select className="sim-select" value={contentMode} onChange={(e) => setContentMode(e.target.value)}>
          <option value="text">Children: Teks Biasa</option>
          <option value="rich">Children: Heading + Tombol</option>
          <option value="list">Children: Daftar List</option>
        </select>
      </div>

      <AlertBox type={type}>
        {contentMode === 'text' && <span>Ini adalah konten teks yang dikirim lewat <code>props.children</code>.</span>}
        {contentMode === 'rich' && (
          <div>
            <strong>Pembaruan Tersedia!</strong>
            <p style={{ margin: '0.25rem 0 0.5rem', fontSize: '0.85rem' }}>Komponen wrapper tetap sama, isi bebas.</p>
            <button type="button" className="sim-btn sim-btn-primary">Pelajari</button>
          </div>
        )}
        {contentMode === 'list' && (
          <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
            <li>Elemen anak pertama</li>
            <li>Elemen anak kedua</li>
          </ul>
        )}
      </AlertBox>
    </div>
  );
}

export function EventsSim() {
  const [logs, setLogs] = useState([]);
  const [keyInput, setKeyInput] = useState('');

  const addLog = (msg) => {
    const time = new Date().toLocaleTimeString('id-ID');
    setLogs((prev) => [`[${time}] ${msg}`, ...prev].slice(0, 5));
  };

  return (
    <div className="sim-stack">
      <div className="sim-row">
        <button type="button" className="sim-btn sim-btn-primary" onClick={() => addLog('onClick terpicu')}>
          Klik Saya (onClick)
        </button>
        <button
          type="button"
          className="sim-btn"
          onDoubleClick={() => addLog('onDoubleClick terpicu')}
          onMouseEnter={() => addLog('onMouseEnter terpicu')}
        >
          Hover / Double Click
        </button>
        <input
          className="sim-input"
          placeholder="Tekan tombol keyboard..."
          value={keyInput}
          onChange={(e) => setKeyInput(e.target.value)}
          onKeyDown={(e) => addLog(`onKeyDown: "${e.key}"`)}
        />
      </div>

      <div className="sim-output">
        <div className="sim-label">Log SyntheticEvent (5 terbaru):</div>
        {logs.length === 0 ? (
          <div style={{ color: 'var(--text-muted)' }}>Belum ada event. Coba klik atau ketik di atas.</div>
        ) : (
          <ul style={{ margin: 0, paddingLeft: '1.1rem', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
            {logs.map((l, i) => (
              <li key={i}>{l}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export function ConditionalsSim() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [unread, setUnread] = useState(2);

  return (
    <div className="sim-stack">
      <div className="sim-row">
        <button type="button" className="sim-btn" onClick={() => setIsLoggedIn((v) => !v)}>
          Status: {isLoggedIn ? 'Sudah Login' : 'Belum Login'}
        </button>
        <button type="button" className="sim-btn" onClick={() => setUnread((n) => (n + 1) % 5)}>
          Ubah Notifikasi ({unread})
        </button>
      </div>

      <div className="sim-output">
        {!isLoggedIn ? (
          <div>🔒 Silakan masuk terlebih dahulu untuk melihat dashboard.</div>
        ) : (
          <div className="sim-row" style={{ justifyContent: 'space-between' }}>
            <span>👋 Selamat datang kembali!</span>
            {unread > 0 ? (
              <span className="sim-pill">🔔 {unread} pesan belum dibaca</span>
            ) : (
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Tidak ada pesan baru</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function ListsSim() {
  const [items, setItems] = useState([
    { id: 101, text: 'Pahami JSX', done: true },
    { id: 102, text: 'Pelajari Props & State', done: false },
    { id: 103, text: 'Latihan .map() & key', done: false },
  ]);
  const [filter, setFilter] = useState('all');
  const [newItem, setNewItem] = useState('');

  const add = (e) => {
    e.preventDefault();
    if (!newItem.trim()) return;
    setItems((prev) => [...prev, { id: Date.now(), text: newItem.trim(), done: false }]);
    setNewItem('');
  };

  const toggle = (id) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, done: !it.done } : it)));
  };

  const remove = (id) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  const visible = items.filter((it) =>
    filter === 'done' ? it.done : filter === 'todo' ? !it.done : true
  );

  return (
    <div className="sim-stack">
      <form onSubmit={add} className="sim-row">
        <input
          className="sim-input"
          placeholder="Tambah item baru..."
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
        />
        <button type="submit" className="sim-btn sim-btn-primary">Tambah</button>
        <select className="sim-select" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">Semua ({items.length})</option>
          <option value="todo">Belum Selesai</option>
          <option value="done">Selesai</option>
        </select>
      </form>

      <div className="sim-stack" style={{ gap: '0.45rem' }}>
        {visible.map((item) => (
          <div
            key={item.id}
            className="sim-output sim-row"
            style={{ justifyContent: 'space-between', padding: '0.55rem 0.85rem' }}
          >
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input type="checkbox" checked={item.done} onChange={() => toggle(item.id)} />
              <span style={{ textDecoration: item.done ? 'line-through' : 'none' }}>{item.text}</span>
              <code style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>key={item.id}</code>
            </label>
            <button type="button" className="sim-btn" onClick={() => remove(item.id)}>
              Hapus
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
