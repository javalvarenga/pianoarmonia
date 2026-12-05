import React from 'react';
import { Box, FormControl, InputLabel, Select, MenuItem } from '@mui/material';

class Selector extends React.Component {
  render() {
    return (
      <Box sx={{ minWidth: 200 }}>
        <FormControl fullWidth>
          <InputLabel id="selector-label">Selector</InputLabel>
          <Select
            labelId="selector-label"
            id="selector"
            label="Selector"
            defaultValue="option1"
          >
            <MenuItem value="option1">Opción 1</MenuItem>
            <MenuItem value="option2">Opción 2</MenuItem>
            <MenuItem value="option3">Opción 3</MenuItem>
          </Select>
        </FormControl>
      </Box>
    );
  }
}

export default Selector;