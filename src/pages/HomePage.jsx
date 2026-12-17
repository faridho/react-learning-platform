import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Play } from 'lucide-react';
import { CATEGORIES, TOPICS } from '../data/topics';

export default function HomePage({ completedIds }) {
  const nextTopic = TOPICS.find((t) => !completedIds.includes(t.id)) || TOPICS[0];

  return (
    <div>
      <section className="hero-card">
        <span className="lesson-badge">{TOPICS.length} Materi Lengkap • Penjelasan + Simulasi</span>
        <h1 className="lesson-title">Platform Belajar React Interaktif</h1>
        <p className="lesson-subtitle" style={{ marginBottom: '1.25rem' }}>
          Pelajari seluruh konsep fundamental hingga lanjutan React — mulai dari JSX, Komponen, Props,
          Formulir, Portals, Suspense, Styling, hingga React Router — lengkap dengan simulasi langsung yang bisa kamu coba.
        </p>
        <div className="sim-row">
          <Link to={`/materi/${nextTopic.id}`} className="sim-btn sim-btn-primary" style={{ textDecoration: 'none' }}>
            <Play size={15} />
            <span>
              {completedIds.length === 0
                ? 'Mulai Belajar (Materi 1)'
                : completedIds.length === TOPICS.length
                ? 'Ulangi dari Materi 1'
                : `Lanjutkan: ${nextTopic.title}`}
            </span>
          </Link>
          <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
            Progres: <strong>{completedIds.length}</strong> dari <strong>{TOPICS.length}</strong> materi selesai
          </span>
        </div>
      </section>

      {CATEGORIES.map((cat) => {
        const items = TOPICS.filter((t) => t.category === cat.id);
        return (
          <section key={cat.id} style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.1rem', margin: '0 0 0.85rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <BookOpen size={17} style={{ color: 'var(--accent)' }} />
              <span>{cat.label}</span>
            </h2>
            <div className="topic-grid">
              {items.map((topic) => {
                const isDone = completedIds.includes(topic.id);
                return (
                  <Link key={topic.id} to={`/materi/${topic.id}`} className="topic-card">
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                        <span className="sim-pill">Materi {String(topic.num).padStart(2, '0')}</span>
                        {isDone && <CheckCircle2 size={17} style={{ color: 'var(--success)' }} />}
                      </div>
                      <h3 style={{ margin: '0 0 0.3rem', fontSize: '1rem' }}>{topic.title}</h3>
                      <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                        {topic.subtitle}
                      </p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent)' }}>
                      <span>Buka Materi & Simulasi</span>
                      <ArrowRight size={14} />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
