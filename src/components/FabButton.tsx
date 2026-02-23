package src/components/FabButton.tsx
import React, { useContext } from 'react';
import { ThemeContext } from '../theme/ThemeContext';

interface FabButtonProps {
  onClick: () => void;
}

const FabButton: React.FC<FabButtonProps> = ({ onClick }) => {
  const theme = useContext(ThemeContext);
  const style: React.CSSProperties = {
    position: 'fixed',
    bottom: '80px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    backgroundColor: theme?.accent || '#6200ee',
    color: '#fff',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '24px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.3)',
    cursor: 'pointer',
    zIndex: 1000,
  };

  return (
    <button
      type="button"
      style={style}
      onClick={onClick}
      aria-label="Add"
    >
      +
    </button>
  );
};

export default FabButton;