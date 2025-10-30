import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/sections/HomePage';
import TemplatesPage from './pages/TemplatesPage';
import TemplateDetailPage from './components/sections/TemplateDetailPage';
import AILibrary from './pages/AILibrary';
import './App.css';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/templates" element={<TemplatesPage />} />
        <Route path="/templates/:templateId" element={<TemplateDetailPage />} />
        <Route path="/ai-library" element={<AILibrary />} />
      </Routes>
    </Router>
  );
};

export default App;