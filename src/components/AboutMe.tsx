import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data';

const AboutMe: React.FC = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const text = personalInfo.bio;
  const typingSpeed = 50;

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, typingSpeed);

      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text, typingSpeed]);

  return (
    <section className="py-20 bg-[#0a0a0a]">
      <div className="container mx-auto px-4">
        <h2 className="text-[#34d399] font-pixel text-3xl mb-12 text-center text-shadow">
          关于我
        </h2>
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8">
          <div className="w-48 h-48 border-4 border-[#374151] overflow-hidden">
            <img 
              src={personalInfo.avatar} 
              alt={personalInfo.name} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <h3 className="text-[#f9fafb] font-pixel text-[28px] mb-4">
              {personalInfo.name}
            </h3>
            <p className="text-[#34d399] font-mono text-lg mb-6">
              {personalInfo.title}
            </p>
            <p className="text-[#9ca3af] font-mono text-lg mb-8 leading-[1.8]">
              {displayText}
              {currentIndex < text.length && (
                <span className="animate-pulse">|</span>
              )}
            </p>
            <div className="flex flex-wrap gap-3">
              <SkillTag>游戏运营</SkillTag>
              <SkillTag>数据分析</SkillTag>
              <SkillTag>活动策划</SkillTag>
              <SkillTag>用户增长</SkillTag>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SkillTag: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <span className="text-[#34d399] border border-[#374151] px-3 py-1 font-mono text-sm hover:border-[#34d399] hover:bg-[#34d399]/10 transition-colors duration-300">
      {children}
    </span>
  );
};

export default AboutMe;