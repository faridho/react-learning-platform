export default function LazyDemoCard({ loadedAt }) {
  return (
    <div className="sim-output" style={{ borderColor: 'var(--success)' }}>
      <span className="sim-pill" style={{ background: 'var(--success-soft)', color: 'var(--success)' }}>
        Lazy Component Dimuat!
      </span>
      <p style={{ margin: '0.5rem 0 0' }}>
        Komponen ini dimuat secara dinamis lewat <code>React.lazy()</code> di dalam <code>&lt;Suspense&gt;</code> pada{' '}
        <strong>{loadedAt}</strong>.
      </p>
    </div>
  );
}
