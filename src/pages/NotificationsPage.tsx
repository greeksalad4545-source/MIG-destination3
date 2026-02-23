package src/pages/NotificationsPage.tsx
import React from 'react';
import { Box, useTheme } from '@mui/material';

const NotificationsPage: React.FC = () => {
  const theme = useTheme();
  return (
    <Box sx={{ backgroundColor: theme.palette.background.default, minHeight: '100vh', p: 2 }}>
      <h1>Notifications</h1>
    </Box>
  );
};

export default NotificationsPage;