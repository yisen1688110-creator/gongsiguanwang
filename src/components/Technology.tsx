import { Brain, Cog, BarChart3, Wifi, Lock, Layers } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const techs = [
  { icon: <Brain size={20} />, title: 'AI 決策引擎', desc: '自主研發深度學習框架，即時數據分析與智慧決策，精準度達 99.2%。', tags: ['深度學習', '即時推論', '邊緣計算'] },
  { icon: <Cog size={20} />, title: '智慧製造平台', desc: '整合 MES、APS 與 ERP 系統，全自動化產線管理，產能效率提升 40%。', tags: ['MES 整合', '數位孿生', '自動排程'] },
  { icon: <BarChart3 size={20} />, title: '大數據分析', desc: '處理 PB 級產業數據，預測性維護、品質預警與供應鏈優化。', tags: ['預測分析', '品質控管', '視覺化'] },
  { icon: <Wifi size={20} />, title: 'AIoT 整合方案', desc: '自研邊緣計算閘道器，支援 100+ 種工業協定，設備即時互聯。', tags: ['邊緣閘道', '工業協定', '遠端監控'] },
  { icon: <Lock size={20} />, title: '資安防護系統', desc: '通過 ISO 27001 認證，端到端加密、零信任架構與合規性管理。', tags: ['零信任', '加密', 'ISO 27001'] },
  { icon: <Layers size={20} />, title: '雲端微服務', desc: '基於 Kubernetes 雲原生平台，多雲部署與 99.99% 高可用性。', tags: ['雲原生', '微服務', '高可用'] },
];

export default function Technology() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: gRef, isVisible: gVis } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="technology" className="py-24 sm:py-32 bg-navy-900 text-white" style={{ backgroundColor: '#0a0f1e', color: '#fff' }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div ref={ref} className={`text-center max-w-2xl mx-auto mb-16 reveal ${isVisible ? 'visible' : ''}`}>
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-8 bg-gold-500" />
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-gold-400">Core Technology</span>
            <div className="h-px w-8 bg-gold-500" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight">自主研發，技術領先</h2>
          <p className="mt-4 text-[15px] text-white/35 leading-relaxed">擁有完整自主知識產權，從底層演算法到上層應用，打造端到端智慧化技術棧。</p>
        </div>

        <div ref={gRef} className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06] border border-white/[0.06] reveal ${gVis ? 'visible' : ''}`}>
          {techs.map((t, i) => (
            <div key={t.title} className={`bg-navy-900 p-7 group stagger-${i+1} reveal ${gVis ? 'visible' : ''}`}>
              <div className="w-10 h-10 border border-white/10 flex items-center justify-center text-gold-400 mb-5 group-hover:bg-gold-500 group-hover:border-gold-500 group-hover:text-navy-900 transition-all">{t.icon}</div>
              <h3 className="text-[15px] font-bold mb-2">{t.title}</h3>
              <p className="text-sm text-white/30 leading-relaxed mb-4">{t.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {t.tags.map(tag => <span key={tag} className="text-[10px] font-medium text-white/20 border border-white/[0.06] px-2 py-0.5 tracking-wide">{tag}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
