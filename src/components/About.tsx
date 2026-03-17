import { Target, Eye, Shield, Award } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const values = [
  { icon: <Target size={18} />, title: '使命', desc: '以科技創新驅動產業升級，助力企業實現智慧化轉型，打造具備全球競爭力的數位製造生態系。' },
  { icon: <Eye size={18} />, title: '願景', desc: '成為亞太地區智慧製造與高齡科技領域最具影響力的解決方案提供者，引領產業邁向智慧未來。' },
  { icon: <Shield size={18} />, title: '核心價值', desc: '堅持技術領先、品質至上、客戶夥伴與永續經營四大核心價值，以誠信建立長期合作關係。' },
  { icon: <Award size={18} />, title: '競爭優勢', desc: '深耕產業超過十五年，擁有完整的自主研發能力、豐富的產業 Know-how 與遍佈全球的服務網路。' },
];

const nums = [
  { v: '15+', l: '年深耕經驗' },
  { v: 'NT$50B', l: '累計服務產值' },
  { v: '200+', l: '企業客戶' },
  { v: '98%', l: '客戶續約率' },
];

export default function About() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: r2, isVisible: v2 } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="about" className="py-24 sm:py-32 bg-navy-900 text-white" style={{ backgroundColor: '#0a0f1e', color: '#fff' }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div ref={ref} className={`max-w-2xl mb-16 reveal ${isVisible ? 'visible' : ''}`}>
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px w-8 bg-gold-500" />
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-gold-400">About Us</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight">深耕科技，引領產業未來</h2>
          <p className="mt-4 text-[15px] text-white/35 leading-relaxed">NexGénesis 匯聚頂尖科技人才，以自主研發的核心技術平台，為製造業、醫療健康及高齡照護領域提供端到端的智慧化解決方案。</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.06] border border-white/[0.06] mb-16">
          {nums.map(n => (
            <div key={n.l} className="bg-navy-900 p-7 text-center">
              <div className="text-2xl sm:text-3xl font-display">{n.v}</div>
              <div className="text-[11px] text-white/25 mt-1 tracking-wide">{n.l}</div>
            </div>
          ))}
        </div>

        <div ref={r2} className={`grid sm:grid-cols-2 gap-px bg-white/[0.06] border border-white/[0.06] reveal ${v2 ? 'visible' : ''}`}>
          {values.map((val, i) => (
            <div key={val.title} className={`bg-navy-900 p-8 group stagger-${i+1} reveal ${v2 ? 'visible' : ''}`}>
              <div className="w-9 h-9 border border-white/10 flex items-center justify-center text-gold-400 mb-5 group-hover:bg-gold-500 group-hover:border-gold-500 group-hover:text-navy-900 transition-all">{val.icon}</div>
              <h3 className="text-base font-bold mb-2">{val.title}</h3>
              <p className="text-sm text-white/30 leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
