import React from 'react';
import { 
  Box, 
  Typography, 
  Container, 
  Grid, 
  Paper, 
  Chip, 
  Divider,
  Button
} from '@mui/material';
import RealisticKeyboard from '../components/RealisticKeyboard.jsx';

const Home = () => {
  return (
    <Container maxWidth="md">
      <Box sx={{ textAlign: 'center', my: 6 }}>
        <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 300, color: 'text.primary' }}>
          PianoArmonia
        </Typography>
        <Divider sx={{ width: '60px', mx: 'auto', mb: 3, borderBottomWidth: 2, borderColor: 'primary.main' }} />
        <Typography variant="h6" color="textSecondary" sx={{ mb: 4, fontWeight: 400 }}>
          Explora escalas musicales y acordes
        </Typography>
      </Box>

      <Box sx={{ mb: 6 }}>
        <Grid container spacing={3} justifyContent="center">
          {['DO', 'RE', 'MI', 'FA', 'SOL', 'LA', 'SI'].map((note) => (
            <Grid item key={note} xs={6} sm={4} md={3}>
              <Paper 
                elevation={0} 
                sx={{ 
                  p: 3, 
                  textAlign: 'center', 
                  borderRadius: 4, 
                  bgcolor: 'background.paper', 
                  border: '1px solid',
                  borderColor: 'divider',
                  transition: 'all 0.3s ease',
                  '&:hover': { 
                    boxShadow: '0px 8px 24px rgba(0,0,0,0.08)', 
                    borderColor: 'primary.light',
                    transform: 'translateY(-4px)'
                  }
                }}
              >
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, color: 'text.primary' }}>
                  {note}
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {['Mayor', 'Menor', 'Blues'].map(mode => (
                    <Button 
                      key={mode}
                      variant="text" 
                      size="small" 
                      sx={{ 
                        textTransform: 'none', 
                        fontSize: '0.8rem',
                        color: 'text.secondary',
                        '&:hover': { color: 'primary.main', bgcolor: 'primary.lighter' } 
                      }}
                    >
                      {mode}
                    </Button>
                  ))}
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Paper 
        elevation={0} 
        sx={{ 
          p: { xs: 3, md: 6 }, 
          borderRadius: 6, 
          bgcolor: 'grey.50', 
          border: '1px solid',
          borderColor: 'divider', 
          textAlign: 'center' 
        }}
      >
        <Typography variant="subtitle2" color="textSecondary" sx={{ mb: 4, textTransform: 'uppercase', letterSpacing: 2, fontWeight: 500 }}>
          Do Mayor — Tónica · Tercera · Quinta
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', overflowX: 'auto', py: 2 }}>
          <RealisticKeyboard highlightedNotes={['C4', 'E4', 'G4']} />
        </Box>
      </Paper>
    </Container>
  );
};

export default Home;
