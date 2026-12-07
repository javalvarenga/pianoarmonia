import React, { useRef } from 'react';
import * as Tone from 'tone';
import { normalizeNote } from '../utils/scaleGenerator.ts';
import { logError } from '../utils/logger';
import { Box, Typography, Button, Stack } from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';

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

const Acorde = ({ chordDetails, chordColor }) => {
  const synthRef = useRef(null);

  const playChord = async () => {
    try {
      if (!synthRef.current) {
        synthRef.current = new Tone.PolySynth(Tone.Synth).toDestination();
      }
      await Tone.start();
      const synth = synthRef.current;
      const rawNotes = chordDetails.notes || [];
      if (rawNotes.length === 0) {
        logError('[Acorde] Sin notas para reproducir', { chord: chordDetails });
        return;
      }
      const rootNote = (chordDetails.tonic ||
        (chordDetails.symbol || '').match(/^([A-G][#b]?)/)?.[1] ||
        rawNotes[0]
      );
      const notes = notesWithOctaves(rawNotes, rootNote, 4);
      if (notes.length > 0) {
        synth.triggerAttackRelease(notes, '2n');
      } else {
        logError('[Acorde] No se pudieron calcular notas con octava', {
          rawNotes,
          rootNote,
          chord: chordDetails,
        });
      }
    } catch (err) {
      logError('[Acorde] Fallo al reproducir el acorde', {
        chord: chordDetails,
        error: err?.message ?? String(err),
      });
    }
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Stack direction="column" spacing={0.5}>
        <Typography variant="h6" sx={{ color: chordColor, fontWeight: 'bold', lineHeight: 1.2 }}>
          {chordDetails.name || chordDetails.symbol}
        </Typography>
        <Typography variant="caption" color="textSecondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <strong>Notas:</strong> {chordDetails.notes.join(', ')}
        </Typography>
      </Stack>
      <Button 
        variant="contained" 
        color="inherit"
        onClick={() => {}}
        startIcon={<PlayArrowIcon />}
        sx={{ 
          minWidth: 'auto', 
          borderRadius: '50%', 
          p: 1,
          bgcolor: 'action.hover',
          '&:hover': { bgcolor: 'action.selected' },
          display: 'none'
        }}
        aria-label={`Reproducir acorde ${chordDetails.name || chordDetails.symbol}`}
      >
        <PlayArrowIcon />
      </Button>
    </Box>
  );
};

export default Acorde;