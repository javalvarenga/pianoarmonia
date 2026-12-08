import React from 'react';
import * as Tone from 'tone';
import { logError } from '../utils/logger';
import { Fab } from '@mui/material';
import MusicNoteIcon from '@mui/icons-material/MusicNote';

/**
 * Botón flotante en una esquina que, al pulsarse,
 * reproduce una nota completa de piano (C4) mediante Tone.js.
 */
const NoteButton = () => {
  const playNote = async () => {
    try {
      await Tone.start();
      const synth = new Tone.Synth().toDestination();
      synth.triggerAttackRelease('C4', '8n');
    } catch (err) {
      logError('Error playing note', err);
    }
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