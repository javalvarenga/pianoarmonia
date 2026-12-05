import React from 'react';
import { Box, Typography, Paper, Grid, Divider } from '@mui/material';
import Piano from './Piano.jsx';
import Acorde from './Acorde.jsx';
import { Chord } from '@tonaljs/tonal';
import { getChordName, getScaleNotesFromIntervals } from '../utils/scaleGenerator.ts';

/**
 * Componente CollectionList que renderiza una lista de colecciones musicales
 * estructuradas por Colección -> Nota Raíz (chords) -> Acorde (qualities).
 */
const CollectionList = ({ data = [] }) => {
  const getColorByDegree = (degree) => {
    const colorMap = {
      1: '#FF6B6B', 2: '#4ECDC4', 3: '#45B7D1', 4: '#96CEB4',
      5: '#FFEAA7', 6: '#DDA0DD', 7: '#98D8C8', 8: '#F7DC6F',
      9: '#BB8FCE', 10: '#85C1E9', 11: '#F8C471', 12: '#82E0AA'
    };
    return colorMap[degree] || '#CCCCCC';
  };

  const validCollections = data.filter(collection => 
    collection.chords && collection.chords.length > 0
  );

  if (validCollections.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="h4" gutterBottom>Colecciones Musicales</Typography>
        <Typography color="textSecondary">No hay colecciones definidas.</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%' }}>
      <Typography variant="h4" align="center" gutterBottom sx={{ mb: 4 }}>
        Colecciones Musicales
      </Typography>
      {validCollections.map((collection) => {
        const tonic = collection.chords[0]?.note;
        const scaleNotes = tonic && collection.mode
          ? getScaleNotesFromIntervals(tonic, collection.mode)
          : [];
        const scaleLabel = tonic && collection.mode
          ? `${tonic} ${collection.mode}`
          : '';

        return (
          <Paper key={collection.id} elevation={3} sx={{ p: 3, mb: 4, borderRadius: 4 }}>
            <Typography variant="h5" color="primary" gutterBottom sx={{ fontWeight: 'bold' }}>
              {collection.name}
            </Typography>
            
            {scaleNotes.length > 0 && (
              <Box sx={{ my: 3, display: 'flex', justifyContent: 'center' }}>
                <Piano
                  scale={scaleLabel}
                  scaleNotes={scaleNotes}
                />
              </Box>
            )}
            
            <Divider sx={{ my: 3 }} />
            
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {collection.chords && collection.chords.length > 0 ? (
                collection.chords.map((rootNote) => (
                  rootNote.chords && rootNote.chords.length > 0 ? (
                    rootNote.chords.map((chord, chordIndex) => {
                      const chordSymbol = chord.chordSymbol || getChordName(rootNote.note, collection.mode, chord.degree);
                      const chordDetails = Chord.get(chordSymbol);
                      const chordColor = chord.color || getColorByDegree(chord.degree || (chordIndex % 12) + 1);
                      
                      return (
                        <Grid container spacing={2} key={`${collection.id}-${rootNote.note}-${chord.quality}`} 
                              alignItems="center" sx={{ p: 1, borderRadius: 2, '&:hover': { bgcolor: 'action.hover' } }}>
                          <Grid item xs={12} sm={4}>
                            <Acorde chordDetails={chordDetails} chordColor={chordColor} />
                          </Grid>
                          <Grid item xs={12} sm={8} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                            <Box sx={{ width: '100%', maxWidth: 500 }}>
                              <Piano 
                                scale={`${rootNote.note} ${chord.quality}`}
                                chord={chordSymbol}
                              />
                            </Box>
                          </Grid>
                        </Grid>
                      );
                    })
                  ) : null
                ))
              ) : (
                <Typography color="textSecondary" align="center">
                  No hay acordes definidos para esta colección.
                </Typography>
              )}
            </Box>
          </Paper>
        );
      })}
    </Box>
  );
};

export default CollectionList;
