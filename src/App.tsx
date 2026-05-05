import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectDetail from './components/ProjectDetail';
import ProjectsPage from './components/ProjectsPage';
import AboutPage from './components/AboutPage';
import Tools from './components/Tools';
import ToolDetail from './components/ToolDetail';
import IntroAnimation from './components/IntroAnimation';
import './App.css';

// 内部组件，使用useNavigate钩子
const AppContent = () => {
  const navigate = useNavigate();
  const [showIntro, setShowIntro] = useState(true);

  const handleIntroComplete = () => {
    setShowIntro(false);
    // 显式导航到首页
    navigate('/');
  };

  if (showIntro) {
    return <IntroAnimation onComplete={handleIntroComplete} />;
  }

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <AboutMe />
          </>
        } />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="/tools" element={<Tools />} />
        <Route path="/tools/:id" element={<ToolDetail />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </>
  );
};

// 主App组件
export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
