import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  CardActionArea,
  Chip,
  CircularProgress,
  Alert,
  Stack,
} from '@mui/material';

const API_BASE = 'https://adi-teacher-api.onrender.com';

export default function Sites() {
  const [sites, setSites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const q = searchParams.get('q') || '';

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

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const value = (formData.get('q') || '').toString().trim();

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
    site.name.toLowerCase().includes(q.trim().toLowerCase())
  );

  return (
    <>
      <title>כל האתרים - מדריך טיולים</title>

      <Typography variant="h4" component="h1" sx={{ fontWeight: 800, color: '#1b4332', mb: 3 }}>
        כל האתרים
      </Typography>

      {loading && (
        <Stack direction="row" spacing={2} alignItems="center" sx={{ py: 4 }}>
          <CircularProgress size={28} />
          <Typography>טוען...</Typography>
        </Stack>
      )}

      {!loading && error && (
        <Alert severity="error" sx={{ borderRadius: 2 }}>
          הטעינה נכשלה
        </Alert>
      )}

      {!loading && !error && (
        <>
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mb: 4 }}
          >
            <TextField
              key={q}
              name="q"
              defaultValue={q}
              placeholder="חיפוש לפי שם אתר..."
              size="small"
              sx={{ flex: 1, minWidth: 220, bgcolor: 'white' }}
            />
            <Button type="submit" variant="contained" sx={{ bgcolor: '#1b4332' }}>
              חיפוש
            </Button>
            <Button
              type="button"
              variant="outlined"
              onClick={handleRandomSite}
              disabled={sites.length === 0}
              sx={{ borderColor: '#d97706', color: '#d97706' }}
            >
              אתר אקראי
            </Button>
          </Box>

          {filteredSites.length === 0 ? (
            <Alert severity="info" sx={{ borderRadius: 2 }}>
              לא נמצאו אתרים
            </Alert>
          ) : (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                gap: 2.5,
              }}
            >
              {filteredSites.map((site) => (
                <Card key={site.id} elevation={2} sx={{ borderRadius: 3 }}>
                  <CardActionArea component={Link} to={`/sites/${site.id}`} sx={{ height: '100%' }}>
                    <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                      <Chip
                        label={site.area}
                        size="small"
                        sx={{ alignSelf: 'flex-start', bgcolor: '#e6f4ea', color: '#1b4332', fontWeight: 600 }}
                      />
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {site.name}
                      </Typography>
                    </CardContent>
                  </CardActionArea>
                </Card>
              ))}
            </Box>
          )}
        </>
      )}
    </>
  );
}