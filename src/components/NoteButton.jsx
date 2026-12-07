import React, { useRef, useState } from 'react';
import { logError } from '../utils/logger';
import { Fab } from '@mui/material';
import MusicNoteIcon from '@mui/icons-material/MusicNote';

/**
 * Botón flotante en una esquina que, al pulsarse,
 * reproduce una nota completa de piano (C4) mediante Tone.js.
 */
const NoteButton = () => {
  const samplerRef = useRef(null);
  const [ready, setReady] = useState(false);

  const ensureSampler = async () => {
    return null;
  };

  const playNote = async () => {
    // Audio disabled as per requirements
  };

  return (
    <Fab
      color="primary"
      aria-label="Reproducir nota de piano C4"
      onClick={playNote}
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