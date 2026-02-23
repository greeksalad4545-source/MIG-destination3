package src/layout
import React, { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import Fab from '@mui/material/Fab';
import HomeIcon from '@mui/icons-material/Home';
import SearchIcon from '@mui/icons-material/Search';
import SettingsIcon from '@mui/icons-material/Settings';
import AddIcon from '@mui/icons-material/Add';

interface Tab {
  label: string;
  icon: React.ReactElement;
  path: string;
}

const tabs: Tab[] = [
  { label: 'Home', icon: <HomeIcon />, path: '/' },
  { label: 'Search', icon: <SearchIcon />, path: '/search' },
  { label: 'Settings', icon: <SettingsIcon />, path: '/settings' },
];

const MainScreen: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [value, setValue] = useState<number>(0);

  useEffect(() => {
    const index = tabs.findIndex(tab => tab.path === location.pathname);
    if (index !== -1) {
      setValue(index);
    }
  }, [location.pathname]);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
    navigate(tabs[newValue].path);
  };

  const handleFabClick = () => {
    navigate('/add');
  };

  return (
    <>
      <Box sx={{ pb: 7 }}>
        <Outlet />
      </Box>
      <Fab
        color="primary"
        aria-label="add"
        onClick={handleFabClick}
        sx={{
          position: 'fixed',
          bottom: 56,
          left: 'calc(50% - 28px)',
          zIndex: 1,
        }}
      >
        <AddIcon />
      </Fab>
      <Paper
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
        }}
        elevation={3}
      >
        <BottomNavigation value={value} onChange={handleChange}>
          {tabs.map((tab, idx) => (
            <BottomNavigationAction
              key={tab.label}
              label={tab.label}
              icon={tab.icon}
            />
          ))}
        </BottomNavigation>
      </Paper>
    </>
  );
};

export default MainScreen;