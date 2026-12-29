import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

const API_BASE = 'https://adi-teacher-api.onrender.com';

export default function SiteDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [site, setSite] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchSite() {
      try {
        setLoading(true);
        setNotFound(false);
        setError(false);

        const res = await fetch(`${API_BASE}/sites/${id}`, {
          signal: controller.signal,
        });

        if (res.status === 404) {
          setNotFound(true);
          setLoading(false);
          return;
        }

        if (!res.ok) throw new Error('Request failed');

        const data = await res.json();
        setSite(data);
        setLoading(false);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(true);
        setLoading(false);
      }
    }

    fetchSite();
    return () => controller.abort();
  }, [id]);

  if (loading) {
    return <div className="state-box">⏳ טוען...</div>;
  }

  if (notFound) {
    return (
      <div className="state-box">
        <p style={{ fontSize: '1.3rem', marginBottom: '16px' }}>🗺️ האתר לא נמצא</p>
        <Link to="/sites" className="btn btn-primary">
          חזרה לרשימת האתרים
        </Link>
      </div>
    );
  }

  if (error) {
    return <div className="state-box error">⚠️ הטעינה נכשלה</div>;
  }

  return (
    <article
      style={{
        background: 'var(--surface)',
        borderRadius: '24px',
        padding: '40px',
        maxWidth: '760px',
        margin: '0 auto',
        boxShadow: 'var(--shadow)',
        border: '1px solid var(--border)',
      }}
    >
      <span
        style={{
          display: 'inline-block',
          background: '#e6f4ea',
          color: 'var(--primary)',
          padding: '6px 14px',
          borderRadius: '999px',
          fontSize: '0.9rem',
          fontWeight: 600,
          marginBottom: '16px',
        }}
      >
        📍 אזור: {site.area}
      </span>

      <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '16px' }}>
        {site.name}
      </h1>

      <p style={{ fontSize: '1.15rem', color: 'var(--muted)', lineHeight: 1.8, marginBottom: '32px' }}>
        {site.description}
      </p>

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <button onClick={() => navigate(-1)} className="btn btn-ghost">
          → חזרה
        </button>
        <Link to="/sites" className="btn btn-primary">
          לכל האתרים
        </Link>
      </div>
    </article>
  );
}