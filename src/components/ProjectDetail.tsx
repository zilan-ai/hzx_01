import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projects } from '../data';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<any>(null);

  useEffect(() => {
    const foundProject = projects.find(p => p.id === parseInt(id || '1'));
    setProject(foundProject || projects[0]);
  }, [id]);

  if (!project) return <div>Loading...</div>;

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <Link 
          to="/" 
          className="inline-block text-[#00FF00] border-2 border-[#00FF00] px-4 py-2 font-pixel text-sm mb-8 hover:bg-[#00FF00] hover:text-black transition-colors duration-300"
        >
          返回首页
        </Link>
        
        <div className="max-w-4xl mx-auto">
          <h1 className="text-[#00FF00] font-pixel text-4xl mb-6">
            {project.title}
          </h1>
          
          <div className="mb-8">
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-64 object-cover border-2 border-[#00FF00]"
            />
          </div>
          
          <div className="mb-8">
            <h2 className="text-[#00FF00] font-pixel text-2xl mb-4">
              项目描述
            </h2>
            <p className="text-[#00FFFF] font-mono text-lg">
              {project.description}
            </p>
          </div>
          
          <div className="mb-8">
            <h2 className="text-[#00FF00] font-pixel text-2xl mb-4">
              技术栈
            </h2>
            <div className="flex flex-wrap gap-3">
              {project.techStack.map((tech: string, index: number) => (
                <span key={index} className="text-[#00FF00] border-2 border-[#00FF00] px-4 py-2 font-mono text-sm">
                  {tech}
                </span>
              ))}
            </div>
          </div>
          
          <div>
            <h2 className="text-[#00FF00] font-pixel text-2xl mb-4">
              代码链接
            </h2>
            <a 
              href={project.githubLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block text-[#00FF00] border-2 border-[#00FF00] px-6 py-3 font-pixel text-sm hover:bg-[#00FF00] hover:text-black transition-colors duration-300 flex items-center"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              查看GitHub代码
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetail;