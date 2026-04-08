import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Business from './pages/Business';
import Privacy from './pages/Privacy';
import Help from './pages/Help';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white font-sans text-[#746E7E] flex flex-col">
        <Navbar />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/voor-bedrijven" element={<Business />} />
            <Route path="/privacy-beleid" element={<Privacy />} />
            <Route path="/help" element={<Help />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
