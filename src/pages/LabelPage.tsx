package src/pages/LabelPage.tsx
import React from 'react';
import { useTheme } from 'styled-components';

const LabelPage: React.FC = () => {
  const theme = useTheme() as any;
  const background = theme?.background?.color || theme?.colors?.background || 'transparent';
  return (
    <div style={{ backgroundColor: background, minHeight: '100vh', padding: '1rem' }}>
      <h1>Label Screen</h1>
    </div>
  );
};

export default LabelPage;