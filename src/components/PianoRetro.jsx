import React from 'react';
import { Box, Typography } from '@mui/material';
import RealisticKeyboard from './RealisticKeyboard.jsx';

const PianoRetro = ({ activeNotes = [] }) => {
  return (
    <Box sx={{ width: '100%', p: 2 }}>
      <Box sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        mb: 2,
        textAlign: 'center'
      }}>
        <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
          Piano Retro
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Haz clic en las teclas para tocar notas
        </Typography>
      </Box>
      <RealisticKeyboard highlightedNotes={activeNotes} />
    </Box>
  );
};

export default PianoRetro;