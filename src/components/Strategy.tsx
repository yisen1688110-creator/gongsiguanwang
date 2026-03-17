import { TrendingUp, Globe, Handshake, Lightbulb } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const items = [
  { n: '01', icon: <Lightbulb size={18} />, title: '技術創新驅動', desc: '持續投入營收 18% 以上於研發，聚焦 AI 演算法、邊緣計算與數位孿生三大技術主軸。' },
  { n: '02', icon: <Globe size={18} />, title: '全球化佈局', desc: '以台灣為研發中心，拓展日本、東南亞與北美市場，建立在地化服務團隊。' },
  { n: '03', icon: <Handshake size={18} />, title: '生態系共建', desc: '串聯上下游產業鏈，與設備商、系統整合商及學研機構合作，打造開放式產業創新生態系。' },
  { n: '04', icon: <TrendingUp size={18} />, title: '永續價值成長', desc: '以 ESG 為經營指引，透過智慧化方案協助客戶節能減碳，追求營收年複合成長率 25%+。' },
];

const milestones = [
  { year: '2009', event: '公司創立' },
  { year: '2013', event: 'AI 產品上市' },
  { year: '2016', event: '跨入醫療' },
  { year: '2019', event: '東京據點' },
  { year: '2022', event: '高齡科技' },
  { year: '2025', event: '營收 50 億' },
];

export default function Strategy() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: tRef, isVisible: tVis } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="strategy" className="py-24 sm:py-32 bg-navy-900 text-white" style={{ backgroundColor: '#0a0f1e', color: '#fff' }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div ref={ref} className={`text-center max-w-2xl mx-auto mb-16 reveal ${isVisible ? 'visible' : ''}`}>
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-8 bg-gold-500" />
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-gold-400">Strategy</span>
            <div className="h-px w-8 bg-gold-500" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight">穩健成長，放眼全球</h2>
          <p className="mt-4 text-[15px] text-white/35 leading-relaxed">以清晰的四大策略主軸驅動公司從台灣走向國際。</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-px bg-white/[0.06] border border-white/[0.06] mb-20">
          {items.map((s, i) => (
            <div key={s.n} className={`bg-navy-900 p-8 group stagger-${i+1} reveal ${isVisible ? 'visible' : ''}`}>
              <div className="flex items-start gap-5">
                <span className="font-display text-3xl text-white/[0.06] leading-none select-none">{s.n}</span>
                <div>
                  <div className="w-9 h-9 border border-white/10 flex items-center justify-center text-gold-400 mb-4 group-hover:bg-gold-500 group-hover:border-gold-500 group-hover:text-navy-900 transition-all">{s.icon}</div>
                  <h3 className="text-base font-bold mb-2">{s.title}</h3>
                  <p className="text-sm text-white/30 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div ref={tRef} className={`reveal ${tVis ? 'visible' : ''}`}>
          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="h-px w-8 bg-gold-500" />
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-gold-400">Milestones</span>
            <div className="h-px w-8 bg-gold-500" />
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute top-[14px] inset-x-0 h-px bg-white/[0.06]" />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-3">
              {milestones.map(m => (
                <div key={m.year} className="text-center">
                  <div className="hidden lg:block w-2 h-2 bg-gold-500 mx-auto mb-5" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }} />
                  <div className="font-display text-xl">{m.year}</div>
                  <div className="text-[11px] text-white/25 mt-1">{m.event}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
