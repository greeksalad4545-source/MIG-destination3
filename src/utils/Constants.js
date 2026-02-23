import { createTheme } from '@mui/material/styles';
import { yellow } from '@mui/material/colors';

class Constants {
  static APP_NAME = 'MyApplication';

  // Light palette
  static LIGHT_PRIMARY = '#1976d2';
  static LIGHT_ACCENT = '#ff4081';
  static LIGHT_BACKGROUND = '#ffffff';

  // Dark palette
  static DARK_PRIMARY = '#212121';
  static DARK_ACCENT = '#ff4081';
  static DARK_BACKGROUND = '#303030';

  // Rating background colour
  static RATING_BACKGROUND = yellow[600];

  static LIGHT_THEME = createTheme({
    palette: {
      mode: 'light',
      primary: { main: Constants.LIGHT_BACKGROUND },
      secondary: { main: Constants.LIGHT_ACCENT },
      background: {
        default: Constants.LIGHT_BACKGROUND,
        paper: Constants.LIGHT_BACKGROUND,
      },
      action: {
        active: Constants.LIGHT_ACCENT,
      },
    },
    typography: {
      h6: {
        color: '#000000',
        fontSize: 18,
        fontWeight: 800,
      },
    },
  });

  static DARK_THEME = createTheme({
    palette: {
      mode: 'dark',
      primary: { main: Constants.DARK_BACKGROUND },
      secondary: { main: Constants.DARK_ACCENT },
      background: {
        default: Constants.DARK_BACKGROUND,
        paper: Constants.DARK_BACKGROUND,
      },
      action: {
        active: Constants.DARK_ACCENT,
      },
    },
    typography: {
      h6: {
        color: Constants.LIGHT_BACKGROUND,
        fontSize: 18,
        fontWeight: 800,
      },
    },
  });
}

export default Constants;