import { ArrowRight, TrendingUp, BarChart3, PieChart } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-navy-900 text-white" style={{ backgroundColor: '#0a0f1e', color: '#fff' }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-[60px]">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center min-h-[calc(100vh-60px)] py-20 lg:py-0">
          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-10">
              <div className="h-px flex-1 max-w-[40px] bg-gold-500" />
              <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-gold-500">智慧製造 · AI · 高齡科技</span>
            </div>

            <h1 className="font-display text-[2.5rem] sm:text-5xl lg:text-[3.5rem] leading-[1.15] tracking-tight">
              以智慧科技
              <br />
              重新定義
              <br />
              <span className="text-gold-400">產業未來</span>
            </h1>

            <p className="mt-7 text-[15px] text-white/40 leading-relaxed max-w-md">
              整合人工智慧、智慧製造與高齡健康科技，為企業打造具備全球競爭力的數位轉型解決方案。
            </p>

            <div className="mt-10 flex gap-3">
              <a href="#contact" className="group inline-flex items-center gap-2 px-6 py-3 bg-gold-500 text-navy-900 text-sm font-semibold tracking-wide hover:bg-gold-400 transition-colors">
                聯繫我們 <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a href="#about" className="inline-flex items-center px-6 py-3 border border-white/15 text-white/60 text-sm font-medium tracking-wide hover:border-white/30 hover:text-white transition-all">
                了解更多
              </a>
            </div>

            <div className="mt-16 grid grid-cols-3 gap-8 pt-8 border-t border-white/[0.06]">
              {[
                { v: '15+', l: '年產業經驗' },
                { v: '200+', l: '企業客戶' },
                { v: '50+', l: '專利技術' },
              ].map(s => (
                <div key={s.l}>
                  <div className="text-2xl sm:text-3xl font-display text-white">{s.v}</div>
                  <div className="text-[11px] text-white/25 mt-1 tracking-wide">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - financial data card */}
          <div className="hidden lg:block">
            <div className="border border-white/[0.08] bg-white/[0.02] p-7">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/[0.06]">
                <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-white/30">Platform Overview</span>
                <span className="text-[11px] text-emerald-400 font-medium">● LIVE</span>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-5">
                <DataCell icon={<TrendingUp size={14} />} label="產線效率" value="96.8%" change="+12.3%" />
                <DataCell icon={<BarChart3 size={14} />} label="AI 準確度" value="99.2%" change="+5.7%" />
                <DataCell icon={<PieChart size={14} />} label="設備 OEE" value="91.5%" change="+6.4%" />
              </div>

              <div className="border border-white/[0.06] p-4 mb-5">
                <div className="text-[10px] text-white/25 uppercase tracking-wider mb-3">即時產線監控</div>
                <div className="flex items-end gap-[2px] h-20">
                  {[30,50,35,65,45,75,55,80,50,85,60,82,68,90,72,78,85,60,92,75,88,65,95,80].map((h,i) => (
                    <div key={i} className="flex-1 bg-gold-500/30 hover:bg-gold-500/50 transition-colors" style={{ height: `${h}%` }} />
                  ))}
                </div>
                <div className="flex justify-between mt-2 text-[9px] text-white/15">
                  <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="border border-white/[0.06] p-3">
                  <div className="text-[10px] text-white/25 mb-1">連線裝置</div>
                  <div className="text-lg font-display text-white">3,247</div>
                  <div className="text-[10px] text-emerald-400">+128 本月</div>
                </div>
                <div className="border border-white/[0.06] p-3">
                  <div className="text-[10px] text-white/25 mb-1">系統可用性</div>
                  <div className="text-lg font-display text-white">99.97%</div>
                  <div className="text-[10px] text-emerald-400">SLA 達標</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DataCell({ icon, label, value, change }: { icon: React.ReactNode; label: string; value: string; change: string }) {
  return (
    <div className="border border-white/[0.06] p-3">
      <div className="flex items-center gap-1 text-white/20 mb-1.5">{icon}<span className="text-[10px]">{label}</span></div>
      <div className="text-xl font-display text-white">{value}</div>
      <div className="text-[10px] text-emerald-400 mt-0.5">{change}</div>
    </div>
  );
}
