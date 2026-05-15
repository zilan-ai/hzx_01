import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const ToolDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const toolId = parseInt(id || '1');

  // 滚动到顶部
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // 根据不同的toolId显示不同的内容
  const renderToolContent = () => {
    switch(toolId) {
      case 1:
        return (
          <div>
            <div className="page-header mb-12">
              <Link to="/tools" className="inline-flex items-center gap-2 text-[#34d399] text-sm mb-5 opacity-80 hover:opacity-100 transition-opacity">
                ← 返回工具首页
              </Link>
              <h1 className="text-3xl font-bold mb-3 bg-gradient-to-r from-[#34d399] to-[#4ade80] bg-clip-text text-transparent">
                数据分析工具箱
              </h1>
              <p className="text-[#9ca3af] text-base max-w-2xl">
                游戏数据分析的核心工具集，帮助运营团队快速了解玩家行为、优化游戏体验、提升付费转化。
              </p>
            </div>

            <section className="category mb-12 animate-fadeInUp">
              <div className="category-header flex items-center gap-3 mb-5 pb-3 border-b border-[#374151]">
                <div className="category-icon w-9 h-9 bg-[rgba(52,211,153,0.08)] border border-[rgba(52,211,153,0.2)] rounded-md flex items-center justify-center">
                  📊
                </div>
                <h2 className="category-title text-xl font-bold">核心分析工具</h2>
                <span className="ml-auto category-badge bg-[rgba(52,211,153,0.1)] text-[#34d399] px-2.5 py-1 rounded-full text-xs font-semibold border border-[rgba(52,211,153,0.15)]">
                  免费为主
                </span>
              </div>
              <div className="tools-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <ToolCard 
                  name="友盟+ (U-App)" 
                  tag="免费版够用" 
                  desc="支持埋点、留存、付费漏斗分析，国内手游数据分析标配工具。" 
                  features={["埋点", "留存", "付费漏斗"]} 
                  url="https://www.umeng.com" 
                />
                <ToolCard 
                  name="GameAnalytics" 
                  tag="完全免费" 
                  desc="核心玩法验证、经济系统监控，适合独立游戏和中小团队。" 
                  features={["玩法验证", "经济监控"]} 
                  url="https://gameanalytics.com" 
                />
                <ToolCard 
                  name="TapTap 开发者中心" 
                  tag="免费" 
                  desc="基础数据、评价管理、预约统计，TapTap 渠道运营必备。" 
                  features={["评价管理", "预约统计"]} 
                  url="https://developer.taptap.cn" 
                />
              </div>
            </section>
          </div>
        );
      case 2:
        return (
          <div>
            <div className="page-header mb-12">
              <Link to="/tools" className="inline-flex items-center gap-2 text-[#34d399] text-sm mb-5 opacity-80 hover:opacity-100 transition-opacity">
                ← 返回工具首页
              </Link>
              <h1 className="text-3xl font-bold mb-3 bg-gradient-to-r from-[#34d399] to-[#4ade80] bg-clip-text text-transparent">
                AI 运营助手
              </h1>
              <p className="text-[#9ca3af] text-base max-w-2xl">
                基于AI技术的游戏运营辅助工具，帮助运营团队提高工作效率、优化决策过程。
              </p>
            </div>

            <section className="category mb-12 animate-fadeInUp">
              <div className="category-header flex items-center gap-3 mb-5 pb-3 border-b border-[#374151]">
                <div className="category-icon w-9 h-9 bg-[rgba(52,211,153,0.08)] border border-[rgba(52,211,153,0.2)] rounded-md flex items-center justify-center">
                  🤖
                </div>
                <h2 className="category-title text-xl font-bold">AI 工具推荐</h2>
                <span className="ml-auto category-badge bg-[rgba(52,211,153,0.1)] text-[#34d399] px-2.5 py-1 rounded-full text-xs font-semibold border border-[rgba(52,211,153,0.15)]">
                  实用工具
                </span>
              </div>
              <div className="tools-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <ToolCard 
                  name="ChatGPT" 
                  tag="付费" 
                  desc="智能活动策划、用户画像分析、内容生成，游戏运营全能助手。" 
                  features={["活动策划", "内容生成", "数据分析"]} 
                  url="https://chat.openai.com" 
                />
                <ToolCard 
                  name="Claude" 
                  tag="免费/付费" 
                  desc="长文本处理、游戏剧情生成、玩家反馈分析，适合深度内容创作。" 
                  features={["长文本", "剧情生成", "反馈分析"]} 
                  url="https://claude.ai" 
                />
                <ToolCard 
                  name="Midjourney" 
                  tag="付费" 
                  desc="游戏素材生成、角色设计、场景概念图，AI绘画工具。" 
                  features={["素材生成", "角色设计", "场景概念"]} 
                  url="https://www.midjourney.com" 
                />
              </div>
            </section>
          </div>
        );
      case 3:
        return (
          <div>
            <div className="page-header mb-12">
              <Link to="/tools" className="inline-flex items-center gap-2 text-[#34d399] text-sm mb-5 opacity-80 hover:opacity-100 transition-opacity">
                ← 返回工具首页
              </Link>
              <h1 className="text-3xl font-bold mb-3 bg-gradient-to-r from-[#34d399] to-[#4ade80] bg-clip-text text-transparent">
                用户运营工具箱
              </h1>
              <p className="text-[#9ca3af] text-base max-w-2xl">
                基于 7 年游戏运营实战经验整理的工具清单，覆盖数据分析、社区运营、活动触达等核心场景。所有工具均经过实际项目验证。
              </p>
            </div>

            {/* 玩家数据分析 */}
            <section className="category mb-12 animate-fadeInUp">
              <div className="category-header flex items-center gap-3 mb-5 pb-3 border-b border-[#374151]">
                <div className="category-icon w-9 h-9 bg-[rgba(52,211,153,0.08)] border border-[rgba(52,211,153,0.2)] rounded-md flex items-center justify-center">
                  📊
                </div>
                <h2 className="category-title text-xl font-bold">玩家数据分析</h2>
                <span className="ml-auto category-badge bg-[rgba(52,211,153,0.1)] text-[#34d399] px-2.5 py-1 rounded-full text-xs font-semibold border border-[rgba(52,211,153,0.15)]">
                  免费为主
                </span>
              </div>
              <div className="tools-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <ToolCard 
                  name="友盟+ (U-App)" 
                  tag="免费版够用" 
                  desc="支持埋点、留存、付费漏斗分析，国内手游数据分析标配工具。" 
                  features={["埋点", "留存", "付费漏斗"]} 
                  url="https://www.umeng.com" 
                />
                <ToolCard 
                  name="GameAnalytics" 
                  tag="完全免费" 
                  desc="核心玩法验证、经济系统监控，适合独立游戏和中小团队。" 
                  features={["玩法验证", "经济监控"]} 
                  url="https://gameanalytics.com" 
                />
                <ToolCard 
                  name="TapTap 开发者中心" 
                  tag="免费" 
                  desc="基础数据、评价管理、预约统计，TapTap 渠道运营必备。" 
                  features={["评价管理", "预约统计"]} 
                  url="https://developer.taptap.cn" 
                />
                <ToolCard 
                  name="微信小游戏数据助手" 
                  tag="微信生态专属" 
                  desc="微信小游戏官方数据后台，专注微信生态游戏运营。" 
                  features={["微信生态", "小游戏"]} 
                  url="https://mp.weixin.qq.com" 
                />
                <ToolCard 
                  name="百度统计" 
                  tag="免费" 
                  desc="H5 游戏 / 网页游戏适用，流量来源与用户行为分析。" 
                  features={["H5游戏", "流量分析"]} 
                  url="https://tongji.baidu.com" 
                />
              </div>
              <div className="recommendation mt-4 bg-gradient-to-br from-[rgba(52,211,153,0.05)] to-[rgba(52,211,153,0.02)] border border-[rgba(52,211,153,0.15)] rounded-lg p-3.5 flex items-center gap-2.5">
                <span className="recommendation-icon">💡</span>
                <span className="recommendation-text text-sm text-[#9ca3af]">
                  <strong className="text-[#34d399] font-semibold">推荐组合：</strong>
                  友盟+（主）+ GameAnalytics（验证期）+ TapTap（社区联动）
                </span>
              </div>
            </section>

            {/* 社区运营 */}
            <section className="category mb-12 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
              <div className="category-header flex items-center gap-3 mb-5 pb-3 border-b border-[#374151]">
                <div className="category-icon w-9 h-9 bg-[rgba(52,211,153,0.08)] border border-[rgba(52,211,153,0.2)] rounded-md flex items-center justify-center">
                  💬
                </div>
                <h2 className="category-title text-xl font-bold">社区运营</h2>
                <span className="ml-auto category-badge bg-[rgba(52,211,153,0.1)] text-[#34d399] px-2.5 py-1 rounded-full text-xs font-semibold border border-[rgba(52,211,153,0.15)]">
                  零成本启动
                </span>
              </div>
              <div className="tools-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <ToolCard 
                  name="Fanbook" 
                  tag="免费" 
                  desc="创建游戏频道、玩家群管理、公告发布，游戏社区运营首选。" 
                  features={["频道管理", "公告发布"]} 
                  url="https://fanbook.idreamsky.cn" 
                />
                <ToolCard 
                  name="QQ 频道" 
                  tag="免费" 
                  desc="官方频道、玩家分层、内容推送，QQ 生态用户沉淀利器。" 
                  features={["玩家分层", "内容推送"]} 
                  url="https://pd.qq.com" 
                />
                <ToolCard 
                  name="KOOK (开黑啦)" 
                  tag="免费" 
                  desc="语音社区、玩家开黑、反馈收集，适合核心玩家群体维护。" 
                  features={["语音社区", "反馈收集"]} 
                  url="https://www.kookapp.cn" 
                />
                <ToolCard 
                  name="TapTap 论坛" 
                  tag="免费" 
                  desc="官方论坛、玩家互动、BUG 反馈，TapTap 渠道标配社区。" 
                  features={["玩家互动", "BUG反馈"]} 
                  url="https://developer.taptap.cn" 
                />
                <ToolCard 
                  name="哔哩哔哩 (B站)" 
                  tag="免费" 
                  desc="视频内容、直播、玩家沉淀，年轻玩家群体核心阵地。" 
                  features={["视频内容", "直播"]} 
                  url="https://www.bilibili.com" 
                />
                <ToolCard 
                  name="微信群 / 企业微信" 
                  tag="免费" 
                  desc="核心玩家群、快速反馈，最轻量的用户运营触达方式。" 
                  features={["核心玩家", "快速反馈"]} 
                  url="https://work.weixin.qq.com" 
                />
              </div>
              <div className="recommendation mt-4 bg-gradient-to-br from-[rgba(52,211,153,0.05)] to-[rgba(52,211,153,0.02)] border border-[rgba(52,211,153,0.15)] rounded-lg p-3.5 flex items-center gap-2.5">
                <span className="recommendation-icon">💡</span>
                <span className="recommendation-text text-sm text-[#9ca3af]">
                  <strong className="text-[#34d399] font-semibold">推荐组合：</strong>
                  Fanbook（主社区）+ B站（内容）+ 微信群（核心玩家）
                </span>
              </div>
            </section>

            {/* 活动与玩家触达 */}
            <section className="category mb-12 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
              <div className="category-header flex items-center gap-3 mb-5 pb-3 border-b border-[#374151]">
                <div className="category-icon w-9 h-9 bg-[rgba(52,211,153,0.08)] border border-[rgba(52,211,153,0.2)] rounded-md flex items-center justify-center">
                  🎯
                </div>
                <h2 className="category-title text-xl font-bold">活动与玩家触达</h2>
                <span className="ml-auto category-badge bg-[rgba(52,211,153,0.1)] text-[#34d399] px-2.5 py-1 rounded-full text-xs font-semibold border border-[rgba(52,211,153,0.15)]">
                  低成本
                </span>
              </div>
              <div className="tools-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <ToolCard 
                  name="TapTap 礼包码系统" 
                  tag="免费" 
                  desc="创建礼包、预约奖励、活动发放，TapTap 渠道活动运营利器。" 
                  features={["礼包码", "预约奖励"]} 
                  url="https://developer.taptap.cn" 
                />
                <ToolCard 
                  name="Firebase" 
                  tag="免费额度充足" 
                  desc="A/B 测试、远程配置、推送，Google 生态运营工具。" 
                  features={["A/B测试", "远程配置", "推送"]} 
                  url="https://firebase.google.cn" 
                />
                <ToolCard 
                  name="极光推送 (JPush)" 
                  tag="日活<1000免费" 
                  desc="推送、定时消息，国内安卓推送首选，到达率稳定。" 
                  features={["推送", "定时消息"]} 
                  url="https://www.jiguang.cn" 
                />
                <ToolCard 
                  name="个推" 
                  tag="免费版基础功能" 
                  desc="国内推送服务，多平台支持，适合中小团队。" 
                  features={["多平台", "推送服务"]} 
                  url="https://www.getui.com" 
                />
                <ToolCard 
                  name="兔小巢" 
                  tag="完全免费" 
                  desc="玩家反馈、BUG 收集、更新公告，腾讯出品的用户反馈工具。" 
                  features={["玩家反馈", "BUG收集", "更新公告"]} 
                  url="https://txc.qq.com" 
                />
                <ToolCard 
                  name="问卷星" 
                  tag="免费版可用" 
                  desc="玩家调研、满意度调查，快速了解玩家需求。" 
                  features={["玩家调研", "满意度调查"]} 
                  url="https://www.wjx.cn" 
                />
              </div>
              <div className="recommendation mt-4 bg-gradient-to-br from-[rgba(52,211,153,0.05)] to-[rgba(52,211,153,0.02)] border border-[rgba(52,211,153,0.15)] rounded-lg p-3.5 flex items-center gap-2.5">
                <span className="recommendation-icon">💡</span>
                <span className="recommendation-text text-sm text-[#9ca3af]">
                  <strong className="text-[#34d399] font-semibold">推荐组合：</strong>
                  TapTap礼包（活动）+ Firebase（配置）+ 极光推送（召回）+ 兔小巢（反馈）
                </span>
              </div>
            </section>

            {/* 内容创作与素材 */}
            <section className="category mb-12 animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
              <div className="category-header flex items-center gap-3 mb-5 pb-3 border-b border-[#374151]">
                <div className="category-icon w-9 h-9 bg-[rgba(52,211,153,0.08)] border border-[rgba(52,211,153,0.2)] rounded-md flex items-center justify-center">
                  🎨
                </div>
                <h2 className="category-title text-xl font-bold">内容创作与素材</h2>
                <span className="ml-auto category-badge bg-[rgba(52,211,153,0.1)] text-[#34d399] px-2.5 py-1 rounded-full text-xs font-semibold border border-[rgba(52,211,153,0.15)]">
                  免费工具
                </span>
              </div>
              <div className="tools-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <ToolCard 
                  name="剪映" 
                  tag="免费" 
                  desc="游戏视频剪辑、宣传 PV 制作，手机端就能轻松上手。" 
                  features={["视频剪辑", "PV制作", "手机端"]} 
                  url="https://www.capcut.cn" 
                />
                <ToolCard 
                  name="Canva 可画" 
                  tag="免费/付费" 
                  desc="海报、宣传图、社交媒体素材，海量模板快速出图。" 
                  features={["海报设计", "宣传图", "社交媒体"]} 
                  url="https://www.canva.cn" 
                />
                <ToolCard 
                  name="稿定设计" 
                  tag="免费/付费" 
                  desc="游戏封面、活动图、免费模板多，快速完成设计需求。" 
                  features={["游戏封面", "活动图", "模板多"]} 
                  url="https://www.gaoding.com" 
                />
                <ToolCard 
                  name="ScreenToGif" 
                  tag="免费开源" 
                  desc="游戏动图录制、教程制作，轻量好用的 GIF 录制工具。" 
                  features={["动图录制", "教程制作"]} 
                  url="https://www.screentogif.com" 
                />
                <ToolCard 
                  name="OBS Studio" 
                  tag="免费开源" 
                  desc="游戏直播、录屏，专业的开源录制直播工具。" 
                  features={["游戏直播", "录屏"]} 
                  url="https://obsproject.com" 
                />
              </div>
            </section>

            {/* 学习资源 */}
            <section className="category mb-12 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
              <div className="category-header flex items-center gap-3 mb-5 pb-3 border-b border-[#374151]">
                <div className="category-icon w-9 h-9 bg-[rgba(52,211,153,0.08)] border border-[rgba(52,211,153,0.2)] rounded-md flex items-center justify-center">
                  📚
                </div>
                <h2 className="category-title text-xl font-bold">学习资源</h2>
                <span className="ml-auto category-badge bg-[rgba(52,211,153,0.1)] text-[#34d399] px-2.5 py-1 rounded-full text-xs font-semibold border border-[rgba(52,211,153,0.15)]">
                  免费
                </span>
              </div>
              <div className="tools-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <ToolCard 
                  name="Gad 腾讯游戏开发者平台" 
                  tag="免费" 
                  desc="游戏设计、运营经验、技术分享，腾讯出品的游戏开发者社区。" 
                  features={["游戏设计", "运营经验", "技术分享"]} 
                  url="https://gad.qq.com" 
                />
                <ToolCard 
                  name="indienova" 
                  tag="免费" 
                  desc="独立游戏开发、发行经验，独立游戏开发者社区。" 
                  features={["独立游戏", "发行经验"]} 
                  url="https://indienova.cn" 
                />
                <ToolCard 
                  name="TapTap 开发者文档" 
                  tag="免费" 
                  desc="接入指南、运营手册、最佳实践，TapTap 官方文档。" 
                  features={["接入指南", "运营手册", "最佳实践"]} 
                  url="https://developer.taptap.cn/docs" 
                />
                <ToolCard 
                  name="Unity 中文课堂" 
                  tag="免费/付费" 
                  desc="游戏开发、运营基础课程，Unity 官方学习平台。" 
                  features={["游戏开发", "运营课程"]} 
                  url="https://learn.u3d.cn" 
                />
                <ToolCard 
                  name="B站游戏区" 
                  tag="免费" 
                  desc="竞品分析、玩家喜好、内容趋势，了解玩家的最佳窗口。" 
                  features={["竞品分析", "玩家喜好", "内容趋势"]} 
                  url="https://www.bilibili.com/games" 
                />
              </div>
            </section>
          </div>
        );
      case 4:
        return (
          <div>
            <div className="page-header mb-12">
              <Link to="/tools" className="inline-flex items-center gap-2 text-[#34d399] text-sm mb-5 opacity-80 hover:opacity-100 transition-opacity">
                ← 返回工具首页
              </Link>
              <h1 className="text-3xl font-bold mb-3 bg-gradient-to-r from-[#34d399] to-[#4ade80] bg-clip-text text-transparent">
                市场推广工具箱
              </h1>
              <p className="text-[#9ca3af] text-base max-w-2xl">
                游戏市场推广的核心工具集，帮助运营团队提高渠道效率、优化素材效果、分析投放数据。
              </p>
            </div>

            <section className="category mb-12 animate-fadeInUp">
              <div className="category-header flex items-center gap-3 mb-5 pb-3 border-b border-[#374151]">
                <div className="category-icon w-9 h-9 bg-[rgba(52,211,153,0.08)] border border-[rgba(52,211,153,0.2)] rounded-md flex items-center justify-center">
                  📣
                </div>
                <h2 className="category-title text-xl font-bold">渠道管理工具</h2>
                <span className="ml-auto category-badge bg-[rgba(52,211,153,0.1)] text-[#34d399] px-2.5 py-1 rounded-full text-xs font-semibold border border-[rgba(52,211,153,0.15)]">
                  投放与聚合
                </span>
              </div>
              <div className="tools-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <ToolCard 
                  name="巨量引擎" 
                  tag="付费" 
                  desc="抖音、今日头条、西瓜视频等字节系流量采买，游戏买量主要渠道。" 
                  features={["字节系", "精准投放", "素材优化"]} 
                  url="https://ad.oceanengine.com" 
                />
                <ToolCard 
                  name="腾讯广告" 
                  tag="付费" 
                  desc="微信、QQ、腾讯视频、应用宝等腾讯系流量，社交属性强。" 
                  features={["腾讯系", "社交投放", "应用宝"]} 
                  url="https://ad.qq.com" 
                />
                <ToolCard 
                  name="TapTap开发者平台" 
                  tag="免费/付费" 
                  desc="游戏社区分发、玩家运营，游戏垂直领域最佳渠道。" 
                  features={["社区分发", "玩家运营", "预约管理"]} 
                  url="https://developer.taptap.cn" 
                />
              </div>
            </section>
          </div>
        );
      case 5:
        return (
          <div>
            <div className="page-header mb-12">
              <Link to="/tools" className="inline-flex items-center gap-2 text-[#34d399] text-sm mb-5 opacity-80 hover:opacity-100 transition-opacity">
                ← 返回工具首页
              </Link>
              <h1 className="text-3xl font-bold mb-3 bg-gradient-to-r from-[#34d399] to-[#4ade80] bg-clip-text text-transparent">
                AI 工具导航
              </h1>
              <p className="text-[#9ca3af] text-base max-w-2xl">
                精选国内外主流AI工具，涵盖创作、编程、办公等场景，助你快速找到最适合的AI伙伴。
              </p>
            </div>

            <section className="category mb-12 animate-fadeInUp">
              <div className="category-header flex items-center gap-3 mb-5 pb-3 border-b border-[#374151]">
                <div className="category-icon w-9 h-9 bg-[rgba(52,211,153,0.08)] border border-[rgba(52,211,153,0.2)] rounded-md flex items-center justify-center">
                  🇨🇳
                </div>
                <h2 className="category-title text-xl font-bold">国内 AI 工具</h2>
                <span className="ml-auto category-badge bg-[rgba(52,211,153,0.1)] text-[#34d399] px-2.5 py-1 rounded-full text-xs font-semibold border border-[rgba(52,211,153,0.15)]">
                  无需翻墙
                </span>
              </div>
              <div className="tools-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <ToolCard
                  name="即梦"
                  tag="免费积分"
                  desc={'一站式\u201cAI片场\u201d，电商与短视频创作神器，每日签到免费积分。'}
                  features={["AI片场", "短视频", "电商创作"]}
                  url="https://jimeng.jianying.com/ai-tool/home"
                />
                <ToolCard
                  name="千问"
                  tag="免费"
                  desc="阿里生态全能型助手，原生多模态与生活服务Agent。"
                  features={["多模态", "生活服务", "阿里生态"]}
                  url="https://www.qianwen.com/"
                />
                <ToolCard
                  name="豆包"
                  tag="免费"
                  desc={'极具\u201c网感\u201d的情绪陪伴与多模态交互搭子。'}
                  features={["情绪陪伴", "多模态", "交互搭子"]}
                  url="https://www.doubao.com/chat/"
                />
                <ToolCard
                  name="元宝"
                  tag="免费"
                  desc="深度整合微信生态的办公与资讯效率工具。"
                  features={["微信生态", "办公效率", "资讯整合"]}
                  url="https://yuanbao.tencent.com/chat/naQivTmsDa"
                />
                <ToolCard
                  name="Kimi"
                  tag="免费"
                  desc="专注生产力与复杂任务的长文本专家。"
                  features={["长文本", "生产力", "复杂任务"]}
                  url="https://www.kimi.com/"
                />
                <ToolCard
                  name="小云雀"
                  tag="免费"
                  desc="零门槛AI短剧与短视频创作Agent。"
                  features={["短剧创作", "短视频", "零门槛"]}
                  url="https://xyq.jianying.com/"
                />
                <ToolCard
                  name="DeepSeek"
                  tag="免费"
                  desc="硬核的编程与逻辑推理专家。"
                  features={["编程", "逻辑推理", "硬核技术"]}
                  url="https://www.deepseek.com/"
                />
              </div>
            </section>

            <section className="category mb-12 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
              <div className="category-header flex items-center gap-3 mb-5 pb-3 border-b border-[#374151]">
                <div className="category-icon w-9 h-9 bg-[rgba(52,211,153,0.08)] border border-[rgba(52,211,153,0.2)] rounded-md flex items-center justify-center">
                  🌍
                </div>
                <h2 className="category-title text-xl font-bold">国外 AI 工具</h2>
                <span className="ml-auto category-badge bg-[rgba(239,68,68,0.1)] text-[#f87171] px-2.5 py-1 rounded-full text-xs font-semibold border border-[rgba(239,68,68,0.15)]">
                  需科学上网
                </span>
              </div>
              <div className="tools-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <ToolCard
                  name="OpenAI (ChatGPT)"
                  tag="付费/免费版"
                  desc={'从\u201c陪你聊天\u201d到\u201c替你干活\u201d的超级智能体。'}
                  features={["超级智能体", "多模态", "Agent"]}
                  url="https://openai.com/"
                  limitation="有国内阉割版，满血需要科学上网"
                />
                <ToolCard
                  name="Google (Gemini)"
                  tag="免费/付费"
                  desc={'原生多模态与全栈推理的\u201cAI战神\u201d。'}
                  features={["多模态", "全栈推理", "Google生态"]}
                  url="https://gemini.google.com"
                  limitation="科学上网"
                />
                <ToolCard
                  name="Anthropic (Claude)"
                  tag="付费/免费版"
                  desc={'最懂安全与可解释性的\u201c靠谱同事\u201d。'}
                  features={["安全可靠", "可解释性", "长文本"]}
                  url="https://claude.ai"
                  limitation="科学上网"
                />
              </div>
              <div className="recommendation mt-4 bg-gradient-to-br from-[rgba(239,68,68,0.05)] to-[rgba(239,68,68,0.02)] border border-[rgba(239,68,68,0.15)] rounded-lg p-3.5 flex items-center gap-2.5">
                <span className="recommendation-icon">⚠️</span>
                <span className="recommendation-text text-sm text-[#9ca3af]">
                  <strong className="text-[#f87171] font-semibold">温馨提示：</strong>
                  以上国外工具在国内使用需要科学上网，部分工具存在国内阉割版，功能可能不完整。
                </span>
              </div>
            </section>
          </div>
        );
      default:
        return (
          <div className="text-center py-16">
            <h2 className="text-2xl font-bold text-[#34d399] mb-4">工具不存在</h2>
            <p className="text-[#9ca3af]">请返回工具列表选择正确的工具</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f9fafb]">
      <nav className="fixed top-0 w-full bg-[rgba(10,10,10,0.85)] backdrop-blur-md border-b border-[#374151] z-100">
        <div className="max-w-7xl mx-auto h-16 flex justify-between items-center px-4 sm:px-6 lg:px-8">
          <Link to="/" className="text-[#34d399] font-bold text-lg tracking-wider">HZX</Link>
          <div className="hidden md:flex space-x-7">
            <NavLink to="/">首页</NavLink>
            <NavLink to="/skills">技能</NavLink>
            <NavLink to="/projects">项目</NavLink>
            <NavLink to="/tools" isActive={true}>工具</NavLink>
            <NavLink to="/about">关于</NavLink>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {renderToolContent()}
      </main>


    </div>
  );
};

interface ToolCardProps {
  name: string;
  tag: string;
  desc: string;
  features: string[];
  url: string;
  limitation?: string;
}

const ToolCard: React.FC<ToolCardProps> = ({ name, tag, desc, features, url, limitation }) => {
  return (
    <div className="tool-card bg-[#111827] border border-[#374151] rounded-lg p-5 transition-all duration-300 hover:border-[#34d399] hover:-translate-y-1 hover:shadow-lg hover:shadow-[#34d399]/15 relative overflow-hidden">
      <div className="tool-card-before absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#34d399] to-transparent opacity-0 transition-opacity duration-300"></div>
      <div className="tool-header flex justify-between items-start mb-2.5">
        <span className="tool-name text-base font-semibold">{name}</span>
        <span className="tool-tag text-xs text-[#34d399] bg-[rgba(52,211,153,0.1)] px-2 py-0.5 rounded-md border border-[rgba(52,211,153,0.15)] whitespace-nowrap">
          {tag}
        </span>
      </div>
      <p className="tool-desc text-sm text-[#9ca3af] line-clamp-2 mb-3.5">{desc}</p>
      {limitation && (
        <div className="mb-3.5 flex items-center gap-1.5 text-xs text-[#f87171] bg-[rgba(239,68,68,0.08)] px-2.5 py-1.5 rounded-md border border-[rgba(239,68,68,0.15)]">
          <span>⚠️</span>
          <span>{limitation}</span>
        </div>
      )}
      <div className="tool-footer flex justify-between items-center pt-3 border-t border-[#374151]">
        <div className="tool-features flex gap-1.5 flex-wrap">
          {features.map((feature, index) => (
            <span key={index} className="feature-pill text-xs text-[#6b7280] bg-[rgba(255,255,255,0.03)] px-2 py-0.75 rounded-md border border-[#374151]">
              {feature}
            </span>
          ))}
        </div>
        <a href={url} target="_blank" rel="noopener noreferrer" className="tool-link text-[#34d399] text-sm font-medium flex items-center gap-1 transition-all duration-300 hover:gap-2">
          访问
          <span>→</span>
        </a>
      </div>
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

export default ToolDetail;