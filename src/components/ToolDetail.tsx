import React from 'react';
import { useParams, Link } from 'react-router-dom';

const ToolDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const toolId = parseInt(id || '1');

  const tools = {
    1: {
      title: "数据分析工具",
      description: "用于游戏数据分析的工具集，包括用户行为分析、留存率计算、付费转化分析等功能。",
      image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pixel%20style%20data%20analysis%20dashboard%20with%20charts%20and%20graphs,%208-bit%20style,%20green%20and%20black%20color%20scheme&image_size=square"
    },
    2: {
      title: "AI 工具",
      description: "基于AI的游戏运营辅助工具，包括智能活动策划、用户画像分析、内容生成等功能。",
      image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pixel%20style%20AI%20robot%20assistant%20with%20game%20elements,%208-bit%20style,%20green%20and%20black%20color%20scheme&image_size=square"
    },
    3: {
      title: "用户运营工具",
      description: "用户运营管理工具，包括用户分层、活动管理、社区运营等功能。",
      image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pixel%20style%20user%20management%20interface,%208-bit%20style,%20green%20and%20black%20color%20scheme&image_size=square",
      categories: [
        {
          title: "玩家数据分析（免费为主）",
          tools: [
            { name: "友盟+ (U-App)", url: "https://www.umeng.com", features: "免费版够用，支持埋点、留存、付费漏斗" },
            { name: "GameAnalytics", url: "https://gameanalytics.com", features: "完全免费，核心玩法验证、经济系统监控" },
            { name: "TapTap开发者中心", url: "https://developer.taptap.cn", features: "免费，基础数据、评价管理、预约统计" },
            { name: "微信小游戏数据助手", url: "https://mp.weixin.qq.com", features: "免费，微信生态游戏专属" },
            { name: "百度统计", url: "https://tongji.baidu.com", features: "免费，H5游戏/网页游戏适用" }
          ],
          tip: "推荐组合：友盟+（主）+ GameAnalytics（验证期）+ TapTap（社区联动）"
        },
        {
          title: "社区运营（零成本启动）",
          tools: [
            { name: "Fanbook", url: "https://fanbook.idreamsky.cn", features: "免费，创建游戏频道、玩家群管理、公告发布" },
            { name: "QQ频道", url: "https://pd.qq.com", features: "免费，官方频道、玩家分层、内容推送" },
            { name: "KOOK (开黑啦)", url: "https://www.kookapp.cn", features: "免费，语音社区、玩家开黑、反馈收集" },
            { name: "TapTap论坛", url: "https://developer.taptap.cn", features: "免费，官方论坛、玩家互动、BUG反馈" },
            { name: "哔哩哔哩 (B站)", url: "https://www.bilibili.com", features: "免费，视频内容、直播、玩家沉淀" },
            { name: "微信群/企业微信", url: "https://work.weixin.qq.com", features: "免费，核心玩家群、快速反馈" }
          ],
          tip: "推荐组合：Fanbook（主社区）+ B站（内容）+ 微信群（核心玩家）"
        },
        {
          title: "活动与玩家触达（低成本）",
          tools: [
            { name: "TapTap礼包码系统", url: "https://developer.taptap.cn", features: "免费，创建礼包、预约奖励、活动发放" },
            { name: "Firebase", url: "https://firebase.google.cn", features: "免费额度充足，A/B测试、远程配置、推送" },
            { name: "极光推送 (JPush)", url: "https://www.jiguang.cn", features: "免费版：日活<1000全免费，推送、定时消息" },
            { name: "个推", url: "https://www.getui.com", features: "免费版：基础推送功能" },
            { name: "兔小巢", url: "https://txc.qq.com", features: "完全免费，玩家反馈、BUG收集、更新公告" },
            { name: "问卷星", url: "https://www.wjx.cn", features: "免费版，玩家调研、满意度调查" }
          ],
          tip: "推荐组合：TapTap礼包（活动）+ Firebase（配置）+ 极光推送（召回）+ 兔小巢（反馈）"
        },
        {
          title: "内容创作与素材（免费工具）",
          tools: [
            { name: "剪映", url: "https://www.capcut.cn", features: "游戏视频剪辑、宣传PV制作" },
            { name: "Canva可画", url: "https://www.canva.cn", features: "海报、宣传图、社交媒体素材" },
            { name: "稿定设计", url: "https://www.gaoding.com", features: "游戏封面、活动图、免费模板多" },
            { name: "ScreenToGif", url: "https://www.screentogif.com", features: "游戏动图录制、教程制作" },
            { name: "OBS Studio", url: "https://obsproject.com", features: "游戏直播、录屏、免费开源" }
          ]
        },
        {
          title: "学习资源（免费）",
          tools: [
            { name: "Gad腾讯游戏开发者平台", url: "https://gad.qq.com", features: "游戏设计、运营经验、技术分享" },
            { name: "indienova", url: "https://indienova.cn", features: "独立游戏开发、发行经验" },
            { name: "TapTap开发者文档", url: "https://developer.taptap.cn/docs", features: "接入指南、运营手册、最佳实践" },
            { name: "Unity中文课堂", url: "https://learn.u3d.cn", features: "游戏开发、运营基础课程" },
            { name: "B站游戏区", url: "https://www.bilibili.com/games", features: "竞品分析、玩家喜好、内容趋势" }
          ]
        }
      ]
    },
    4: {
      title: "市场推广工具",
      description: "游戏市场推广工具，包括渠道管理、素材管理、效果分析等功能。",
      image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pixel%20style%20marketing%20campaign%20dashboard,%208-bit%20style,%20green%20and%20black%20color%20scheme&image_size=square",
      categories: [
        {
          title: "渠道管理（投放与聚合）",
          tools: [
            { name: "巨量引擎", url: "https://ad.oceanengine.com", features: "抖音、今日头条、西瓜视频等字节系流量采买" },
            { name: "腾讯广告", url: "https://ad.qq.com", features: "微信、QQ、腾讯视频、应用宝等腾讯系流量" },
            { name: "百度营销", url: "https://marketing.baidu.com", features: "百度搜索、信息流、贴吧等" },
            { name: "快手磁力引擎", url: "https://ad.e.kuaishou.com", features: "快手短视频、直播引流" },
            { name: "B站花火/三连推广", url: "https://cm.bilibili.com", features: "B站UP主合作、Z世代用户获取" },
            { name: "TapTap开发者平台", url: "https://developer.taptap.cn", features: "游戏社区分发、玩家运营" },
            { name: "热云数据 (TrackingIO)", url: "https://www.reyun.com", features: "渠道归因、反作弊、投放监测" },
            { name: "AppsFlyer 中国版", url: "https://www.appsflyer.com/cn", features: "全球化归因，支持国内渠道" },
            { name: "Adjust 中国", url: "https://www.adjust.com/zh", features: "移动归因与数据分析" }
          ]
        },
        {
          title: "素材管理与创意优化",
          tools: [
            { name: "有米云 (AppGrowing)", url: "https://www.youmi.net", features: "买量素材库、竞品创意分析、投放趋势" },
            { name: "DataEye", url: "https://www.dataeye.com", features: "游戏买量数据、素材创意洞察、ADX监测" },
            { name: "热云数据 (素材洞察)", url: "https://www.reyun.com", features: "素材效果追踪、智能标签管理" },
            { name: "蝉大师", url: "https://www.chandashi.com", features: "ASO优化、竞品素材监控" },
            { name: "七麦数据", url: "https://www.qimai.cn", features: "App Store/安卓商店数据、关键词优化" },
            { name: "广大大 (SocialPeta)", url: "https://www.guangdada.net", features: "全球素材库、创意灵感、竞品分析" }
          ]
        },
        {
          title: "效果分析与数据监测",
          tools: [
            { name: "友盟+ (U-App)", url: "https://www.umeng.com", features: "游戏埋点、玩家行为分析、留存漏斗" },
            { name: "TalkingData", url: "https://www.talkingdata.com", features: "游戏运营分析、用户画像、LTV预测" },
            { name: "神策数据 (游戏版)", url: "https://www.sensorsdata.cn", features: "玩家分层、付费转化分析、活动效果" },
            { name: "数数科技 (ThinkingData)", url: "https://www.thinkingdata.cn", features: "专为游戏设计，关卡分析、数值调优" },
            { name: "GameAnalytics", url: "https://gameanalytics.com", features: "免费游戏分析，关卡平衡、经济系统" },
            { name: "Firebase (谷歌)", url: "https://firebase.google.cn", features: "崩溃监控、A/B测试、事件分析（国内可用）" }
          ]
        }
      ]
    }
  };

  const tool = tools[toolId as keyof typeof tools];

  if (!tool) {
    return (
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <Link 
            to="/tools" 
            className="inline-block text-[#00FF00] border-2 border-[#00FF00] px-4 py-2 font-pixel text-sm mb-8 hover:bg-[#00FF00] hover:text-black transition-colors duration-300"
          >
            返回工具列表
          </Link>
          <div className="text-center">
            <h1 className="text-[#00FF00] font-pixel text-4xl mb-4">
              工具不存在
            </h1>
            <p className="text-[#00FFFF] font-mono">
              请返回工具列表选择正确的工具
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <Link 
          to="/tools" 
          className="inline-block text-[#00FF00] border-2 border-[#00FF00] px-4 py-2 font-pixel text-sm mb-8 hover:bg-[#00FF00] hover:text-black transition-colors duration-300"
        >
          返回工具列表
        </Link>
        
        <div className="max-w-4xl mx-auto">
          <h1 className="text-[#00FF00] font-pixel text-4xl mb-6">
            {tool.title}
          </h1>
          
          <div className="mb-8">
            <img 
              src={tool.image} 
              alt={tool.title} 
              className="w-full h-64 object-cover border-2 border-[#00FF00]"
            />
          </div>
          
          <div className="mb-8">
            <h2 className="text-[#00FF00] font-pixel text-2xl mb-4">
              工具描述
            </h2>
            <p className="text-[#00FFFF] font-mono text-lg">
              {tool.description}
            </p>
          </div>
          
          {tool.categories && (
            <div className="space-y-12">
              {tool.categories.map((category, index) => (
                <div key={index}>
                  <h2 className="text-[#00FF00] font-pixel text-2xl mb-6">
                    {category.title}
                  </h2>
                  <div className="overflow-x-auto">
                    <table className="w-full border-2 border-[#00FF00]">
                      <thead>
                        <tr className="border-b-2 border-[#00FF00]">
                          <th className="border-r-2 border-[#00FF00] p-4 text-[#00FF00] font-pixel text-sm">工具</th>
                          <th className="border-r-2 border-[#00FF00] p-4 text-[#00FF00] font-pixel text-sm">官网</th>
                          <th className="p-4 text-[#00FF00] font-pixel text-sm">核心功能</th>
                        </tr>
                      </thead>
                      <tbody>
                        {category.tools.map((item, itemIndex) => (
                          <tr key={itemIndex} className="border-b border-[#00FF00]">
                            <td className="border-r-2 border-[#00FF00] p-4 text-[#00FFFF] font-mono text-sm">
                              {item.name}
                            </td>
                            <td className="border-r-2 border-[#00FF00] p-4">
                              <a 
                                href={item.url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-[#00FFFF] font-mono text-sm hover:underline"
                              >
                                {item.url}
                              </a>
                            </td>
                            <td className="p-4 text-[#00FFFF] font-mono text-sm">
                              {item.features}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {category.tip && (
                    <div className="mt-4 p-4 bg-[#1A1A1A] border-2 border-[#00FF00]">
                      <p className="text-[#00FFFF] font-mono text-sm">
                        💡 {category.tip}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ToolDetail;