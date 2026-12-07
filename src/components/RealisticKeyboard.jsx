import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Piano as RPiano, MidiNumbers } from 'react-piano';
import 'react-piano/dist/styles.css';
import Soundfont from 'soundfont-player';
import { Box, Typography, CircularProgress } from '@mui/material';
import { styled } from '@mui/material/styles';

/**
 * Styled components para sobrescribir los estilos de react-piano sin usar CSS externo.
 * Utilizamos el nesting de Emotion/MUI para alcanzar las clases internas de la librería.
 */
const PianoWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  
  '& .react-piano': {
    background: 'linear-gradient(180deg, #1a1208 0%, #0d0804 100%)',
    borderRadius: '8px',
    padding: '10px 8px 12px',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.7), 0 2px 8px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(212, 136, 42, 0.1), inset 0 -2px 0 rgba(0, 0, 0, 0.4)',
    border: '2px solid #3a2c18',
    minHeight: '120px',
  },

  '& .react-piano__key': {
    borderRadius: '0 0 4px 4px',
    transition: 'background 0.08s ease, box-shadow 0.08s ease, transform 0.05s ease',
  },

  '& .react-piano__key--natural': {
    background: 'linear-gradient(180deg, #faf6ec 0%, #f0e8d0 55%, #e0d4b8 88%, #c8b890 100%)',
    border: '1px solid #4a3820',
    borderTop: '1px solid #5a4830',
    boxShadow: 'inset 0 -6px 8px rgba(0, 0, 0, 0.12), inset 1px 0 0 rgba(255, 255, 240, 0.3), inset -1px 0 0 rgba(80, 60, 30, 0.2), 0 3px 0 #6a5a35, 0 5px 6px rgba(0, 0, 0, 0.4)',
    '&:not(:last-child)': {
      borderRight: '1px solid #8a7858',
    },
    '&:hover': {
      background: 'linear-gradient(180deg, #fff8ee 0%, #f5edd8 55%, #e8dcc0 88%, #d0c098 100%)',
    },
  },

  '& .react-piano__key--accidental': {
    background: 'linear-gradient(180deg, #2a2420 0%, #1a1612 15%, #0a0806 50%, #050402 90%, #1a1612 100%)',
    border: '1px solid #000',
    borderTop: '1px solid #3a342e',
    boxShadow: 'inset 0 -4px 6px rgba(255, 255, 255, 0.03), inset 0 2px 3px rgba(255, 255, 255, 0.08), 0 4px 0 #000, 0 6px 8px rgba(0, 0, 0, 0.6)',
    zIndex: 2,
    '&:hover': {
      background: 'linear-gradient(180deg, #3a342e 0%, #2a2420 15%, #1a1612 50%, #0a0806 90%, #2a2420 100%)',
    },
  },

  '& .react-piano__key--active.react-piano__key--natural': {
    background: 'linear-gradient(180deg, #fce5b8 0%, #f0c060 40%, #d4882a 70%, #b87020 100%) !important',
    borderColor: '#8a5810 !important',
    boxShadow: '0 0 14px #f0a040, 0 0 28px rgba(212, 136, 42, 0.3), inset 0 0 8px rgba(255, 200, 80, 0.4), 0 3px 0 #6a4a18, 0 5px 8px rgba(0, 0, 0, 0.4) !important',
    transform: 'translateY(2px)',
    '&:hover': {
      background: 'linear-gradient(180deg, #ffe8c8 0%, #f5c870 40%, #d4882a 70%, #b87020 100%) !important',
    },
  },

  '& .react-piano__key--active.react-piano__key--accidental': {
    background: 'linear-gradient(180deg, #8a5810 0%, #b87020 15%, #d4882a 40%, #a06018 80%, #6a4008 100%) !important',
    borderColor: '#5a3808 !important',
    boxShadow: '0 0 16px #f0a040, 0 0 32px rgba(212, 136, 42, 0.35), inset 0 0 6px rgba(255, 200, 80, 0.3), 0 4px 0 #4a3008, 0 6px 10px rgba(0, 0, 0, 0.5) !important',
    transform: 'translateY(2px)',
    '&:hover': {
      background: 'linear-gradient(180deg, #9a6818 0%, #c87828 15%, #d4882a 40%, #a06018 80%, #6a4008 100%) !important',
    },
  },
}));

const SoundfontProvider = ({
  instrumentName = 'acoustic_grand_piano',
  onAudioError,
  render,
}) => {
  const [instrument, setInstrument] = useState(null);
  const [error, setError] = useState(null);
  const audioContextRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) {
      const msg = 'AudioContext no disponible en este navegador';
      setError(msg);
      onAudioError?.(msg);
      return;
    }

    if (!audioContextRef.current) {
      audioContextRef.current = new AC();
    }
    const ac = audioContextRef.current;

    Soundfont.instrument(ac, instrumentName)
      .then((inst) => {
        if (!cancelled) {
          setInstrument(inst);
          setError(null);
        }
      })
      .catch((err) => {
        const msg = `No se pudo cargar el soundfont "${instrumentName}"`;
        if (!cancelled) setError(msg);
        onAudioError?.(msg, err);
      });

    return () => {
      cancelled = true;
    };
  }, [instrumentName, onAudioError]);

  const playNote = useCallback(
    (midiNumber) => {
      if (error) return; // No intentar reproducir si hay un error de carga
      if (audioContextRef.current?.state === 'suspended') {
        audioContextRef.current.resume();
      }
      if (instrument) {
        try {
          instrument.play(midiNumber);
        } catch (err) {
          onAudioError?.(`Error al reproducir nota MIDI ${midiNumber}`, err);
        }
      } else {
        onAudioError?.(`Intento de reproducción sin instrumento cargado (MIDI ${midiNumber})`);
      }
    },
    [instrument, onAudioError, error],
  );

  const stopNote = useCallback(
    (midiNumber) => {
      if (instrument) instrument.stop(midiNumber);
    },
    [instrument],
  );

  const stopAllNotes = useCallback(() => {
    if (instrument) instrument.stop();
  }, [instrument]);

  return render({
    isLoading: !instrument && !error,
    error,
    playNote,
    stopNote,
    stopAllNotes,
  });
};

function useContainerWidth() {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const measure = () => setWidth(el.clientWidth);
    measure();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    } else {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }
  }, []);

  return [ref, width];
}

const RealisticKeyboard = ({ highlightedNotes = [], onAudioError }) => {
  const firstNote = MidiNumbers.fromNote('C4');
  const lastNote = MidiNumbers.fromNote('B5');
  const [containerRef, containerWidth] = useContainerWidth();

  const highlightedMidis = (highlightedNotes || [])
    .map((n) => {
      try { return MidiNumbers.fromNote(n); } catch (e) { return null; }
    })
    .filter((m) => m !== null);

  const [playedNotes, setPlayedNotes] = useState(new Set());

  const onPlayNoteInput = useCallback((midiNumber) => {
    setPlayedNotes((prev) => {
      const next = new Set(prev);
      next.add(midiNumber);
      return next;
    });
  }, []);

  const onStopNoteInput = useCallback((midiNumber) => {
    setPlayedNotes((prev) => {
      const next = new Set(prev);
      next.delete(midiNumber);
      return next;
    });
  }, []);

  const activeNotes = [
    ...new Set([...highlightedMidis, ...Array.from(playedNotes)]),
  ];

  const pianoWidth = containerWidth > 0 ? containerWidth : 900;

  return (
    <SoundfontProvider
      instrumentName="acoustic_grand_piano"
      onAudioError={onAudioError}
      render={({ isLoading, error, playNote, stopNote }) => (
        <Box 
          ref={containerRef} 
          sx={{ 
            width: '100%', 
            display: 'flex', 
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center', 
            padding: '0.5rem 0 1rem', 
            overflowX: 'auto', 
            overflowY: 'hidden',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          {isLoading && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <CircularProgress size={24} />
              <Typography variant="body2" color="text.secondary">Cargando sonido...</Typography>
            </Box>
          )}

          {error && (
            <Box 
              sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 1, 
                mb: 2, 
                p: 1.5, 
                borderRadius: 1, 
                bgcolor: 'error.light', 
                color: 'error.contrastText',
                border: '1px solid',
                borderColor: 'error.main'
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                ⚠️ {error}
              </Typography>
            </Box>
          )}

          <Box>
            <PianoWrapper>
              <RPiano
                noteRange={{ first: firstNote, last: lastNote }}
                activeNotes={activeNotes}
                playNote={playNote}
                stopNote={stopNote}
                onPlayNoteInput={onPlayNoteInput}
                onStopNoteInput={onStopNoteInput}
                keyWidthToHeight={0.33}
                width={pianoWidth}
              />
            </PianoWrapper>
          </Box>
        </Box>
      )}
    />
  );
};

export default RealisticKeyboard;