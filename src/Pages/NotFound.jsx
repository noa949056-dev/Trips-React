import { Link } from 'react-router-dom';
import { Box, Typography, Button } from '@mui/material';

export default function NotFound() {
  return (
    <>
      <title>404 - העמוד לא נמצא</title>

      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h1" sx={{ fontWeight: 800, color: '#1b4332', mb: 1 }}>
          404
        </Typography>
        <Typography variant="h5" sx={{ color: 'text.secondary', mb: 4 }}>
          העמוד שחיפשת לא נמצא
        </Typography>
        <Button component={Link} to="/" variant="contained" sx={{ bgcolor: '#1b4332' }}>
          חזרה לדף הבית
        </Button>
      </Box>
    </>
  );
}