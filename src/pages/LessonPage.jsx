import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Code2, Sparkles } from 'lucide-react';
import { CATEGORIES, TOPICS, getTopicById } from '../data/topics';
import CodeBlock from '../components/CodeBlock';
import { SIMULATIONS } from '../simulations';

export default function LessonPage({ completedIds, onToggleComplete }) {
  const { topicId } = useParams();
  const topic = getTopicById(topicId);

  if (!topic) {
    return <Navigate to="/" replace />;
  }

  const index = TOPICS.findIndex((t) => t.id === topic.id);
  const prevTopic = index > 0 ? TOPICS[index - 1] : null;
  const nextTopic = index < TOPICS.length - 1 ? TOPICS[index + 1] : null;
  const category = CATEGORIES.find((c) => c.id === topic.category);
  const isDone = completedIds.includes(topic.id);
  const SimComponent = SIMULATIONS[topic.id];

  return (
    <article>
      <header className="lesson-header">
        <div>
          <div className="lesson-badge">
            Materi {String(topic.num).padStart(2, '0')} / {TOPICS.length} • {category?.label}
          </div>
          <h1 className="lesson-title">{topic.title}</h1>
          <p className="lesson-subtitle">{topic.subtitle}</p>
        </div>

        <button
          type="button"
          className={`complete-btn ${isDone ? 'is-done' : ''}`}
          onClick={() => onToggleComplete(topic.id)}
        >
          <CheckCircle2 size={17} />
          <span>{isDone ? 'Sudah Dipelajari' : 'Tandai Selesai'}</span>
        </button>
      </header>

      <div className="lesson-grid">
        <section className="card">
          <h2 className="card-title">
            <BookOpen size={18} style={{ color: 'var(--accent)' }} />
            <span>Penjelasan Konsep</span>
          </h2>
          <p className="explanation-text">{topic.explanation}</p>
          <ul className="key-points">
            {topic.points.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>
        </section>

        <section className="card">
          <h2 className="card-title">
            <Code2 size={18} style={{ color: 'var(--accent)' }} />
            <span>Contoh Kode</span>
          </h2>
          <CodeBlock code={topic.code} filename={`${topic.id}.jsx`} />
        </section>

        <section className="card sim-card">
          <h2 className="card-title">
            <Sparkles size={18} style={{ color: 'var(--accent)' }} />
            <span>Simulasi Interaktif</span>
          </h2>
          <div className="sim-stage">
            {SimComponent ? <SimComponent /> : <p>Simulasi belum tersedia.</p>}
          </div>
        </section>
      </div>

      <nav className="lesson-footer" aria-label="Navigasi materi">
        {prevTopic ? (
          <Link to={`/materi/${prevTopic.id}`} className="footer-nav-btn">
            <ArrowLeft size={16} />
            <span>{prevTopic.title}</span>
          </Link>
        ) : (
          <Link to="/" className="footer-nav-btn">
            <ArrowLeft size={16} />
            <span>Beranda</span>
          </Link>
        )}

        {nextTopic ? (
          <Link to={`/materi/${nextTopic.id}`} className="footer-nav-btn">
            <span>{nextTopic.title}</span>
            <ArrowRight size={16} />
          </Link>
        ) : (
          <Link to="/" className="footer-nav-btn">
            <span>Selesai! Kembali ke Beranda</span>
            <ArrowRight size={16} />
          </Link>
        )}
      </nav>
    </article>
  );
}
