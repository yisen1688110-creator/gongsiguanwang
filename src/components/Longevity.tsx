import { HeartPulse, Activity, UserCheck, Smartphone, Home, Bell } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const solutions = [
  { icon: <HeartPulse size={18} />, title: '智慧健康監測', desc: '非侵入式穿戴裝置，24 小時連續監測心率、血壓、血氧，AI 即時分析健康趨勢。' },
  { icon: <Activity size={18} />, title: '預防醫學平台', desc: '整合個人健康數據與醫療資訊，提供個人化健康管理計畫與異常預警通知。' },
  { icon: <UserCheck size={18} />, title: '遠距照護系統', desc: '連結醫療院所、照護機構與家庭，建立三方協作的遠距照護服務網路。' },
  { icon: <Smartphone size={18} />, title: '樂齡生活 App', desc: '專為銀髮族設計的數位生活平台，涵蓋健康管理、社交互動與生活服務。' },
  { icon: <Home size={18} />, title: '智慧居家環境', desc: 'AIoT 智慧居家方案，跌倒偵測、環境安全監控與語音助理整合。' },
  { icon: <Bell size={18} />, title: '緊急應變系統', desc: 'SOS 一鍵求助與自動偵測異常行為，第一時間通知家屬與救護單位。' },
];

export default function Longevity() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: bRef, isVisible: bVis } = useScrollReveal<HTMLDivElement>();
  const { ref: gRef, isVisible: gVis } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="longevity" className="py-24 sm:py-32 bg-navy-900 text-white" style={{ backgroundColor: '#0a0f1e', color: '#fff' }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div ref={ref} className={`text-center max-w-2xl mx-auto mb-16 reveal ${isVisible ? 'visible' : ''}`}>
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-8 bg-gold-500" />
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-gold-400">Longevity Tech</span>
            <div className="h-px w-8 bg-gold-500" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight">科技暖心，守護健康</h2>
          <p className="mt-4 text-[15px] text-white/35 leading-relaxed">面對高齡化社會的挑戰，以科技力量打造全方位銀髮健康照護方案。</p>
        </div>

        <div ref={bRef} className={`mb-16 border border-white/[0.06] p-8 sm:p-12 reveal-scale ${bVis ? 'visible' : ''}`}>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl leading-tight">
                台灣每 5 人就有 1 位<span className="text-gold-400">是 65 歲以上長者</span>
              </h3>
              <p className="mt-3 text-white/30 text-sm leading-relaxed">2025 年台灣正式進入超高齡社會，我們以 AI 與 IoT 技術打造可規模化的智慧照護方案。</p>
            </div>
            <div className="grid grid-cols-3 gap-px bg-white/[0.06]">
              {[{ v: '480萬', l: '65+ 人口' }, { v: '20%', l: '老年比例' }, { v: '3x', l: '照護需求增速' }].map(s => (
                <div key={s.l} className="bg-navy-900 p-4 text-center">
                  <div className="font-display text-xl sm:text-2xl">{s.v}</div>
                  <div className="text-[10px] text-white/25 mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div ref={gRef} className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06] border border-white/[0.06] reveal ${gVis ? 'visible' : ''}`}>
          {solutions.map((s, i) => (
            <div key={s.title} className={`bg-navy-900 p-7 group stagger-${i+1} reveal ${gVis ? 'visible' : ''}`}>
              <div className="w-9 h-9 border border-white/10 flex items-center justify-center text-gold-400 mb-4 group-hover:bg-gold-500 group-hover:border-gold-500 group-hover:text-navy-900 transition-all">{s.icon}</div>
              <h3 className="text-[15px] font-bold mb-2">{s.title}</h3>
              <p className="text-sm text-white/30 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
