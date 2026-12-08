import React from 'react';
import { Fab } from '@mui/material';
import MusicNoteIcon from '@mui/icons-material/MusicNote';

/**
 * Botón flotante en una esquina que muestra un icono de nota musical.
 * (Lógica de reproducción eliminada por requerimiento).
 */
const NoteButton = () => {
  return (
    <Fab
      color="primary"
      aria-label="Icono de nota musical"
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