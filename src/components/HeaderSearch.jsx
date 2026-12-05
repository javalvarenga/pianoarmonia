import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { collections } from '../data/collections.js';
import { 
  TextField, 
  Autocomplete, 
  Box, 
  Typography 
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

// Mapeo de nota (notación inglesa) a la etiqueta en español usada en las rutas
const NOTE_TO_ROUTE = {
  c: 'do',
  d: 're',
  e: 'mi',
  f: 'fa',
  g: 'sol',
  a: 'la',
  b: 'si',
};

const HeaderSearch = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (normalizedQuery === '') {
      setResults([]);
      return;
    }

    const filtered = collections.filter(collection => {
      const name = (collection.name || '').toLowerCase();
      const description = (collection.description || '').toLowerCase();
      const id = (collection.id || '').toLowerCase();
      return (
        name.includes(normalizedQuery) ||
        description.includes(normalizedQuery) ||
        id.includes(normalizedQuery)
      );
    });

    setResults(filtered.slice(0, 12));
  }, [query]);

  const buildRoute = (collection) => {
    const [noteKey, ...modeParts] = collection.id.split('-');
    const routeNote = NOTE_TO_ROUTE[noteKey];
    const mode = modeParts.join('-');
    if (!routeNote || !mode) return null;
    return `/scale/${routeNote}/${mode}`;
  };

  const handleSelect = (collection) => {
    const route = buildRoute(collection);
    if (route) {
      setQuery('');
      navigate(route);
    }
  };

  return (
    <Autocomplete
      sx={{ width: { xs: '100%', sm: 300 }, maxWidth: 500 }}
      options={results}
      getOptionLabel={(option) => option.name}
      onInputChange={(event, newInputValue) => {
        setQuery(newInputValue);
      }}
      onChange={(event, newValue) => {
        if (newValue) handleSelect(newValue);
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder="Buscar colección..."
          variant="outlined"
          size="small"
          InputProps={{
            ...params.InputProps,
            startAdornment: (
              <Box sx={{ display: 'flex', alignItems: 'center', mr: 1 }}>
                <SearchIcon fontSize="small" />
              </Box>
            ),
          }}
          sx={{ 
            '& .MuiOutlinedInput-root': { 
              borderRadius: 2,
              backgroundColor: 'rgba(0,0,0,0.02)' 
            } 
          }}
        />
      )}
      renderOption={(props, option) => (
        <Box component="li" {...props} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', py: 1 }}>
          <Typography variant="body1" sx={{ fontWeight: 500 }}>{option.name}</Typography>
          {option.description && (
            <Typography variant="caption" color="text.secondary">{option.description}</Typography>
          )}
        </Box>
      )}
    />
  );
};

export default HeaderSearch;
