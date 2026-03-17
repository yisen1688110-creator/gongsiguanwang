import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const info = [
  { icon: <MapPin size={14} />, label: '公司地址', value: '台北市信義區松仁路 100 號 28 樓' },
  { icon: <Phone size={14} />, label: '聯繫電話', value: '+886 2 8780-0000' },
  { icon: <Mail size={14} />, label: '電子郵件', value: 'contact@nexgenesis.com.tw' },
  { icon: <Clock size={14} />, label: '服務時間', value: '週一至週五 09:00 – 18:00' },
];

export default function Contact() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="contact" className="py-24 sm:py-32 bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div ref={ref} className={`text-center max-w-2xl mx-auto mb-16 reveal ${isVisible ? 'visible' : ''}`}>
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-8 bg-gold-500" />
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-gold-400">Contact</span>
            <div className="h-px w-8 bg-gold-500" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight">讓我們開始對話</h2>
          <p className="mt-4 text-[15px] text-white/35 leading-relaxed">無論您是尋求智慧製造方案、AI 技術諮詢或高齡科技合作，我們的專業團隊隨時為您服務。</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 border border-white/[0.06] p-8">
            <form className="space-y-5" onSubmit={e => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-4">
                <Inp label="姓名" ph="您的姓名" />
                <Inp label="公司名稱" ph="您的公司" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Inp label="電子郵件" ph="email@company.com" type="email" />
                <Inp label="聯繫電話" ph="+886" type="tel" />
              </div>
              <div>
                <label className="block text-[12px] font-semibold tracking-wide uppercase mb-1.5 text-white/50">諮詢類型</label>
                <select className="w-full px-4 py-3 border border-white/[0.08] text-sm text-white/70 bg-transparent focus:outline-none focus:border-gold-500 transition-colors">
                  <option className="bg-navy-900">請選擇諮詢類型</option>
                  <option className="bg-navy-900">智慧製造方案</option>
                  <option className="bg-navy-900">AI 技術諮詢</option>
                  <option className="bg-navy-900">高齡科技合作</option>
                  <option className="bg-navy-900">策略夥伴合作</option>
                  <option className="bg-navy-900">其他</option>
                </select>
              </div>
              <div>
                <label className="block text-[12px] font-semibold tracking-wide uppercase mb-1.5 text-white/50">需求說明</label>
                <textarea rows={4} placeholder="請簡述您的需求..." className="w-full px-4 py-3 border border-white/[0.08] text-sm text-white/70 bg-transparent placeholder:text-white/15 focus:outline-none focus:border-gold-500 transition-colors resize-none" />
              </div>
              <button type="submit" className="inline-flex items-center gap-2 px-6 py-3 bg-gold-500 text-navy-900 text-sm font-semibold tracking-wide hover:bg-gold-400 transition-colors">
                <Send size={14} /> 送出諮詢
              </button>
            </form>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <div className="border border-white/[0.06] p-7">
              <h3 className="text-sm font-bold mb-5">聯繫資訊</h3>
              <div className="space-y-4">
                {info.map(c => (
                  <div key={c.label} className="flex items-start gap-3">
                    <div className="w-7 h-7 border border-white/10 flex items-center justify-center text-gold-400 flex-shrink-0 mt-0.5">{c.icon}</div>
                    <div>
                      <div className="text-[10px] text-white/20 uppercase tracking-wider">{c.label}</div>
                      <div className="text-sm text-white/50">{c.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="border border-gold-500/20 bg-gold-500/[0.04] p-7">
              <h3 className="text-sm font-bold mb-1">需要即時協助？</h3>
              <p className="text-[13px] text-white/30 mb-4">技術顧問團隊可在 24 小時內回覆。</p>
              <a href="tel:+886287800000" className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-400 hover:text-gold-300"><Phone size={13} /> 立即撥打專線</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Inp({ label, ph, type = 'text' }: { label: string; ph: string; type?: string }) {
  return (
    <div>
      <label className="block text-[12px] font-semibold tracking-wide uppercase mb-1.5 text-white/50">{label}</label>
      <input type={type} placeholder={ph} className="w-full px-4 py-3 border border-white/[0.08] text-sm text-white/70 bg-transparent placeholder:text-white/15 focus:outline-none focus:border-gold-500 transition-colors" />
    </div>
  );
}
