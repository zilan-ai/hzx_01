import React from 'react';
import { Link } from 'react-router-dom';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f9fafb]">
      <nav className="fixed top-0 w-full bg-[rgba(10,10,10,0.85)] backdrop-blur-md border-b border-[#374151] z-100">
        <div className="max-w-7xl mx-auto h-16 flex justify-between items-center px-4 sm:px-6 lg:px-8">
          <Link to="/" className="text-[#34d399] font-bold text-lg tracking-wider">HZX</Link>
          <div className="hidden md:flex space-x-7">
            <NavLink to="/">首页</NavLink>
            <NavLink to="/skills">技能</NavLink>
            <NavLink to="/projects">项目</NavLink>
            <NavLink to="/tools">工具</NavLink>
            <NavLink to="/about" isActive={true}>关于</NavLink>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Hero 个人简介 */}
        <section className="hero mb-16">
          <div className="avatar-wrap">
              <div className="avatar-ring"></div>
              <div className="avatar">HZX</div>
            </div>
          <div className="hero-info">
            <h1>黄昭宪</h1>
            <div className="hero-title">游戏发行渠道运营 · 数据驱动增长</div>
            <p className="hero-desc">
              7 年游戏行业经验，4 年专注渠道发行联运。精通硬核联盟、应用宝等主流安卓渠道，
              擅长通过数据监控与活动策划实现用户增长与营收提升。从客服到发行的完整成长路径，
              具备从 0 到 1 的渠道开拓与长线运营能力。
            </p>
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-value">7<span style={{fontSize:'16px'}}>年</span></div>
                <div className="stat-label">行业经验</div>
              </div>
              <div className="stat">
                <div className="stat-value">1亿+</div>
                <div className="stat-label">操盘流水</div>
              </div>
              <div className="stat">
                <div className="stat-value">3<span style={{fontSize:'16px'}}>款</span></div>
                <div className="stat-label">爆款项目</div>
              </div>
              <div className="stat">
                <div className="stat-value">30%</div>
                <div className="stat-label">效率提升</div>
              </div>
            </div>
            <div className="hero-actions">
                <a href="/src/assets/黄昭宪简历.pdf" download="黄昭宪简历.pdf" className="btn btn-primary">📄 下载简历</a>
                <a href="#contact" className="btn btn-secondary">✉️ 联系我</a>
              </div>
          </div>
        </section>

        {/* 工作经历 */}
        <section className="section">
          <div className="section-header">
            <div className="section-icon">💼</div>
            <h2 className="section-title">工作经历</h2>
          </div>

          <div className="timeline">
            {/* 第二段（当前/最近）放前面 */}
            <div className="timeline-item active">
              <div className="timeline-dot"></div>
              <div className="timeline-card">
                <div className="timeline-header">
                  <div>
                    <div className="company-name">江西贪玩信息技术有限公司</div>
                    <div className="job-role">发行渠道运营</div>
                  </div>
                  <span className="job-period">2021.07 - 2024.12</span>
                </div>
                <div className="achievements">
                  <div className="achievement">
                    <div className="achievement-marker"></div>
                    <div className="achievement-text">
                      <strong>渠道联运管理：</strong>负责《热血合击》《原始传奇》《山海经之名剑录》等多款产品的渠道联运对接，独立完成项目前期接入到上线全流程，将渠道接入周期缩短<span className="highlight-num">30%</span>
                    </div>
                  </div>
                  <div className="achievement">
                    <div className="achievement-marker"></div>
                    <div className="achievement-text">
                      <strong>版本运营规划：</strong>与研发团队深度协作制定版本内容规划，基于运营视角评估资源产出，制定迭代优化方案
                    </div>
                  </div>
                  <div className="achievement">
                    <div className="achievement-marker"></div>
                    <div className="achievement-text">
                      <strong>活动策划执行：</strong>月均策划<span className="highlight-num">1-2次</span>平台级活动，覆盖素材准备、落地宣传到效果复盘全流程
                    </div>
                  </div>
                  <div className="achievement">
                    <div className="achievement-marker"></div>
                    <div className="achievement-text">
                      <strong>数据分析监控：</strong>建立日/周/月数据监控体系，运用 Excel、AI 等工具快速完成数据分析与文案输出
                    </div>
                  </div>
                  <div className="achievement">
                    <div className="achievement-marker"></div>
                    <div className="achievement-text">
                      <strong>玩家社区运营：</strong>组织社区日常活动提升活跃度与粘性，维护核心用户群体，负责线下活动运营
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 第一段 */}
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-card">
                <div className="timeline-header">
                  <div>
                    <div className="company-name">江西贪玩信息技术有限公司</div>
                    <div className="job-role">游戏客服</div>
                  </div>
                  <span className="job-period">2018.12 - 2021.07</span>
                </div>
                <div className="achievements">
                  <div className="achievement">
                    <div className="achievement-marker"></div>
                    <div className="achievement-text">
                      <strong>团队管理：</strong>负责页游项目客服团队工作安排、成员管理与培训
                    </div>
                  </div>
                  <div className="achievement">
                    <div className="achievement-marker"></div>
                    <div className="achievement-text">
                      <strong>流程优化：</strong>完善客服后台维护，优化客服工作流程，提升团队服务效率
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 教育经历 */}
        <section className="section">
          <div className="section-header">
            <div className="section-icon">🎓</div>
            <h2 className="section-title">教育经历</h2>
          </div>

          <div className="space-y-6">
            <div className="edu-card">
              <div className="edu-icon">🎓</div>
              <div className="edu-info">
                <h3>广州科技贸易职业学院</h3>
                <div className="edu-meta">大专 <span>|</span> 艺术设计 <span>|</span> 2015 - 2018</div>
                <div className="edu-desc">主修艺术设计，学习平面设计、视觉传达、UI/UX 设计等课程，专注于数字媒体设计方向。</div>
              </div>
            </div>
          </div>
        </section>

        {/* 联系方式 */}
        <section className="section" id="contact">
          <div className="section-header">
            <div className="section-icon">📮</div>
            <h2 className="section-title">联系方式</h2>
          </div>

          <div className="contact-grid">
            <div className="contact-card">
              <h3>📇 联系信息</h3>
              <div className="space-y-4">
                <div className="contact-item">
                  <div className="contact-icon">✉️</div>
                  <div>
                    <div className="contact-label">邮箱</div>
                    <a href="mailto:z5631358@163.com" className="contact-value">z5631358@163.com</a>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">📱</div>
                  <div>
                    <div className="contact-label">电话</div>
                    <a href="tel:15521210971" className="contact-value">15521210971</a>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">💬</div>
                  <div>
                    <div className="contact-label">QQ</div>
                    <span className="contact-value">467459985</span>
                  </div>
                </div>

              </div>
            </div>

            <div className="contact-card">
              <h3>✍️ 给我留言</h3>
              <form className="space-y-4" onSubmit={(e) => {
                e.preventDefault();
                const nameInput = document.getElementById('name') as HTMLInputElement;
                const messageInput = document.getElementById('message') as HTMLTextAreaElement;
                
                if (nameInput && messageInput) {
                  const name = nameInput.value;
                  const message = messageInput.value;
                  
                  // 存储留言到localStorage
                  const messages = JSON.parse(localStorage.getItem('messages') || '[]');
                  messages.push({
                    id: Date.now(),
                    name,
                    message,
                    date: new Date().toISOString()
                  });
                  localStorage.setItem('messages', JSON.stringify(messages));
                  
                  // 清空表单
                  nameInput.value = '';
                  messageInput.value = '';
                  
                  alert('留言已提交！您可以在下方查看所有留言。');
                }
              }}>
                <div className="form-group">
                  <label htmlFor="name">姓名</label>
                  <input type="text" id="name" placeholder="你的姓名" required />
                </div>
                <div className="form-group">
                  <label htmlFor="message">建议或留言</label>
                  <textarea id="message" placeholder="分享你的建议或留言..." required></textarea>
                </div>
                <button type="submit" className="form-submit">提交留言</button>
              </form>
            </div>
            
            <div className="contact-card">
              <h3>📋 留言记录</h3>
              <div id="messagesList" className="space-y-4">
                {(() => {
                  const messages = JSON.parse(localStorage.getItem('messages') || '[]');
                  if (messages.length === 0) {
                    return <p className="text-[#9ca3af] text-sm">暂无留言</p>;
                  }
                  return messages.map((msg: any) => (
                    <div key={msg.id} className="border border-[#374151] rounded-lg p-3">
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-semibold text-[#34d399]">{msg.name}</span>
                        <span className="text-xs text-[#6b7280]">
                          {new Date(msg.date).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-sm text-[#9ca3af]">{msg.message}</p>
                    </div>
                  ));
                })()}
              </div>
              {JSON.parse(localStorage.getItem('messages') || '[]').length > 0 && (
                <button 
                  className="mt-4 w-full py-2 bg-[#111827] border border-[#374151] rounded-lg text-sm text-[#9ca3af] hover:bg-[#1f2937] transition-colors"
                  onClick={() => {
                    if (confirm('确定要清空所有留言吗？')) {
                      localStorage.removeItem('messages');
                      window.location.reload();
                    }
                  }}
                >
                  清空留言
                </button>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

interface NavLinkProps {
  to: string;
  children: React.ReactNode;
  isActive?: boolean;
}

const NavLink: React.FC<NavLinkProps> = ({ to, children, isActive = false }) => {
  return (
    <Link 
      to={to} 
      className={`text-sm transition-colors duration-300 ${isActive ? 'text-[#34d399]' : 'text-[#9ca3af] hover:text-[#34d399]'}`}
    >
      {children}
    </Link>
  );
};

export default AboutPage;