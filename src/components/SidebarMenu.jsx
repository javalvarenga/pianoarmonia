import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { downloadLogs } from '../utils/logger';
import menuData from '../data/menu.json';
import { 
  Box, 
  List, 
  ListItemButton, 
  ListItemText, 
  Collapse, 
  Typography, 
  Button, 
  Divider,
  IconButton
} from '@mui/material';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import MusicNoteIcon from '@mui/icons-material/MusicNote';

/**
 * Componente SidebarMenu que renderiza la navegación lateral
 * basada en la estructura de niveles definida.
 */
const SidebarMenu = ({ isOpen, toggleMenu }) => {
  const navigate = useNavigate();
  const [openMenus, setOpenMenus] = useState({});

  const toggleSubMenu = (index) => {
    setOpenMenus(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const handleMenuClick = (note, child) => {
    const noteMap = {
      'DO': 'do',
      'RE': 're',
      'MI': 'mi',
      'FA': 'fa',
      'SOL': 'sol',
      'LA': 'la',
      'SI': 'si'
    };
    const routeNote = noteMap[note];
    if (routeNote) {
      navigate(`/scale/${routeNote}/${child.quality}`);
    }
  };

  return (
    <Box 
      sx={{ 
        width: 260, 
        height: '100vh', 
        display: 'flex', 
        flexDirection: 'column', 
        borderRight: '1px solid', 
        borderColor: 'divider',
        bgcolor: 'background.paper',
        opacity: 0.8,
        backdropFilter: 'blur(10px)',
        webkitBackdropFilter: 'blur(10px)',
        position: 'sticky',
        top: 0,
        left: 0,
        overflowY: 'auto',
        transition: 'transform 0.3s ease-in-out',
        ...( { 
          position: 'fixed', 
          zIndex: 1200, 
          transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
          boxShadow: 3,
          width: '100%',
          maxWidth: 260,
        } )
      }}
    >
      <Box sx={{ p: 3, textAlign: 'center', borderBottom: '1px solid', borderColor: 'divider' }}>
        <Typography variant="h6" component={Link} to="/" sx={{ 
          color: 'text.primary', 
          textDecoration: 'none', 
          fontWeight: 'bold',
          letterSpacing: 1 
        }}>
          Escalas
        </Typography>
      </Box>

      <List component="nav" sx={{ flexGrow: 1, py: 0 }}>
        {menuData.map((item, index) => (
          <React.Fragment key={index}>
            <ListItemButton 
              onClick={() => toggleSubMenu(index)}
              sx={{ borderBottom: '1px solid', borderColor: 'divider' }}
            >
              <ListItemText primary={item.note} primaryTypographyProps={{ fontWeight: 'medium' }} />
              {openMenus[index] ? <ExpandLess /> : <ExpandMore />}
            </ListItemButton>
            <Collapse in={openMenus[index]} timeout="auto" unmountOnExit>
              <List component="div" disablePadding>
                {item.submenus.map((child, childIndex) => (
                  <ListItemButton 
                    key={childIndex} 
                    onClick={() => handleMenuClick(item.note, child)}
                    sx={{ pl: 4 }}
                  >
                    <MusicNoteIcon sx={{ fontSize: 16, mr: 1, opacity: 0.6 }} />
                    <ListItemText 
                      primary={child.label} 
                      primaryTypographyProps={{ fontSize: '0.9rem', fontStyle: 'italic' }} 
                    />
                  </ListItemButton>
                ))}
              </List>
            </Collapse>
          </React.Fragment>
        ))}
      </List>

      <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
        <Button 
          fullWidth 
          variant="outlined" 
          onClick={downloadLogs}
          sx={{ textTransform: 'none', fontSize: '0.85rem' }}
        >
          Descargar logs
        </Button>
      </Box>
    </Box>
  );
};

export default SidebarMenu;