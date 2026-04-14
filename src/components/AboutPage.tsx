import React from 'react';
import { Link } from 'react-router-dom';
import { personalInfo, experience } from '../data';

const AboutPage: React.FC = () => {
  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <Link 
          to="/" 
          className="inline-block text-[#00FF00] border-2 border-[#00FF00] px-4 py-2 font-pixel text-sm mb-12 hover:bg-[#00FF00] hover:text-black transition-colors duration-300"
        >
          返回首页
        </Link>
        
        <div className="max-w-4xl mx-auto">
          <h1 className="text-[#00FF00] font-pixel text-4xl mb-12 text-center">
            关于我
          </h1>
          
          {/* 个人经历 */}
          <div className="mb-16">
            <h2 className="text-[#00FF00] font-pixel text-2xl mb-8">
              个人经历
            </h2>
            
            {/* 工作经历 */}
            <div className="mb-12">
              <h3 className="text-[#00FFFF] font-pixel text-xl mb-6">
                工作经历
              </h3>
              <div className="space-y-8">
                {experience.work.map((item, index) => (
                  <TimelineItem key={index} item={item} />
                ))}
              </div>
            </div>
            
            {/* 教育经历 */}
            <div>
              <h3 className="text-[#00FFFF] font-pixel text-xl mb-6">
                教育经历
              </h3>
              <div className="space-y-8">
                {experience.education.map((item, index) => (
                  <TimelineItem key={index} item={item} />
                ))}
              </div>
            </div>
          </div>
          
          {/* 联系方式 */}
          <div>
            <h2 className="text-[#00FF00] font-pixel text-2xl mb-8">
              联系方式
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-[#1A1A1A] border-2 border-[#00FF00] p-6">
                <h3 className="text-[#00FF00] font-pixel text-lg mb-4">
                  联系信息
                </h3>
                <div className="space-y-4">
                  <ContactItem label="邮箱" value={personalInfo.email} />
                  <ContactItem label="电话" value={personalInfo.socialLinks.phone} />
                  <ContactItem label="QQ" value={personalInfo.socialLinks.qq} />
                </div>
              </div>
              <div className="bg-[#1A1A1A] border-2 border-[#00FF00] p-6">
                <h3 className="text-[#00FF00] font-pixel text-lg mb-4">
                  网站建设建议或分享留言
                </h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-[#00FFFF] font-mono text-sm mb-2">
                      姓名
                    </label>
                    <input 
                      type="text" 
                      className="w-full bg-black border-2 border-[#00FF00] text-[#00FF00] p-2 font-mono"
                      placeholder="你的姓名"
                    />
                  </div>
                  <div>
                    <label className="block text-[#00FFFF] font-mono text-sm mb-2">
                      建议或留言
                    </label>
                    <textarea 
                      className="w-full bg-black border-2 border-[#00FF00] text-[#00FF00] p-2 font-mono h-32"
                      placeholder="分享你的建议或留言"
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    className="w-full text-[#00FF00] border-2 border-[#00FF00] px-6 py-3 font-pixel text-sm hover:bg-[#00FF00] hover:text-black transition-colors duration-300"
                  >
                    提交
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface TimelineItemProps {
  item: {
    company?: string;
    school?: string;
    position?: string;
    degree?: string;
    period: string;
    description: string;
  };
}

const TimelineItem: React.FC<TimelineItemProps> = ({ item }) => {
  const renderDescription = (description: string) => {
    if (!description.includes('【')) {
      return <p className="text-[#00FFFF] font-mono text-sm">{description}</p>;
    }

    const parts = description.split('【').filter(Boolean);
    return (
      <div className="space-y-3">
        {parts.map((part, index) => {
          const endBracketIndex = part.indexOf('】');
          if (endBracketIndex === -1) {
            return <p key={index} className="text-[#00FFFF] font-mono text-sm">{part}</p>;
          }

          const title = part.substring(0, endBracketIndex);
          const content = part.substring(endBracketIndex + 1).replace(/^[；;]?\s*/, '');

          return (
            <div key={index}>
              <h5 className="text-[#00FF00] font-pixel text-sm mb-1">
                【{title}】
              </h5>
              <p className="text-[#00FFFF] font-mono text-sm ml-2">
                {content}
              </p>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="relative pl-8 border-l-2 border-[#00FF00]">
      <div className="absolute left-[-9px] top-0 w-4 h-4 bg-[#00FF00]"></div>
      <h4 className="text-[#00FF00] font-pixel text-lg mb-1">
        {item.company || item.school}
      </h4>
      <p className="text-[#00FFFF] font-mono text-sm mb-2">
        {item.position || item.degree}
      </p>
      <p className="text-[#00FFFF] font-mono text-xs mb-3 text-gray-400">
        {item.period}
      </p>
      {renderDescription(item.description)}
    </div>
  );
};

interface ContactItemProps {
  label: string;
  value: string;
  isLink?: boolean;
}

const ContactItem: React.FC<ContactItemProps> = ({ label, value, isLink = false }) => {
  return (
    <div className="flex items-start">
      <span className="text-[#00FF00] font-mono text-sm mr-4 min-w-[80px]">
        {label}:
      </span>
      {isLink ? (
        <a 
          href={value} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-[#00FFFF] font-mono text-sm hover:underline"
        >
          {value}
        </a>
      ) : (
        <span className="text-[#00FFFF] font-mono text-sm">
          {value}
        </span>
      )}
    </div>
  );
};

export default AboutPage;