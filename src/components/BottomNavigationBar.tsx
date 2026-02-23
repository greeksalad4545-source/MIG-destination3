import React from 'react';
import { Box, IconButton, useTheme } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import LabelIcon from '@mui/icons-material/Label';
import NotificationsIcon from '@mui/icons-material/Notifications';
import PersonIcon from '@mui/icons-material/Person';

interface BottomNavigationBarProps {
  selectedIndex: number;
  onSelect: (index: number) => void;
}

const BottomNavigationBar: React.FC<BottomNavigationBarProps> = ({
  selectedIndex,
  onSelect,
}) => {
  const theme = useTheme();

  const getColor = (index: number) =>
    index === selectedIndex ? theme.palette.primary.main : theme.palette.text.secondary;

  const handleClick = (index: number) => () => {
    onSelect(index);
  };

  return (
    <Box
      component="nav"
      role="navigation"
      aria-label="Bottom navigation"
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingX: 2,
        height: 56,
        backgroundColor: theme.palette.background.paper,
        boxShadow: theme.shadows[4],
      }}
    >
      <IconButton
        aria-label="Home"
        aria-pressed={selectedIndex === 0}
        onClick={handleClick(0)}
        sx={{ color: getColor(0) }}
      >
        <HomeIcon />
      </IconButton>

      <IconButton
        aria-label="Labels"
        aria-pressed={selectedIndex === 1}
        onClick={handleClick(1)}
        sx={{ color: getColor(1) }}
      >
        <LabelIcon />
      </IconButton>

      <Box sx={{ flexGrow: 1 }} />

      <IconButton
        aria-label="Notifications"
        aria-pressed={selectedIndex === 2}
        onClick={handleClick(2)}
        sx={{ color: getColor(2) }}
      >
        <NotificationsIcon />
      </IconButton>

      <IconButton
        aria-label="Profile"
        aria-pressed={selectedIndex === 3}
        onClick={handleClick(3)}
        sx={{ color: getColor(3) }}
      >
        <PersonIcon />
      </IconButton>
    </Box>
  );
};

export default BottomNavigationBar;