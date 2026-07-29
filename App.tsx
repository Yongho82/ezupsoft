
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { LiveHtmlPage, LiveHtmlApp } from './pages/LiveHtmlPage';
import { LivePdfPage, LivePdfApp } from './pages/LivePdfPage';
import { CatchCapturePage } from './pages/CatchCapturePage';
import { CatchNotesPage } from './pages/CatchNotesPage';
import { PromoEventPage } from './pages/PromoEventPage';
import { SubmitPage } from './pages/SubmitPage';
import { ContactPage } from './pages/ContactPage';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import ScrollToTop from './components/ScrollToTop';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <ScrollToTop />
          <Layout>
            <Routes>
              <Route path="/" element={<CatchNotesPage />} />
              <Route path="/original-home" element={<HomePage />} />

              {/* Live HTML Studio Routes */}
              <Route path="/live-html" element={<LiveHtmlPage />} />
              <Route path="/live-html/app" element={<LiveHtmlApp />} />

              {/* Live PDF Tool Routes */}
              <Route path="/live-pdf" element={<LivePdfPage />} />
              <Route path="/live-pdf/app" element={<LivePdfApp />} />

              {/* Catch Capture Routes */}
              <Route path="/catch-capture" element={<CatchCapturePage />} />
              <Route path="/catch-notes" element={<CatchNotesPage />} />
              <Route path="/event/catchnotes" element={<PromoEventPage />} />

              <Route path="/submit" element={<SubmitPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </Layout>
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
};

export default App;
