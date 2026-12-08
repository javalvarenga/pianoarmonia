import React from 'react';
import { Fab } from '@mui/material';
import MusicNoteIcon from '@mui/icons-material/MusicNote';

/**
 * Botón flotante en una esquina que, al pulsarse,
 * ya no reproduce audio.
 */
const NoteButton = () => {
  return (
    <Fab
      color="primary"
      aria-label="Reproducir nota de piano C4"
      onClick={() => {}}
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