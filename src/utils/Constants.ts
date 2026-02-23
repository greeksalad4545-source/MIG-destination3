export const APP_NAME = "MyApplication";

export const COLOUR_PALETTE = Object.freeze({
  primary: "#1976D2",
  accent: "#E91E63",
  background: "#FFFFFF",
  rating: "#FFB300",
});

type TextStyle = {
  fontSize: number;
  fontWeight: number;
  color: string;
};

type AppBarConfig = {
  title: TextStyle;
};

type Theme = {
  background: string;
  primary: string;
  accent: string;
  cursor: string;
  scaffold: string;
  appBar: AppBarConfig;
};

export const LIGHT_THEME: Theme = Object.freeze({
  background: "#FFFFFF",
  primary: COLOUR_PALETTE.primary,
  accent: COLOUR_PALETTE.accent,
  cursor: "#000000",
  scaffold: "#F5F5F5",
  appBar: {
    title: {
      fontSize: 18,
      fontWeight: 800,
      color: "#000000",
    },
  },
});

export const DARK_THEME: Theme = Object.freeze({
  background: "#121212",
  primary: COLOUR_PALETTE.primary,
  accent: COLOUR_PALETTE.accent,
  cursor: "#FFFFFF",
  scaffold: "#1E1E1E",
  appBar: {
    title: {
      fontSize: 18,
      fontWeight: 800,
      color: "#FFFFFF",
    },
  },
});

export function getTheme(isDarkMode: boolean): Theme {
  return isDarkMode ? DARK_THEME : LIGHT_THEME;
}