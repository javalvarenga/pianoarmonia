import React, { useMemo, useCallback } from 'react';
import { Chord } from '@tonaljs/tonal';
import { normalizeNote } from '../utils/scaleGenerator.ts';
import { logError } from '../utils/logger';
import { Box, Typography } from '@mui/material';
import RealisticKeyboard from './RealisticKeyboard.jsx';

const NOTE_ORDER = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

function notesWithOctaves(chordNotes, rootNote, baseOctave = 4) {
  if (!rootNote || chordNotes.length === 0) return [];
  const normalizedRoot = normalizeNote(rootNote);
  const rootIndex = NOTE_ORDER.indexOf(normalizedRoot);
  if (rootIndex < 0) return [];

  return chordNotes.map((note) => {
    const normalized = normalizeNote(note);
    const noteIndex = NOTE_ORDER.indexOf(normalized);
    const octave = noteIndex >= rootIndex ? baseOctave : baseOctave + 1;
    return `${normalized}${octave}`;
  });
}

const Piano = ({ scale, chord, notas = [], scaleNotes = [] }) => {
  const chordNotes = useMemo(
    () => (chord ? Chord.get(chord).notes ?? [] : []),
    [chord],
  );

  const rootNote = useMemo(() => {
    if (!chord) return null;
    return chord.match(/^([A-G][#b]?)/)?.[1] ?? null;
  }, [chord]);

  const scaleRoot = useMemo(() => {
    if (scaleNotes.length > 0) return scaleNotes[0];
    return null;
  }, [scaleNotes]);

  const highlighted = useMemo(() => {
    const fromChord = notesWithOctaves(chordNotes, rootNote, 4);
    const fromScale = notesWithOctaves(scaleNotes, scaleRoot, 4);
    const normalizedNotas = notas.map((n) => normalizeNote(n));
    return [...new Set([...fromScale, ...fromChord, ...normalizedNotas])];
  }, [chordNotes, rootNote, notas, scaleNotes, scaleRoot]);

  const handleAudioError = useCallback(
    (message, details) => {
      logError(`[Piano] ${message}`, details);
    },
    [],
  );

  return (
    <Box 
      sx={{ 
        bgcolor: 'background.default', 
        borderRadius: 2, 
        p: { xs: 1, sm: 2 }, 
        border: '1px solid', 
        borderColor: 'divider',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      {scale && (
        <Typography 
          variant="caption" 
          sx={{ 
            display: 'block', 
            textAlign: 'center', 
            mb: 1, 
            color: 'text.secondary' 
          }}
        >
          Escala: {scale}
        </Typography>
      )}
      <Box 
        sx={{ 
          width: '100%', 
          textAlign: 'center', 
          overflowX: 'auto', 
          overflowY: 'hidden', 
          display: 'flex', 
          justifyContent: 'center',
          minWidth: 0 
        }}
      >
        <RealisticKeyboard highlightedNotes={highlighted} onAudioError={handleAudioError} />
      </Box>
    </Box>
  );
};

export default Piano;