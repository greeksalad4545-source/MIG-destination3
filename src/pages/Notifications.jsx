package src/pages/Notifications.jsx
import React from 'react';
import { Box, Typography } from '@mui/material';

const Notifications = () => (
  <Box
    sx={{
      height: '100vh',
      bgcolor: (theme) => theme.palette.background.default,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <Typography variant="h4">Notifications Screen</Typography>
  </Box>
);

export default Notifications;