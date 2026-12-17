import { useEffect, useId, useState } from 'react';

export function WhatIsHooksSim() {
  const [mode, setMode] = useState('valid');
  const [hookCalls, setHookCalls] = useState(1);
  const autoId = useId();

  const rules = [
    {
      id: 'valid',
      title: '✅ Benar: Top-level Function Component',
      code: 'function Profile() {\n  const [name, setName] = useState("Sari");\n  useEffect(() => { ... }, []);\n}',
      desc: 'Urutan pemanggilan Hook selalu sama di setiap render sehingga React bisa melacak state dengan akurat.',
    },
    {
      id: 'invalid-if',
      title: '❌ Salah: Di dalam kondisi if',
      code: 'if (isLoggedIn) {\n  const [name, setName] = useState("Sari"); // Error!\n}',
      desc: 'Jika kondisi berubah menjadi false, urutan Hook bergeser dan React akan melempar error.',
    },
    {
      id: 'invalid-loop',
      title: '❌ Salah: Di dalam perulangan for/map',
      code: 'items.map(() => {\n  const [val, setVal] = useState(0); // Error!\n});',
      desc: 'Jumlah iterasi bisa berubah antar render. Pindahkan state ke komponen anak atau simpan dalam array.',
    },
  ];

  const activeRule = rules.find((r) => r.id === mode);

  return (
    <div className="sim-stack">
      <div className="sim-row">
        {rules.map((r) => (
          <button
            key={r.id}
            type="button"
            className={`sim-btn ${mode === r.id ? 'sim-btn-primary' : ''}`}
            onClick={() => setMode(r.id)}
          >
            {r.title.split(':')[0]}
          </button>
        ))}
      </div>

      <div className="sim-output">
        <strong>{activeRule.title}</strong>
        <pre
          style={{
            margin: '0.6rem 0',
            padding: '0.75rem',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--bg-code)',
            color: '#e2e8f0',
            fontSize: '0.8rem',
            overflowX: 'auto',
          }}
        >
          <code>{activeRule.code}</code>
        </pre>
        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.88rem' }}>{activeRule.desc}</p>
      </div>

      <div className="sim-output sim-row" style={{ justifyContent: 'space-between' }}>
        <span>
          Contoh Hook bawaan aktif: <code>useState</code> ({hookCalls}) &amp; <code>useId</code> (<code>{autoId}</code>)
        </span>
        <button type="button" className="sim-btn" onClick={() => setHookCalls((c) => c + 1)}>
          Picu Render Ulang
        </button>
      </div>
    </div>
  );
}

export function UseStateSim() {
  const [count, setCount] = useState(0);
  const [profile, setProfile] = useState({
    nama: 'Nadia',
    level: 'Pemula',
    poin: 20,
  });

  const upgradeLevel = () => {
    setProfile((prev) => ({
      ...prev,
      poin: prev.poin + 25,
      level: prev.poin + 25 >= 70 ? 'Mahir' : prev.poin + 25 >= 45 ? 'Menengah' : 'Pemula',
    }));
  };

  return (
    <div className="sim-stack">
      <div className="sim-output">
        <div className="sim-label">1. State Angka (Functional Update)</div>
        <div className="sim-row">
          <button type="button" className="sim-btn" onClick={() => setCount((c) => c - 1)}>-1</button>
          <strong style={{ fontSize: '1.15rem', minWidth: 36, textAlign: 'center' }}>{count}</strong>
          <button type="button" className="sim-btn sim-btn-primary" onClick={() => setCount((c) => c + 1)}>+1</button>
          <button type="button" className="sim-btn" onClick={() => setCount((c) => c + 5)}>+5</button>
          <button type="button" className="sim-btn" onClick={() => setCount(0)}>Reset</button>
        </div>
      </div>

      <div className="sim-output">
        <div className="sim-label">2. State Objek (Immutable Update dengan Spread)</div>
        <div className="sim-row" style={{ justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <input
            className="sim-input"
            value={profile.nama}
            onChange={(e) => setProfile((prev) => ({ ...prev, nama: e.target.value }))}
            aria-label="Nama profil"
          />
          <button type="button" className="sim-btn sim-btn-primary" onClick={upgradeLevel}>
            +25 Poin
          </button>
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          State saat ini: <code>{JSON.stringify(profile)}</code>
        </div>
      </div>
    </div>
  );
}

export function UseEffectSim() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [step, setStep] = useState(1);
  const [logs, setLogs] = useState([]);

  const pushLog = (msg) => {
    const t = new Date().toLocaleTimeString('id-ID');
    setLogs((prev) => [`[${t}] ${msg}`, ...prev].slice(0, 5));
  };

  useEffect(() => {
    if (!running) {
      pushLog(`Effect berhenti (running=false, step=${step})`);
      return;
    }

    pushLog(`Effect berjalan: setInterval dimulai (step=${step})`);
    const timer = setInterval(() => {
      setSeconds((s) => s + step);
    }, 1000);

    return () => {
      clearInterval(timer);
      pushLog('Cleanup: clearInterval() dijalankan');
    };
  }, [running, step]);

  return (
    <div className="sim-stack">
      <div className="sim-row">
        <button
          type="button"
          className={`sim-btn ${running ? '' : 'sim-btn-primary'}`}
          onClick={() => setRunning((r) => !r)}
        >
          {running ? '⏸️ Jeda Timer' : '▶️ Mulai Timer'}
        </button>
        <button
          type="button"
          className="sim-btn"
          onClick={() => {
            setRunning(false);
            setSeconds(0);
          }}
        >
          Reset
        </button>
        <div>
          <label className="sim-label" htmlFor="eff-step" style={{ display: 'inline', marginRight: 6 }}>
            Dependency <code>step</code>:
          </label>
          <select
            id="eff-step"
            className="sim-select"
            value={step}
            onChange={(e) => setStep(Number(e.target.value))}
          >
            <option value={1}>+1 / detik</option>
            <option value={2}>+2 / detik</option>
            <option value={5}>+5 / detik</option>
          </select>
        </div>
      </div>

      <div className="sim-output sim-row" style={{ justifyContent: 'space-between' }}>
        <span>Waktu Berjalan:</span>
        <strong style={{ fontSize: '1.35rem', fontFamily: 'var(--font-mono)' }}>{seconds} detik</strong>
      </div>

      <div className="sim-output">
        <div className="sim-label">Siklus Hidup Effect &amp; Cleanup (<code>[running, step]</code>):</div>
        <ul style={{ margin: 0, paddingLeft: '1.1rem', fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
          {logs.map((entry, idx) => (
            <li key={idx}>{entry}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
