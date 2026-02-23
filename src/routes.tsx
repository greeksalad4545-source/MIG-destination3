package src/routes.tsx
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainScreen from './components/MainScreen';
import HomePage from './pages/HomePage';
import LabelPage from './pages/LabelPage';
import AddPage from './pages/AddPage';
import NotificationsPage from './pages/NotificationsPage';
import ProfilePage from './pages/ProfilePage';

const AppRoutes: React.FC = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<MainScreen />}>
        <Route index element={<Navigate to="home" replace />} />
        <Route path="home" element={<HomePage />} />
        <Route path="label" element={<LabelPage />} />
        <Route path="add" element={<AddPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

export default AppRoutes;