import React from 'react';
import { 
  Box, 
  Typography, 
  Container, 
  Grid, 
  Paper, 
  Chip, 
  Divider 
} from '@mui/material';
import RealisticKeyboard from '../components/RealisticKeyboard.jsx';

const Home = () => {
  return (
    <Container maxWidth="md">
      <Box sx={{ textAlign: 'center', my: 6 }}>
        <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 300, color: '#444' }}>
          PianoArmonia
        </Typography>
        <Divider sx={{ width: '60px', mx: 'auto', mb: 3, borderBottomWidth: 2, borderColor: 'primary.main' }} />
        <Typography variant="h6" color="textSecondary" sx={{ mb: 4, fontWeight: 400 }}>
          Explora escalas musicales y acordes
        </Typography>
      </Box>

      <Box sx={{ mb: 6 }}>
        <Grid container spacing={2} justifyContent="center">
          {['DO', 'RE', 'MI', 'FA', 'SOL', 'LA', 'SI'].map((note) => (
            <Grid item key={note}>
              <Paper 
                elevation={0} 
                sx={{ 
                  p: 2, 
                  textAlign: 'center', 
                  borderRadius: 3, 
                  bgcolor: '#fff', 
                  border: '1px solid #eee',
                  transition: '0.2s',
                  '&:hover': { boxShadow: '0px 4px 12px rgba(0,0,0,0.05)', borderColor: 'primary.main' }
                }}
              >
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                  {note}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                  <Chip label="Mayor" size="small" variant="outlined" clickable />
                  <Chip label="Menor" size="small" variant="outlined" clickable />
                  <Chip label="Blues" size="small" variant="outlined" clickable />
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Paper 
        elevation={0} 
        sx={{ 
          p: 4, 
          borderRadius: 4, 
          bgcolor: '#fafafa', 
          border: '1px solid #eee', 
          textAlign: 'center' 
        }}
      >
        <Typography variant="subtitle2" color="textSecondary" sx={{ mb: 3, textTransform: 'uppercase', letterSpacing: 1 }}>
          Do Mayor — Tónica · Tercera · Quinta
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <RealisticKeyboard highlightedNotes={['C4', 'E4', 'G4']} />
        </Box>
      </Paper>
    </Container>
  );
};

export default Home;
