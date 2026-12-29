import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
  CircularProgress,
  Alert,
  Stack,
} from '@mui/material';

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
    return (
      <>
        <title>טוען... - מדריך טיולים</title>
        <Stack direction="row" spacing={2} alignItems="center" sx={{ py: 4 }}>
          <CircularProgress size={28} />
          <Typography>טוען...</Typography>
        </Stack>
      </>
    );
  }

  if (notFound) {
    return (
      <>
        <title>האתר לא נמצא - מדריך טיולים</title>
        <Alert severity="warning" sx={{ mb: 2, borderRadius: 2 }}>
          האתר לא נמצא
        </Alert>
        <Button component={Link} to="/sites" variant="contained" sx={{ bgcolor: '#1b4332' }}>
          חזרה לרשימת האתרים
        </Button>
      </>
    );
  }

  if (error) {
    return (
      <>
        <title>שגיאה - מדריך טיולים</title>
        <Alert severity="error" sx={{ borderRadius: 2 }}>
          הטעינה נכשלה
        </Alert>
      </>
    );
  }

  return (
    <>
      <title>{`${site.name} - מדריך טיולים`}</title>

      <Card elevation={3} sx={{ borderRadius: 4, p: 2 }}>
        <CardContent>
          <Chip
            label={`אזור: ${site.area}`}
            sx={{ mb: 2, bgcolor: '#e6f4ea', color: '#1b4332', fontWeight: 600 }}
          />
          <Typography variant="h4" component="h1" sx={{ fontWeight: 800, color: '#1b4332', mb: 2 }}>
            {site.name}
          </Typography>
          <Typography variant="body1" sx={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'text.secondary', mb: 4 }}>
            {site.description}
          </Typography>

          <Button variant="outlined" onClick={() => navigate(-1)}>
            חזרה
          </Button>
        </CardContent>
      </Card>
    </>
  );
}