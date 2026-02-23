package src/components
import React from 'react';
import { useTheme } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import Fab from '@mui/material/Fab';
import HomeIcon from '@mui/icons-material/Home';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PersonIcon from '@mui/icons-material/Person';

const BottomNavBar = ({ selectedIndex, onSelect }) => {
  const theme = useTheme();
  const icons = [
    <HomeIcon />,
    <SearchIcon />,
    <AddIcon />,
    <FavoriteIcon />,
    <PersonIcon />
  ];

  const getMarginStyle = (index) => {
    if (index === 1) return { marginRight: 30 };
    if (index === 3) return { marginLeft: 30 };
    return {};
  };

  const renderIconButton = (index) => (
    <IconButton
      key={index}
      onClick={() => onSelect(index)}
      sx={{
        color:
          selectedIndex === index
            ? theme.palette.secondary.main
            : theme.palette.text.secondary,
        ...getMarginStyle(index)
      }}
    >
      {icons[index]}
    </IconButton>
  );

  return (
    <Paper
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: theme.palette.primary.main,
        padding: '8px 0',
        height: 56,
        zIndex: theme.zIndex.appBar,
        position: 'relative'
      }}
      elevation={3}
    >
      {renderIconButton(0)}
      {renderIconButton(1)}
      <Fab
        color="secondary"
        onClick={() => onSelect(2)}
        sx={{
          position: 'absolute',
          top: -30,
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: theme.palette.secondary.main,
          color: theme.palette.getContrastText(theme.palette.secondary.main)
        }}
        elevation={10}
      >
        {icons[2]}
      </Fab>
      {renderIconButton(3)}
      {renderIconButton(4)}
    </Paper>
  );
};

export default BottomNavBar;