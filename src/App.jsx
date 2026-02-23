package src/App.jsx
import React, { useEffect, useState } from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { Routes, Route } from 'react-router-dom';
import Constants from './Constants';
import MainScreen from './MainScreen';
import CategoriesPage from './CategoriesPage';

function App() {
    const [activeTheme, setActiveTheme] = useState(Constants.LIGHT_THEME);

    useEffect(() => {
        document.title = Constants.APP_NAME;
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        setActiveTheme(prefersDark ? Constants.DARK_THEME : Constants.LIGHT_THEME);
    }, []);

    return (
        <ThemeProvider theme={activeTheme}>
            <CssBaseline />
            <MainScreen />
            <Routes>
                <Route path="/categories" element={<CategoriesPage />} />
            </Routes>
        </ThemeProvider>
    );
}

export default App;