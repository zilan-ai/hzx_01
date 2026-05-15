import React from 'react';
import { Link } from 'react-router-dom';

const Tools: React.FC = () => {
  const tools = [
    {
      id: 1,
      title: "数据分析工具",
      description: "用于游戏数据分析的工具集，包括用户行为分析、留存率计算、付费转化分析等功能。",
      features: ["留存率计算", "付费转化分析", "数据可视化"],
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
      features: ["用户分层管理", "活动管理", "社区运营"],
      image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pixel%20style%20user%20management%20interface,%208-bit%20style,%20green%20and%20black%20color%20scheme&image_size=square"
    },
    {
      id: 4,
      title: "市场推广工具",
      description: "游戏市场推广工具，包括渠道管理、素材管理、效果分析等功能。",
      features: ["渠道管理", "素材管理", "效果分析", "投放优化"],
      image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pixel%20style%20marketing%20campaign%20dashboard,%208-bit%20style,%20green%20and%20black%20color%20scheme&image_size=square"
    },
    {
      id: 5,
      title: "AI 工具导航",
      description: "精选国内外主流AI工具，涵盖创作、编程、办公等场景，助你快速找到最适合的AI伙伴。",
      features: ["国内AI", "国外AI", "创作工具", "编程助手"],
      image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pixel%20style%20AI%20tools%20navigation%20map%20with%20glowing%20nodes%20and%20connections,%208-bit%20style,%20green%20and%20black%20color%20scheme&image_size=square"
    }
  ];

  return (
    <section className="py-20 bg-[#0a0a0a]">
      <div className="container mx-auto px-4">

        
        <h1 className="text-[#34d399] font-bold text-4xl mb-12 text-center">
          工具
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" style={{ gridAutoRows: '1fr' }}>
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
    <Link 
      to={`/tools/${tool.id}`}
      className="flex flex-col h-full bg-[#1f2937] border border-[#374151] rounded-lg overflow-hidden hover:border-[#34d399] hover:shadow-lg hover:shadow-[#34d399]/20 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
    >
      <div className="relative">
        <img 
          src={tool.image} 
          alt={tool.title} 
          className="w-full h-48 object-cover"
        />
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-white font-semibold text-lg mb-2">
          {tool.title}
        </h3>
        <p className="text-gray-300 text-sm mb-4 flex-1">
          {tool.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {tool.id === 2 ? (
            <>
              <span className="text-[#34d399] border border-[#34d399]/30 px-2 py-1 text-xs rounded-md hover:bg-[#34d399]/10 transition-colors">实用工具</span>
              <span className="text-[#34d399] border border-[#34d399]/30 px-2 py-1 text-xs rounded-md hover:bg-[#34d399]/10 transition-colors">开发工具</span>
              <span className="text-[#34d399] border border-[#34d399]/30 px-2 py-1 text-xs rounded-md hover:bg-[#34d399]/10 transition-colors">网站推荐</span>
            </>
          ) : (
            tool.features.map((feature, index) => (
              <span key={index} className="text-[#34d399] border border-[#34d399]/30 px-2 py-1 text-xs rounded-md hover:bg-[#34d399]/10 transition-colors">
                {feature}
              </span>
            ))
          )}
        </div>
      </div>
    </Link>
  );
};

export default Tools;