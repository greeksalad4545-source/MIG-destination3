package src/pages
import React from 'react';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

const AddPage: React.FC = () => {
  const theme = useTheme();
  return (
    <Box sx={{ bgcolor: theme.palette.background.default, p: 2, minHeight: '100vh' }}>
      <Typography variant="h4">Add Screen</Typography>
    </Box>
  );
};

export default AddPage;