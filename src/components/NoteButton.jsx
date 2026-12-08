import React from 'react';
import { Fab } from '@mui/material';
import MusicNoteIcon from '@mui/icons-material/MusicNote';

/**
 * Botón flotante en una esquina (visual).
 */
const NoteButton = () => {
  return (
    <Fab
      color="primary"
      disabled
      aria-label="Reproducir nota de piano C4"
      sx={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 1100,
      }}
    >
      <MusicNoteIcon />
    </Fab>
  );
};

export default NoteButton;