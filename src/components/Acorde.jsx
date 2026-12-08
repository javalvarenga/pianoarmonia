import React from 'react';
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
  const playChord = async () => {
    try {
      await Tone.start();
      const notes = notesWithOctaves(chordDetails.notes, chordDetails.root);
      const synth = new Tone.PolySynth(Tone.Synth).toDestination();
      synth.triggerAttackRelease(notes, '4n');
    } catch (err) {
      logError('Error playing chord', err);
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
        size="small" 
        startIcon={<PlayArrowIcon />} 
        onClick={playChord}
        sx={{ 
          backgroundColor: chordColor, 
          '&:hover': { backgroundColor: chordColor, filter: 'brightness(0.9)' },
          textTransform: 'none',
          minWidth: 'auto',
          px: 1
        }}
      >
        Play
      </Button>
    </Box>
  );
};

export default Acorde;