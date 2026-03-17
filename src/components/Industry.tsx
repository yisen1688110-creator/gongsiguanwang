import { Factory, Stethoscope, Building2, Zap } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const list = [
  { icon: <Factory size={22} />, title: '半導體製造', desc: '提供晶圓廠良率提升、製程參數優化與缺陷檢測 AI 方案，服務全球前十大晶圓代工廠。', stat: '良率提升 3.2%', sub: '服務超過 40 座晶圓廠' },
  { icon: <Zap size={22} />, title: '電子組裝', desc: 'SMT 產線智慧化升級方案，涵蓋 AOI 智慧檢測、錫膏印刷優化與回焊爐溫控。', stat: '檢測效率 +60%', sub: '日處理 500 萬張影像' },
  { icon: <Stethoscope size={22} />, title: '醫療器材', desc: '符合 FDA/TFDA 法規的醫療器材智慧製造方案，全流程數位化品質追溯。', stat: '合規效率 +45%', sub: '通過 FDA 510(k) 認證' },
  { icon: <Building2 size={22} />, title: '智慧建築', desc: '結合 AIoT 的建築能源管理與智慧空間方案，打造綠色智慧建築。', stat: '能耗降低 35%', sub: '管理超過 200 棟建築' },
];

export default function Industry() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: gRef, isVisible: gVis } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="industry" className="py-24 sm:py-32 bg-navy-900 text-white" style={{ backgroundColor: '#0a0f1e', color: '#fff' }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div ref={ref} className={`max-w-2xl mb-16 reveal ${isVisible ? 'visible' : ''}`}>
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px w-8 bg-gold-500" />
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-gold-400">Industries</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight">跨產業深度落地</h2>
          <p className="mt-4 text-[15px] text-white/35 leading-relaxed">深耕多個高附加價值產業，以領域專業知識結合技術實力，為客戶創造可量化的商業價值。</p>
        </div>

        <div ref={gRef} className={`grid sm:grid-cols-2 gap-px bg-white/[0.06] border border-white/[0.06] reveal ${gVis ? 'visible' : ''}`}>
          {list.map((item, i) => (
            <div key={item.title} className={`bg-navy-900 p-8 group stagger-${i+1} reveal ${gVis ? 'visible' : ''}`}>
              <div className="w-11 h-11 border border-white/10 flex items-center justify-center text-gold-400 mb-6 group-hover:bg-gold-500 group-hover:border-gold-500 group-hover:text-navy-900 transition-all">{item.icon}</div>
              <h3 className="text-lg font-bold mb-2">{item.title}</h3>
              <p className="text-sm text-white/30 leading-relaxed mb-6">{item.desc}</p>
              <div className="pt-5 border-t border-white/[0.06]">
                <div className="font-display text-xl">{item.stat}</div>
                <div className="text-[11px] text-white/20 mt-0.5">{item.sub}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-[10px] text-white/20 uppercase tracking-[0.3em] font-medium mb-6">受到各領域領先企業信賴</p>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-3">
            {['TSMC', 'Foxconn', 'Delta', 'Quanta', 'MediaTek', 'ASUS'].map(n => (
              <span key={n} className="text-lg font-semibold text-white/15 tracking-[0.1em]">{n}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
