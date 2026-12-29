import { Link } from 'react-router-dom';
import { Box, Typography, Button, Paper } from '@mui/material';

export default function Home() {
  return (
    <>
      <title>מדריך טיולים</title>

      <Paper
        elevation={3}
        sx={{
          p: { xs: 4, md: 7 },
          borderRadius: 4,
          textAlign: 'center',
          background: 'linear-gradient(135deg, #1b4332 0%, #2d6a4f 100%)',
          color: 'white',
        }}
      >
        <Typography variant="h3" component="h1" sx={{ fontWeight: 800, mb: 2 }}>
          מדריך הטיולים שלך בישראל
        </Typography>
        <Typography variant="h6" sx={{ opacity: 0.9, mb: 4, fontWeight: 400 }}>
          גלי אתרי טבע, מעיינות ומסלולים מומלצים ברחבי הארץ
        </Typography>
        <Button
          component={Link}
          to="/sites"
          variant="contained"
          size="large"
          sx={{
            bgcolor: '#d97706',
            fontWeight: 700,
            px: 4,
            py: 1.5,
            borderRadius: 2,
            '&:hover': { bgcolor: '#b45309' },
          }}
        >
          לכל האתרים
        </Button>
      </Paper>
    </>
  );
}