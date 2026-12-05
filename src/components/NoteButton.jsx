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
  const samplerRef = useRef(null);
  const [ready, setReady] = useState(false);

  const ensureSampler = async () => {
    if (samplerRef.current) return samplerRef.current;

    await Tone.start();

    const sampler = new Tone.Sampler({
      urls: {
        C4: 'C4.mp3',
      },
      baseUrl: 'https://tonejs.github.io/audio/salamander/',
      onload: () => setReady(true),
    }).toDestination();

    samplerRef.current = sampler;
    return sampler;
  };

  const playNote = async () => {
    try {
      const sampler = await ensureSampler();

      if (!sampler.loaded) {
        await new Promise((resolve) => {
          const check = () => {
            if (sampler.loaded) {
              resolve();
            } else {
              setTimeout(check, 50);
            }
          };
          check();
        });
      }

      setReady(true);
      sampler.triggerAttackRelease('C4', '2n');
    } catch (err) {
      logError('[NoteButton] Fallo al reproducir nota C4', {
        error: err?.message ?? String(err),
        ready,
      });
      setReady(false);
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