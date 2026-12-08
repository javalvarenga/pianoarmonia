import React from 'react';
import { Box, Typography, Stack } from '@mui/material';

const Acorde = ({ chordDetails, chordColor }) => {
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
    </Box>
  );
};

export default Acorde;