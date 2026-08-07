import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import AdminPage from './pages/AdminPage.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import PressPage from './pages/PressPage.jsx';
import StoryPage from './pages/StoryPage.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { ModeProvider } from '@/hooks/use-mode.jsx';
import { AuthProvider } from '@/contexts/AuthContext.jsx';
import { LanguageProvider } from '@/contexts/LanguageContext.jsx';

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
      <ModeProvider>
        <Router>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/admin" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />
            <Route path="/gallery/:id" element={<GalleryPage />} />
            <Route path="/press" element={<PressPage />} />
            <Route path="/story" element={<StoryPage />} />
          </Routes>
        </Router>
      </ModeProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;