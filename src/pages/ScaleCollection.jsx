import React from 'react';
import { useParams } from 'react-router-dom';
import { Box, Container, Typography, Paper } from '@mui/material';
import CollectionList from '../components/CollectionList.jsx';
import Piano from '../components/Piano.jsx';
import { collections } from '../data/collections.js';

const ScaleCollection = () => {
  const { note, mode } = useParams();
  
  const noteMap = {
    'do': `c-${mode}`,
    're': `d-${mode}`,
    'mi': `e-${mode}`,
    'fa': `f-${mode}`,
    'sol': `g-${mode}`,
    'la': `a-${mode}`,
    'si': `b-${mode}`
  };
  
  const collectionId = noteMap[note] || '';
  const collection = collections.find(c => c.id === collectionId);
  
  const filteredCollection = collection ? {
    ...collection,
    chords: collection.chords
  } : null;
  
  const firstRoot = filteredCollection?.chords?.[0];
  const firstChord = firstRoot?.chords?.[0];
  const scaleProp = firstRoot ? `${firstRoot.note} ${mode}` : `${note} ${mode}`;
  const chordProp = firstChord ? `${firstRoot.note}${firstChord.quality}` : undefined;
  
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {filteredCollection ? (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <CollectionList data={[filteredCollection]} />
          <Paper elevation={2} sx={{ p: 3, textAlign: 'center', borderRadius: 4 }}>
            <Piano 
              scale={scaleProp}
              chord={chordProp}
            />
          </Paper>
        </Box>
      ) : (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" color="textSecondary">
            No se encontraron acordes para la escala seleccionada.
          </Typography>
        </Box>
      )}
    </Container>
  );
};

export default ScaleCollection;