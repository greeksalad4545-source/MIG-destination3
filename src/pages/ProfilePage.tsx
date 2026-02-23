package src/pages/ProfilePage.tsx
import React from 'react';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';

const ProfilePage: React.FC = () => {
  const theme = useTheme();
  return (
    <Box sx={{ backgroundColor: theme.palette.background.default, minHeight: '100vh', p: 2 }}>
      <h1>Profile</h1>
    </Box>
  );
};

export default ProfilePage;