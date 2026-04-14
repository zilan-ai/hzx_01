import React from 'react';
import { Link } from 'react-router-dom';

const Tools: React.FC = () => {
  const tools = [
    {
      id: 1,
      title: "数据分析工具",
      description: "用于游戏数据分析的工具集，包括用户行为分析、留存率计算、付费转化分析等功能。",
      features: ["用户行为分析", "留存率计算", "付费转化分析", "数据可视化"],
      image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pixel%20style%20data%20analysis%20dashboard%20with%20charts%20and%20graphs,%208-bit%20style,%20green%20and%20black%20color%20scheme&image_size=square"
    },
    {
      id: 2,
      title: "AI 工具",
      description: "基于AI的游戏运营辅助工具，包括智能活动策划、用户画像分析、内容生成等功能。",
      features: ["智能活动策划", "用户画像分析", "内容生成", "趋势预测"],
      image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pixel%20style%20AI%20robot%20assistant%20with%20game%20elements,%208-bit%20style,%20green%20and%20black%20color%20scheme&image_size=square"
    },
    {
      id: 3,
      title: "用户运营工具",
      description: "用户运营管理工具，包括用户分层、活动管理、社区运营等功能。",
      features: ["用户分层管理", "活动管理", "社区运营", "用户反馈分析"],
      image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pixel%20style%20user%20management%20interface,%208-bit%20style,%20green%20and%20black%20color%20scheme&image_size=square"
    },
    {
      id: 4,
      title: "市场推广工具",
      description: "游戏市场推广工具，包括渠道管理、素材管理、效果分析等功能。",
      features: ["渠道管理", "素材管理", "效果分析", "投放优化"],
      image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pixel%20style%20marketing%20campaign%20dashboard,%208-bit%20style,%20green%20and%20black%20color%20scheme&image_size=square"
    }
  ];

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <Link 
          to="/" 
          className="inline-block text-[#00FF00] border-2 border-[#00FF00] px-4 py-2 font-pixel text-sm mb-12 hover:bg-[#00FF00] hover:text-black transition-colors duration-300"
        >
          返回首页
        </Link>
        
        <h1 className="text-[#00FF00] font-pixel text-4xl mb-12 text-center">
          工具
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {tools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </div>
    </section>
  );
};

interface ToolProps {
  tool: {
    id: number;
    title: string;
    description: string;
    features: string[];
    image: string;
  };
}

const ToolCard: React.FC<ToolProps> = ({ tool }) => {
  return (
    <div className="bg-[#1A1A1A] border-2 border-[#00FF00] overflow-hidden hover:scale-105 transition-transform duration-300">
      <div className="relative">
        <img 
          src={tool.image} 
          alt={tool.title} 
          className="w-full h-48 object-cover border-b-2 border-[#00FF00]"
        />
      </div>
      <div className="p-6">
        <h3 className="text-[#00FF00] font-pixel text-lg mb-2">
          {tool.title}
        </h3>
        <p className="text-[#00FFFF] font-mono text-sm mb-4">
          {tool.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {tool.features.map((feature, index) => (
            <span key={index} className="text-[#00FF00] border border-[#00FF00] px-2 py-1 font-mono text-xs">
              {feature}
            </span>
          ))}
        </div>
        <Link 
          to={`/tools/${tool.id}`}
          className="text-[#00FF00] border-2 border-[#00FF00] px-4 py-2 font-pixel text-sm hover:bg-[#00FF00] hover:text-black transition-colors duration-300 inline-block"
        >
          了解更多
        </Link>
      </div>
    </div>
  );
};

export default Tools;