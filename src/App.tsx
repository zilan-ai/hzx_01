import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectDetail from './components/ProjectDetail';
import AboutPage from './components/AboutPage';
import Tools from './components/Tools';
import ToolDetail from './components/ToolDetail';
import IntroAnimation from './components/IntroAnimation';
import './App.css';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  const handleIntroComplete = () => {
    setShowIntro(false);
  };

  if (showIntro) {
    return <IntroAnimation onComplete={handleIntroComplete} />;
  }

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <AboutMe />
            <Skills />
            <Projects />
          </>
        } />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="/tools" element={<Tools />} />
        <Route path="/tools/:id" element={<ToolDetail />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </Router>
  );
}
