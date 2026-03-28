import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ProductProvider } from './context/ProductContext';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import LandingPage from './pages/LandingPage';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <LanguageProvider>
      <ProductProvider>
        <Router>
          <div className="app-wrapper">
            <div className="gradient-blob blob-1"></div>
            <div className="gradient-blob blob-2"></div>
            
            <Navbar />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/admin" element={<AdminDashboard />} />
              </Routes>
            </main>
            <Footer />
            
            <style>{`
              .app-wrapper {
                display: flex;
                flex-direction: column;
                min-height: 100vh;
              }
              .main-content {
                flex: 1;
              }
            `}</style>
          </div>
        </Router>
      </ProductProvider>
    </LanguageProvider>
  );
}

export default App;
