import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';

const API_BASE = 'https://adi-teacher-api.onrender.com';

export default function Sites() {
  const [sites, setSites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const query = searchParams.get('q') || '';

  useEffect(() => {
    const controller = new AbortController();

    async function fetchSites() {
      try {
        setLoading(true);
        setError(false);

        const res = await fetch(`${API_BASE}/sites`, {
          signal: controller.signal,
        });

        if (!res.ok) throw new Error('Request failed');

        const data = await res.json();
        setSites(data);
        setLoading(false);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(true);
        setLoading(false);
      }
    }

    fetchSites();
    return () => controller.abort();
  }, []);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    if (value) {
      setSearchParams({ q: value });
    } else {
      setSearchParams({});
    }
  };

  const handleRandomSite = () => {
    if (sites.length === 0) return;
    const randomIndex = Math.floor(Math.random() * sites.length);
    navigate(`/sites/${sites[randomIndex].id}`);
  };

  const filteredSites = sites.filter((site) =>
    site.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  if (loading) {
    return <div className="state-box">⏳ טוען את האתרים... (בבקשה ראשונה זה יכול לקחת עד דקה)</div>;
  }

  if (error) {
    return <div className="state-box error">⚠️ הטעינה נכשלה</div>;
  }

  return (
    <div>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '6px' }}>
          אתרי טיול מומלצים
        </h1>
        <p style={{ color: 'var(--muted)' }}>
          נמצאו {filteredSites.length} אתרים מתוך {sites.length}
        </p>
      </div>

      {/* סרגל חיפוש + אתר אקראי */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '32px',
          background: 'var(--surface)',
          padding: '14px',
          borderRadius: '16px',
          boxShadow: 'var(--shadow)',
        }}
      >
        <input
          type="text"
          placeholder="חפש לפי שם אתר (למשל: עין גדי)..."
          value={query}
          onChange={handleSearchChange}
          style={{
            flex: 1,
            minWidth: '220px',
            padding: '12px 16px',
            borderRadius: '12px',
            border: '1.5px solid var(--border)',
            fontFamily: 'inherit',
            fontSize: '1rem',
            outline: 'none',
            background: '#f9fafb',
          }}
        />
        <button
          onClick={handleRandomSite}
          disabled={sites.length === 0}
          className="btn btn-accent"
        >
          🎲 אתר אקראי
        </button>
      </div>

      {/* כרטיסיות */}
      {filteredSites.length === 0 ? (
        <div className="state-box">🔍 לא נמצאו אתרים</div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '20px',
          }}
        >
          {filteredSites.map((site) => (
            <Link
              key={site.id}
              to={`/sites/${site.id}`}
              className="site-card"
              style={{
                background: 'var(--surface)',
                borderRadius: 'var(--radius)',
                padding: '24px',
                boxShadow: 'var(--shadow)',
                border: '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-hover)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow)';
              }}
            >
              <span
                style={{
                  alignSelf: 'flex-start',
                  background: '#e6f4ea',
                  color: 'var(--primary)',
                  padding: '4px 12px',
                  borderRadius: '999px',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                }}
              >
                📍 {site.area}
              </span>

              <h2 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text)' }}>
                {site.name}
              </h2>

              <span style={{ marginTop: 'auto', color: 'var(--primary-light)', fontWeight: 600, fontSize: '0.95rem' }}>
                לפרטים נוספים ←
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}