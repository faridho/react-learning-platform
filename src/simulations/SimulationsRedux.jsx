import { useMemo, useState } from 'react';
import { configureStore, createSlice } from '@reduxjs/toolkit';
import { Provider, useDispatch, useSelector } from 'react-redux';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    addBy: (state, action) => {
      state.value += action.payload;
    },
    reset: (state) => {
      state.value = 0;
    },
  },
});

function ReduxUnifiedInner() {
  const value = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const [activeStep, setActiveStep] = useState(null);
  const [lastAction, setLastAction] = useState('Belum ada action');

  const runFlow = (actionObj) => {
    setLastAction(JSON.stringify(actionObj));
    setActiveStep(0);
    setTimeout(() => setActiveStep(1), 160);
    setTimeout(() => setActiveStep(2), 320);
    setTimeout(() => {
      dispatch(actionObj);
      setActiveStep(3);
    }, 480);
  };

  const steps = [
    { label: 'UI Component', sub: 'useDispatch()', bg: '#e2e8f0', color: '#0f172a' },
    { label: 'Action', sub: 'type + payload', bg: '#0ea5e9', color: '#ffffff' },
    { label: 'Reducer', sub: 'createSlice()', bg: '#7c3aed', color: '#ffffff' },
    { label: 'Store (State)', sub: 'useSelector()', bg: '#0f172a', color: '#ffffff' },
  ];

  return (
    <div className="sim-stack">
      <div className="sim-row" style={{ justifyContent: 'center', gap: '0.45rem' }}>
        {steps.map((s, idx) => (
          <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <div
              style={{
                padding: '0.55rem 0.85rem',
                borderRadius: 'var(--radius-sm)',
                background: s.bg,
                color: s.color,
                textAlign: 'center',
                outline: activeStep === idx ? '3px solid var(--accent)' : 'none',
                outlineOffset: 2,
                transform: activeStep === idx ? 'scale(1.05)' : 'scale(1)',
                transition: 'transform 0.15s ease, outline 0.15s ease',
              }}
            >
              <div style={{ fontWeight: 700, fontSize: '0.82rem' }}>{s.label}</div>
              <div style={{ fontSize: '0.7rem', opacity: 0.85, fontFamily: 'var(--font-mono)' }}>{s.sub}</div>
            </div>
            {idx < steps.length - 1 && (
              <span style={{ color: 'var(--text-muted)', fontWeight: 700 }}>→</span>
            )}
          </div>
        ))}
      </div>

      <div className="sim-output sim-row" style={{ justifyContent: 'space-between' }}>
        <div>
          <span className="sim-label" style={{ marginBottom: 2 }}>UI Component (membaca via <code>useSelector</code>)</span>
          <strong style={{ fontSize: '1.25rem' }}>Nilai Store: {value}</strong>
        </div>

        <div className="sim-row">
          <button
            type="button"
            className="sim-btn sim-btn-primary"
            onClick={() => runFlow(counterSlice.actions.increment())}
          >
            +1 (increment)
          </button>
          <button
            type="button"
            className="sim-btn"
            onClick={() => runFlow(counterSlice.actions.addBy(5))}
          >
            +5 (addBy)
          </button>
          <button
            type="button"
            className="sim-btn"
            onClick={() => runFlow(counterSlice.actions.reset())}
          >
            Reset
          </button>
        </div>
      </div>

      <div className="sim-output" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
        <div>Action terakhir: <code>{lastAction}</code></div>
        <div>Store saat ini: <code>{JSON.stringify({ counter: { value } })}</code></div>
      </div>
    </div>
  );
}

export function ReduxUnifiedSim() {
  const store = useMemo(
    () => configureStore({ reducer: { counter: counterSlice.reducer } }),
    []
  );

  return (
    <Provider store={store}>
      <ReduxUnifiedInner />
    </Provider>
  );
}
