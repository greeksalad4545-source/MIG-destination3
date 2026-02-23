package src/components
import React, { useState, useRef } from 'react';
import { Box, Paper, BottomAppBar, Fab, IconButton, Grow, useTheme } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import LabelIcon from '@mui/icons-material/Label';
import AddIcon from '@mui/icons-material/Add';
import NotificationsIcon from '@mui/icons-material/Notifications';
import PersonIcon from '@mui/icons-material/Person';
import Home from './Home';
import Label from './Label';
import Add from './Add';
import Notifications from './Notifications';
import Profile from './Profile';

const icons = [HomeIcon, LabelIcon, AddIcon, NotificationsIcon, PersonIcon];
const pages = [Home, Label, Add, Notifications, Profile];

export default function MainScreen() {
  const theme = useTheme();
  const [pageIndex, setPageIndex] = useState(0);
  const pageController = useRef(null);

  const handlePageChange = (index) => {
    setPageIndex(index);
  };

  const renderTabIcon = (index) => {
    const style = {};
    if (index === 1) style.marginRight = '30px';
    if (index === 3) style.marginLeft = '30px';
    const IconComponent = icons[index];
    const color = pageIndex === index ? theme.palette.secondary.main : theme.palette.text.secondary;
    return (
      <Box sx={style} key={index}>
        <IconButton
          onClick={() => handlePageChange(index)}
          sx={{ width: 24, height: 24, color }}
        >
          <IconComponent fontSize="inherit" />
        </IconButton>
      </Box>
    );
  };

  const CurrentPage = pages[pageIndex];

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ flexGrow: 1 }}>
        <CurrentPage />
      </Box>
      <BottomAppBar
        component={Paper}
        sx={{
          position: 'relative',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: theme.palette.primary.main,
        }}
      >
        {renderTabIcon(0)}
        {renderTabIcon(1)}
        <Box sx={{ position: 'absolute', top: -30, left: '50%', transform: 'translateX(-50%)' }}>
          <Grow in>
            <Fab
              color="secondary"
              elevation={10}
              onClick={() => handlePageChange(2)}
              sx={{ width: 56, height: 56 }}
            >
              <AddIcon />
            </Fab>
          </Grow>
        </Box>
        {renderTabIcon(3)}
        {renderTabIcon(4)}
      </BottomAppBar>
    </Box>
  );
}