import { AppBar, Toolbar, Typography, Box, Button, Container } from '@mui/material';
import LoginIcon from '@mui/icons-material/Login';
import CallMissedOutgoingTwoToneIcon from '@mui/icons-material/CallMissedOutgoingTwoTone';

export default function Header() {
  return (
    <Container>
      <AppBar
        position="static"
        sx={{
          bgcolor: '#0a0a0a',
          borderRadius: '0px 0px 15px 15px',
          boxShadow: 'none'
        }}
      >
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>

          <Box sx={{ display: 'flex' }}>
            <CallMissedOutgoingTwoToneIcon/>
            <Typography variant="h6" sx={{ color: '#7c2807', fontWeight: 'bold' }}>
              Going
            </Typography>

            <Typography variant="h6" sx={{ color: '#f7f6f5', fontWeight: 'bold' }}>
              Up
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button color="text">Projects</Button>
            <Button color="text">About</Button>
            <Button color="text">Contact</Button>
          </Box>

          <Box sx={{ bgcolor: '#7c2807', borderRadius: '10px' }}>
            <Button sx={{ color: '#ffffff' }}>
              
              Login
              <LoginIcon/>
            </Button>
          </Box>

        </Toolbar>
      </AppBar>
    </Container>
  );
}
