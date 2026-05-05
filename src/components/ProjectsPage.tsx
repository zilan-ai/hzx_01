import React from 'react';

const ProjectsPage: React.FC = () => {
  return (
    <section className="py-20 bg-[#0a0a0a]">
      <div className="container mx-auto px-4">
        {/* 页面标题 */}
        <div className="text-center mb-16">
          <h1 className="text-3xl font-bold mb-3 bg-gradient-to-r from-[#34d399] to-[#4ade80] bg-clip-text text-transparent">
            项目经历
          </h1>
          <p className="text-gray-400 text-base">
            从渠道对接到长线运营，数据驱动的游戏发行实战
          </p>
        </div>

        {/* 核心项目 */}
        <div className="bg-[#111827] border border-[#1f2937] rounded-2xl p-10 mb-10 relative overflow-hidden transition-all duration-400 hover:border-[#34d399] hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#34d399]/10">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#34d399] to-transparent"></div>
          
          <div className="flex justify-between items-start mb-6 flex-wrap gap-4">
            <div>
              <h2 className="text-2xl font-bold mb-2 text-white">
                《热血合击》QQ游戏大厅
              </h2>
              <div className="flex gap-3 flex-wrap items-center">
                <span className="bg-[#34d399]/10 text-[#34d399] px-3 py-1 rounded-full text-xs font-semibold border border-[#34d399]/20">
                  渠道运营负责人
                </span>
                <span className="text-gray-500 text-sm font-mono">
                  2021.07 - 2024.02
                </span>
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              <span className="bg-white/5 text-gray-400 px-2.5 py-1 rounded-md text-xs border border-[#1f2937]">
                传奇类
              </span>
              <span className="bg-white/5 text-gray-400 px-2.5 py-1 rounded-md text-xs border border-[#1f2937]">
                手游联运
              </span>
              <span className="bg-white/5 text-gray-400 px-2.5 py-1 rounded-md text-xs border border-[#1f2937]">
                QQ游戏大厅
              </span>
            </div>
          </div>

          {/* 数据展示 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 my-8 p-6 bg-black/30 rounded-xl border border-[#1f2937]">
            <div className="text-center">
              <div className="text-3xl font-extrabold text-[#34d399] leading-none mb-1.5 font-mono">
                TOP3
              </div>
              <div className="text-sm text-gray-500">
                首月畅销榜排名
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-extrabold text-[#34d399] leading-none mb-1.5 font-mono">
                1亿+
              </div>
              <div className="text-sm text-gray-500">
                3年累计流水
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-extrabold text-[#34d399] leading-none mb-1.5 font-mono">
                300万+
              </div>
              <div className="text-sm text-gray-500">
                月均流水稳定值
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-extrabold text-[#34d399] leading-none mb-1.5 font-mono">
                30%
              </div>
              <div className="text-sm text-gray-500">
                渠道接入周期缩短
              </div>
            </div>
          </div>

          <p className="text-gray-400 leading-relaxed mb-6">
            负责《热血合击》在 QQ 游戏大厅渠道的完整联运运营，从 SDK 接入、版本规划到长线调优的全流程管理。
            建立大厅渠道传奇品类运营 SOP，被公司作为标杆案例复用至后续项目。
          </p>

          {/* 时间线 */}
          <div className="my-6">
            <div className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              项目关键节点
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex gap-4 items-start">
                <div className="w-2.5 h-2.5 bg-[#34d399] rounded-full mt-1.5 flex-shrink-0 shadow-lg shadow-[#34d399]/30"></div>
                <div>
                  <h4 className="text-base font-semibold text-white mb-1">
                    项目前期 · 渠道接入与上线
                  </h4>
                  <p className="text-sm text-gray-400">
                    配合研发完成渠道 SDK 接入，解答技术对接问题，优化渠道数据表现争取资源排期，规划游戏节奏与素材安排。
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-2.5 h-2.5 bg-[#34d399] rounded-full mt-1.5 flex-shrink-0 shadow-lg shadow-[#34d399]/30"></div>
                <div>
                  <h4 className="text-base font-semibold text-white mb-1">
                    项目中期 · 数据驱动运营
                  </h4>
                  <p className="text-sm text-gray-400">
                    建立日/周/月数据监控体系，进行数据分析总结，优化游戏内容，为素材资源提供方向指导，月均策划 1-2 次平台级活动。
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-2.5 h-2.5 bg-[#34d399] rounded-full mt-1.5 flex-shrink-0 shadow-lg shadow-[#34d399]/30"></div>
                <div>
                  <h4 className="text-base font-semibold text-white mb-1">
                    项目后期 · 长线调优与 SOP 沉淀
                  </h4>
                  <p className="text-sm text-gray-400">
                    多次提出版本调优建议，通过优化版本内容与活动设计，使项目 3 年内保持月均流水 300 万+ 的长线运营状态。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 技能标签 */}
          <div className="mt-6 pt-6 border-t border-[#1f2937]">
            <div className="text-xs text-gray-500 mb-3 uppercase tracking-wider">
              技术栈与能力
            </div>
            <div className="flex gap-2 flex-wrap">
              <span className="bg-transparent text-[#34d399] px-3.5 py-1.5 rounded-md text-sm border border-[#34d399]/30 hover:bg-[#34d399]/10 transition-colors">
                渠道 SDK 接入
              </span>
              <span className="bg-transparent text-[#34d399] px-3.5 py-1.5 rounded-md text-sm border border-[#34d399]/30 hover:bg-[#34d399]/10 transition-colors">
                Excel 数据分析
              </span>
              <span className="bg-transparent text-[#34d399] px-3.5 py-1.5 rounded-md text-sm border border-[#34d399]/30 hover:bg-[#34d399]/10 transition-colors">
                ROI 模型
              </span>
              <span className="bg-transparent text-[#34d399] px-3.5 py-1.5 rounded-md text-sm border border-[#34d399]/30 hover:bg-[#34d399]/10 transition-colors">
                LTV 预测
              </span>
              <span className="bg-transparent text-[#34d399] px-3.5 py-1.5 rounded-md text-sm border border-[#34d399]/30 hover:bg-[#34d399]/10 transition-colors">
                活动策划
              </span>
              <span className="bg-transparent text-[#34d399] px-3.5 py-1.5 rounded-md text-sm border border-[#34d399]/30 hover:bg-[#34d399]/10 transition-colors">
                版本管理
              </span>

            </div>
          </div>
        </div>

        {/* 次要项目网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 项目卡片 1 */}
          <div className="bg-[#111827] border border-[#1f2937] rounded-xl p-7 transition-all duration-300 relative overflow-hidden hover:border-[#34d399] hover:-translate-y-0.5 hover:bg-[#1f2937]">
            <div className="absolute top-0 left-0 w-0.75 h-full bg-gradient-to-b from-[#34d399] to-transparent opacity-0 transition-opacity duration-300 hover:opacity-100"></div>
            
            <div className="flex justify-between items-start mb-4 flex-wrap gap-4">
              <div>
                <h3 className="text-xl font-bold mb-2 text-white">
                  《原始传奇》多渠道联运
                </h3>
                <div className="flex gap-3 flex-wrap items-center">
                  <span className="bg-[#34d399]/10 text-[#34d399] px-3 py-1 rounded-full text-xs font-semibold border border-[#34d399]/20">
                    发行渠道运营
                  </span>
                  <span className="text-gray-500 text-sm font-mono">
                    2021 - 2024
                  </span>
                </div>
              </div>
            </div>

            <div className="flex gap-2 flex-wrap mb-4">
              <span className="bg-white/5 text-gray-400 px-2.5 py-1 rounded-md text-xs border border-[#1f2937]">
                硬核联盟
              </span>
              <span className="bg-white/5 text-gray-400 px-2.5 py-1 rounded-md text-xs border border-[#1f2937]">
                应用宝
              </span>
              <span className="bg-white/5 text-gray-400 px-2.5 py-1 rounded-md text-xs border border-[#1f2937]">
                安卓渠道
              </span>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              负责《原始传奇》在硬核联盟、应用宝等主流安卓渠道的联运对接与运营维护。
              独立完成项目前期接入到上线全流程，与研发、商务、设计等多部门协同，
              优化平台对接流程，监测素材资源投放效果并提供优化建议。
            </p>

            <div className="mt-4 pt-4 border-t border-[#1f2937]">
              <div className="flex gap-2 flex-wrap">
                <span className="bg-transparent text-[#34d399] px-3 py-1.5 rounded-md text-sm border border-[#34d399]/30 hover:bg-[#34d399]/10 transition-colors">
                  渠道联运
                </span>
                <span className="bg-transparent text-[#34d399] px-3 py-1.5 rounded-md text-sm border border-[#34d399]/30 hover:bg-[#34d399]/10 transition-colors">
                  素材优化
                </span>
                <span className="bg-transparent text-[#34d399] px-3 py-1.5 rounded-md text-sm border border-[#34d399]/30 hover:bg-[#34d399]/10 transition-colors">
                  商业化设计
                </span>
                <span className="bg-transparent text-[#34d399] px-3 py-1.5 rounded-md text-sm border border-[#34d399]/30 hover:bg-[#34d399]/10 transition-colors">
                  数据监控
                </span>
              </div>
            </div>
          </div>

          {/* 项目卡片 2 */}
          <div className="bg-[#111827] border border-[#1f2937] rounded-xl p-7 transition-all duration-300 relative overflow-hidden hover:border-[#34d399] hover:-translate-y-0.5 hover:bg-[#1f2937]">
            <div className="absolute top-0 left-0 w-0.75 h-full bg-gradient-to-b from-[#34d399] to-transparent opacity-0 transition-opacity duration-300 hover:opacity-100"></div>
            
            <div className="flex justify-between items-start mb-4 flex-wrap gap-4">
              <div>
                <h3 className="text-xl font-bold mb-2 text-white">
                  《山海经之名剑录》渠道发行
                </h3>
                <div className="flex gap-3 flex-wrap items-center">
                  <span className="bg-[#34d399]/10 text-[#34d399] px-3 py-1 rounded-full text-xs font-semibold border border-[#34d399]/20">
                    渠道运营
                  </span>
                  <span className="text-gray-500 text-sm font-mono">
                    2022 - 2023
                  </span>
                </div>
              </div>
            </div>

            <div className="flex gap-2 flex-wrap mb-4">
              <span className="bg-white/5 text-gray-400 px-2.5 py-1 rounded-md text-xs border border-[#1f2937]">
                页游转手游
              </span>
              <span className="bg-white/5 text-gray-400 px-2.5 py-1 rounded-md text-xs border border-[#1f2937]">
                渠道拓展
              </span>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              参与《山海经之名剑录》的渠道发行联运工作，负责渠道方沟通与商业化整体规划。
              协助商务争取渠道活动曝光资源，审查渠道资源发放，确保游戏环境健康运营，
              组织社区日常活动提升玩家活跃度与粘性。
            </p>

            <div className="mt-4 pt-4 border-t border-[#1f2937]">
              <div className="flex gap-2 flex-wrap">
                <span className="bg-transparent text-[#34d399] px-3 py-1.5 rounded-md text-sm border border-[#34d399]/30 hover:bg-[#34d399]/10 transition-colors">
                  玩家运营
                </span>
                <span className="bg-transparent text-[#34d399] px-3 py-1.5 rounded-md text-sm border border-[#34d399]/30 hover:bg-[#34d399]/10 transition-colors">
                  社区管理
                </span>
                <span className="bg-transparent text-[#34d399] px-3 py-1.5 rounded-md text-sm border border-[#34d399]/30 hover:bg-[#34d399]/10 transition-colors">
                  资源协调
                </span>
                <span className="bg-transparent text-[#34d399] px-3 py-1.5 rounded-md text-sm border border-[#34d399]/30 hover:bg-[#34d399]/10 transition-colors">
                  活动执行
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsPage;
