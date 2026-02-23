package src/pages/Label.jsx
import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';

const Label = () => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        height: '100vh',
        bgcolor: theme.palette.background.default,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Typography variant="h4">Label Screen</Typography>
    </Box>
  );
};

export default Label;