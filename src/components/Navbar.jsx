import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  
  const navItems = [
    { name: 'Home', path: '/home' },
    { name: 'About Me', path: '/about' },
    { name: 'Form (Update)', path: '/form' }
  ];

  const handleLogoClick = () => {
    navigate('/about');
  };

  return (
    <AppBar position="static" sx={{ backgroundColor: '#1976d2' }}>
      <Toolbar>
        <Typography 
          variant="h6" 
          component="div" 
          sx={{ 
            flexGrow: 1,
            cursor: 'pointer',
            '&:hover': {
              opacity: 0.8
            }
          }}
          onClick={handleLogoClick}
        >
          Student Profile
        </Typography>
        <Box sx={{ display: 'flex' }}>
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => 
                `nav-link ${isActive ? 'active-nav-link' : ''}`
              }
            >
              <Button sx={{ color: 'white', mx: 1 }}>
                {item.name}
              </Button>
            </NavLink>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;