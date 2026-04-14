import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data';

const Projects: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const scrollAmount = e.deltaY * 1.5;
      container.scrollLeft += scrollAmount;
    };

    const handleScroll = () => {
      if (!container) return;
      const { scrollLeft, scrollWidth, clientWidth } = container;
      const progress = scrollLeft / (scrollWidth - clientWidth);
      setScrollProgress(progress);
      
      // 计算当前活跃项目索引
      const cardWidth = 400 + 32; // 卡片宽度 + 间距
      const index = Math.round(scrollLeft / cardWidth);
      setActiveIndex(index % projects.length);
      
      // 循环滚动逻辑
      const totalProjects = projects.length;
      const maxScroll = totalProjects * cardWidth;
      if (scrollLeft >= maxScroll) {
        container.scrollLeft = scrollLeft % maxScroll;
      }
      if (scrollLeft < 0) {
        container.scrollLeft = maxScroll + (scrollLeft % maxScroll);
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    container.addEventListener('scroll', handleScroll);
    return () => {
      container.removeEventListener('wheel', handleWheel);
      container.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section id="projects" className="py-20 bg-black min-h-screen flex items-center">
      <div className="container mx-auto px-4">
        <h2 className="text-[#00FF00] font-pixel text-3xl mb-12 text-center">
          项目
        </h2>
        <div 
          ref={containerRef}
          className="flex space-x-8 overflow-x-auto pb-8 scrollbar-hide"
          style={{
            scrollBehavior: 'smooth',
            msOverflowStyle: 'none',
            scrollbarWidth: 'none'
          }}
        >
          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className={`flex-shrink-0 w-full md:w-96 lg:w-[400px] transition-all duration-500 transform cursor-pointer`}
              style={{
                transformOrigin: 'center center',
                transform: hoverIndex === index ? 'scale(1.15) rotateY(5deg) rotateX(5deg)' : 
                          index === activeIndex ? 'scale(1.1) rotateY(2deg) rotateX(2deg)' : 
                          'scale(0.95) opacity(0.7)',
                zIndex: hoverIndex === index ? 20 : index === activeIndex ? 10 : 1
              }}
              onMouseEnter={() => setHoverIndex(index)}
              onMouseLeave={() => setHoverIndex(null)}
            >
              <ProjectCard project={project} />
            </div>
          ))}
          {/* 循环复制项目 */}
          {projects.map((project) => (
            <div 
              key={`copy-${project.id}`} 
              className="flex-shrink-0 w-full md:w-96 lg:w-[400px] opacity-70"
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface ProjectProps {
  project: {
    id: number;
    title: string;
    description: string;
    techStack: string[];
    image: string;
    githubLink: string;
  };
}

const ProjectCard: React.FC<ProjectProps> = ({ project }) => {
  return (
    <div className="bg-[#1A1A1A] border-2 border-[#00FF00] overflow-hidden hover:scale-105 transition-transform duration-300">
      <div className="relative">
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-48 object-cover border-b-2 border-[#00FF00]"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
          <Link 
            to={`/projects/${project.id}`}
            className="text-[#00FF00] border-2 border-[#00FF00] px-4 py-2 font-pixel text-sm hover:bg-[#00FF00] hover:text-black transition-colors duration-300"
          >
            查看详情
          </Link>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-[#00FF00] font-pixel text-lg mb-2">
          {project.title}
        </h3>
        <p className="text-[#00FFFF] font-mono text-sm mb-4">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.techStack.map((tech, index) => (
            <span key={index} className="text-[#00FF00] border border-[#00FF00] px-2 py-1 font-mono text-xs">
              {tech}
            </span>
          ))}
        </div>
        <a 
          href={project.githubLink} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-[#00FFFF] font-mono text-sm hover:underline flex items-center"
        >
          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
          GitHub
        </a>
      </div>
    </div>
  );
};

export default Projects;