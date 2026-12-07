import React, { useRef, useState } from 'react';
import * as Tone from 'tone';
import { logError } from '../utils/logger';
import { Fab } from '@mui/material';
import MusicNoteIcon from '@mui/icons-material/MusicNote';

/**
 * Botón flotante en una esquina que, al pulsarse,
 * reproduce una nota completa de piano (C4) mediante Tone.js.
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
        display: 'none'
      }}
    >
      <MusicNoteIcon />
    </Fab>
  );
};

export default NoteButton;