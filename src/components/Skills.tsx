import React from 'react';
import { skills } from '../data';

const Skills: React.FC = () => {
  return (
    <section className="py-20 bg-[#1A1A1A]">
      <div className="container mx-auto px-4">
        <h2 className="text-[#00FF00] font-pixel text-3xl mb-12 text-center">
          技能
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <SkillCard key={index} skill={skill} />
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
  };
}

const SkillCard: React.FC<SkillProps> = ({ skill }) => {
  return (
    <div className="bg-black border-2 border-[#00FF00] p-6 hover:shadow-[0_0_10px_rgba(0,255,0,0.5)] transition-shadow duration-300">
      <div className="flex items-center mb-4">
        <div className="w-12 h-12 bg-[#00FF00] text-black flex items-center justify-center font-bold mr-4">
          {skill.icon.toUpperCase()}
        </div>
        <h3 className="text-[#00FF00] font-pixel text-lg">
          {skill.name}
        </h3>
      </div>
      <div className="w-full bg-[#333333] h-4 border border-[#00FF00]">
        <div 
          className="bg-[#00FF00] h-full transition-all duration-1000 ease-out" 
          style={{ width: `${skill.level}%` }}
        ></div>
      </div>
      <p className="text-[#00FFFF] font-mono text-sm mt-2 text-right">
        {skill.level}%
      </p>
    </div>
  );
};

export default Skills;