import React from 'react';
import { Fab } from '@mui/material';
import MusicNoteIcon from '@mui/icons-material/MusicNote';

/**
 * Botón flotante en una esquina que, al pulsarse,
 * reproduce una nota completa de piano (C4).
 * NOTA: Lógica de audio eliminada por requerimiento.
 */
const NoteButton = () => {
  return (
    <Fab
      color="primary"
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