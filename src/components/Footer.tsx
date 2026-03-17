import { Linkedin, Mail } from 'lucide-react';

const links: Record<string, string[]> = {
  '關於公司': ['公司簡介', '發展歷程', '經營團隊', '投資人關係'],
  '解決方案': ['智慧製造', 'AI 決策平台', '高齡科技', 'AIoT 整合'],
  '產業應用': ['半導體製造', '電子組裝', '醫療器材', '智慧建築'],
  '資源中心': ['技術白皮書', '成功案例', '最新消息', '人才招募'],
};

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white" style={{ backgroundColor: '#0a0f1e', color: '#fff' }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-7 h-7 border border-gold-500 flex items-center justify-center">
                <span className="text-[10px] font-bold tracking-wider text-gold-400">NX</span>
              </div>
              <span className="text-sm font-semibold tracking-[0.15em] uppercase">NexGénesis</span>
            </div>
            <p className="text-[13px] text-white/25 leading-relaxed max-w-xs mb-6">以人工智慧與智慧製造技術，驅動產業數位轉型，守護高齡社會健康福祉。</p>
            <div className="flex gap-2">
              <a href="#" className="w-7 h-7 border border-white/10 flex items-center justify-center text-white/25 hover:text-gold-400 hover:border-gold-500/30 transition-all"><Linkedin size={13} /></a>
              <a href="#" className="w-7 h-7 border border-white/10 flex items-center justify-center text-white/25 hover:text-gold-400 hover:border-gold-500/30 transition-all"><Mail size={13} /></a>
            </div>
          </div>
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-[10px] font-semibold text-white/30 uppercase tracking-[0.2em] mb-4">{title}</h4>
              <ul className="space-y-2">{items.map(l => <li key={l}><a href="#" className="text-[13px] text-white/20 hover:text-white/50 transition-colors">{l}</a></li>)}</ul>
            </div>
          ))}
        </div>
      </div>
      <div className="gold-line" />
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/15">
        <span>&copy; {new Date().getFullYear()} NexGénesis Technology Co., Ltd.</span>
        <div className="flex gap-5">
          <a href="#" className="hover:text-white/30 transition-colors">隱私權政策</a>
          <a href="#" className="hover:text-white/30 transition-colors">使用條款</a>
        </div>
      </div>
    </footer>
  );
}
