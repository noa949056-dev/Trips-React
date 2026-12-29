import { NavLink, Outlet } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container, Box } from '@mui/material';

export default function Layout() {
  const navButtonSx = {
    color: 'white',
    fontWeight: 500,
    borderRadius: 2,
    px: 2,
    '&.active': {
      bgcolor: 'rgba(255, 255, 255, 0.22)',
      fontWeight: 700,
      textDecoration: 'underline',
      textUnderlineOffset: '6px',
    },
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f4f6f5' }}>
      <AppBar position="sticky" sx={{ bgcolor: '#1b4332' }}>
        <Toolbar sx={{ maxWidth: 1100, width: '100%', mx: 'auto', gap: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 800, flexGrow: 1 }}>
            מדריך טיולים
          </Typography>

          <Button component={NavLink} to="/" end sx={navButtonSx}>
            בית
          </Button>
          <Button component={NavLink} to="/sites" sx={navButtonSx}>
            אתרים
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ py: 4 }}>
        <Outlet />
      </Container>
    </Box>
  );
}