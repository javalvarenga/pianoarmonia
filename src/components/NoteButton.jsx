import React from 'react';
import { Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

const NoteButton = styled(Box)(({ theme }) => ({
  padding: '8px 12px',
  borderRadius: '8px',
  backgroundColor: 'rgba(255, 255, 255, 0.5)',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  backdropFilter: 'blur(4px)',
  boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
  cursor: 'default',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'all 0.2s ease',
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
  },
}));

const NoteButtonComponent = ({ note, color }) => {
  return (
    <NoteButton sx={{ color: color, fontWeight: 'bold' }}>
      {note}
    </NoteButton>
  );
};

export default NoteButtonComponent;