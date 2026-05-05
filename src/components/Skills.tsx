import React, { useState, useEffect } from 'react';
import { skills } from '../data';

const Skills: React.FC = () => {
  return (
    <section className="py-20 bg-[#0a0a0a]">
      <div className="container mx-auto px-4">
        <h2 className="text-[#4ade80] font-bold text-[32px] mb-8 text-center">
          技能
        </h2>
        <p className="text-[#6b7280] text-[16px] text-center mb-16 max-w-2xl mx-auto">
          我的专业技能和能力水平
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <SkillCard key={index} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

interface SkillProps {
  skill: {
    name: string;
    level: number;
    icon: string;
    keywords: string[];
    tools: string[];
    projects: number;
  };
  index: number;
}

const SkillCard: React.FC<SkillProps> = ({ skill, index }) => {
  const [animatedLevel, setAnimatedLevel] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedLevel(skill.level);
    }, 300 + index * 100);

    return () => clearTimeout(timer);
  }, [skill.level, index]);

  return (
    <div className="bg-[#1f2937] rounded-lg border border-[#374151] p-6 hover:border-[#10b981] hover:shadow-lg hover:shadow-[#10b981]/20 transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex items-center mb-4">
        <div className="w-10 h-10 bg-[#4ade80]/20 text-[#4ade80] flex items-center justify-center text-2xl rounded-md mr-3">
          {skill.icon}
        </div>
        <h3 className="text-white font-semibold text-[18px]">
          {skill.name}
        </h3>
      </div>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {skill.keywords.map((keyword, idx) => (
          <span key={idx} className="text-[12px] text-[#6b7280] bg-[#374151] px-2 py-1 rounded">
            {keyword}
          </span>
        ))}
      </div>
      
      <div className="flex items-center mb-4">
        <div className="flex-1 bg-[#374151] h-[6px] rounded-[3px] overflow-hidden">
          <div 
            className="h-full rounded-[3px] transition-all duration-1500 ease-out" 
            style={{ 
              width: `${animatedLevel}%`,
              background: 'linear-gradient(90deg, #34d399, #4ade80)'
            }}
          ></div>
        </div>
        <span className="text-[#4ade80] font-medium text-[14px] ml-3 whitespace-nowrap">
          {skill.level}%
        </span>
      </div>
      
      <div className="border-t border-[#374151] pt-4 mt-2">
        <div className="text-[12px] text-[#6b7280] mb-2">
          工具: {skill.tools.join(' · ')}
        </div>
        {skill.projects > 0 && (
          <div className="text-[12px] text-[#10b981]">
            项目: {skill.projects}个相关案例 →
          </div>
        )}
      </div>
    </div>
  );
};

export default Skills;