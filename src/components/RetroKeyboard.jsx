import { useEffect, useRef, useState } from 'react';
import { normalizeNote } from '../utils/scaleGenerator.ts';
import { Box, Typography, styled } from '@mui/material';

const NOTE_LAYOUT = [
  { note: 'C', whiteIndex: 0, hasBlack: true, blackNote: 'C#' },
  { note: 'D', whiteIndex: 1, hasBlack: true, blackNote: 'D#' },
  { note: 'E', whiteIndex: 2, hasBlack: false },
  { note: 'F', whiteIndex: 3, hasBlack: true, blackNote: 'F#' },
  { note: 'G', whiteIndex: 4, hasBlack: true, blackNote: 'G#' },
  { note: 'A', whiteIndex: 5, hasBlack: true, blackNote: 'A#' },
  { note: 'B', whiteIndex: 6, hasBlack: false },
];

const WHITE_COUNT = 14;

const CHORD_COLORS = [
  '#5b9bd5', '#e07b5b', '#5bbd72', '#b85bd5', '#d5c25b', '#5bd5c0', '#d55b8a', '#8b9b5b',
];

const PianoRowContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  mb: 2,
}));

const PianoKeysContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  width: '100%',
  height: 'clamp(220px, 36vh, 340px)',
  background: '#0a0806',
  borderRadius: '8px',
  padding: 'clamp(6px, 1vw, 10px)',
  boxSizing: 'border-box',
  border: '2px solid #3a2c18',
  boxShadow: 'inset 0 2px 8px rgba(0, 0, 0, 0.6), 0 4px 12px rgba(0, 0, 0, 0.5)',
  
  [theme.breakpoints.down('md')]: {
    height: 'clamp(180px, 30vh, 280px)',
  },
  [theme.breakpoints.down('sm')]: {
    height: 'clamp(160px, 26vh, 240px)',
  },
}));

const Key = styled(Box)(({ theme, isWhite, isChordNote, color, whiteIndex }) => {
  const whiteW = 'clamp(38px, calc((100% - 20px) / 14), 160px)';
  const blackW = 'calc(var(--white-w, 50px) * 0.62)';
  const blackH = 'calc(100% * 0.62)';

  return {
    position: 'absolute',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
    userSelect: 'none',
    borderRadius: '0 0 8px 8px',
    transition: 'transform 0.06s ease, filter 0.1s ease',
    
    ...(isWhite ? {
      left: `calc(10px + ${whiteIndex} * var(--white-w, 50px))`,
      width: 'var(--white-w, 50px)',
      height: '100%',
      zIndex: 1,
      background: isChordNote 
        ? `color-mix(in srgb, ${color} 50%, #d4c8a0)` 
        : '#d4c8a0',
      border: '1px solid #2a2218',
      boxShadow: '0 4px 0 #6a5a35, inset 0 -4px 0 rgba(0, 0, 0, 0.1)',
      color: '#2a2218',
      '&:hover': { filter: 'brightness(1.08)' },
      '&:active': { transform: 'translateY(4px)', background: '#c0b488' },
    } : {
      left: `calc(10px + (${whiteIndex} + 1) * var(--white-w, 50px) - ${blackW} / 2)`,
      width: blackW,
      height: blackH,
      zIndex: 2,
      background: isChordNote 
        ? `color-mix(in srgb, ${color} 65%, #0d0d0d)` 
        : '#0d0d0d',
      border: '1px solid #000',
      color: '#b8a888',
      boxShadow: '0 5px 0 #000, inset 0 -5px 10px rgba(255, 255, 255, 0.05)',
      '&:hover': { filter: 'brightness(1.4)' },
      '&:active': { transform: 'translateY(4px)', background: '#1a1a1a' },
    }),
  };
});

function buildKeys(chordNotes, color) {
  const keys = [];
  const normalizedChordNotes = chordNotes.map((n) => normalizeNote(n));
  const noteSet = new Set(normalizedChordNotes);

  for (let octave = 0; octave < 2; octave++) {
    NOTE_LAYOUT.forEach((entry) => {
      const globalWhiteIndex = octave * 7 + entry.whiteIndex;
      const noteName = entry.note + (octave + 4);
      const isChordNote = noteSet.has(noteName);

      keys.push({
        type: 'white',
        note: noteName,
        whiteIndex: globalWhiteIndex,
        isChordNote,
        color,
        label: isChordNote ? entry.note : '',
      });

      if (entry.hasBlack) {
        const blackNoteName = entry.blackNote + (octave + 4);
        const isBlackChord = noteSet.has(blackNoteName);
        keys.push({
          type: 'black',
          note: blackNoteName,
          whiteIndex: globalWhiteIndex,
          isChordNote: isBlackChord,
          color,
          label: isBlackChord ? entry.blackNote : '',
        });
      }
    });
  }
  return keys;
}

function PianoRow({ chordName, chordNotes, color, onNotePress, activeNotes }) {
  const keys = buildKeys(chordNotes, color);

  return (
    <PianoRowContainer>
      {chordName && (
        <Typography 
          variant="subtitle1" 
          sx={{ 
            fontWeight: 'bold', 
            color: 'primary.main', 
            mb: 1, 
            textShadow: '0 0 6px rgba(212, 136, 42, 0.3)' 
          }}
        >
          {chordName}
        </Typography>
      )}
      <PianoKeysContainer sx={{ '--white-w': `calc((100% - 20px) / ${WHITE_COUNT})` }}>
        {keys.map((key) => {
          const isActive = activeNotes && activeNotes.has(key.note);
          return (
            <Key
              key={key.note}
              isWhite={key.type === 'white'}
              isChordNote={key.isChordNote}
              color={key.color}
              whiteIndex={key.whiteIndex}
              sx={{
                boxShadow: isActive 
                  ? '0 0 15px #f0a040, inset 0 0 10px rgba(212, 136, 42, 0.5)' 
                  : undefined,
                transform: isActive ? 'translateY(4px)' : undefined,
              }}
              onMouseDown={() => onNotePress && onNotePress(key.note)}
              onTouchStart={(e) => {
                e.preventDefault();
                onNotePress && onNotePress(key.note);
              }}
            >
              {key.label && (
                <Typography 
                  variant="caption" 
                  sx={{ 
                    pointerEvents: 'none', 
                    fontWeight: 'bold', 
                    opacity: 0.6,
                    mb: 1 
                  }}
                >
                  {key.label}
                </Typography>
              )}
            </Key>
          );
        })}
      </PianoKeysContainer>
    </PianoRowContainer>
  );
}

export default function RetroKeyboard({
  chords = [],
  onNotePress,
  activeNotes,
}) {
  const [activeSet, setActiveSet] = useState(activeNotes || new Set());

  useEffect(() => {
    if (activeNotes) setActiveSet(activeNotes);
  }, [activeNotes]);

  if (chords.length > 0) {
    return (
      <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center', p: 1 }}>
        <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 2 }}>
          {chords.map((chord, index) => (
            <PianoRow
              key={chord.name || index}
              chordName={chord.name}
              chordNotes={chord.notes || []}
              color={CHORD_COLORS[index % CHORD_COLORS.length]}
              onNotePress={onNotePress}
              activeNotes={activeSet}
            />
          ))}
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center', p: 1 }}>
      <PianoRow
        chordName=""
        chordNotes={[]}
        color="#5b9bd5"
        onNotePress={onNotePress}
        activeNotes={activeSet}
      />
    </Box>
  );
}