import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { label: '關於我們', href: '#about' },
  { label: '核心技術', href: '#technology' },
  { label: '產業應用', href: '#industry' },
  { label: '發展策略', href: '#strategy' },
  { label: '高齡科技', href: '#longevity' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 border-b ${scrolled ? 'bg-navy-900/95 backdrop-blur-md border-white/[0.06]' : 'bg-navy-900 border-white/5'}`} style={{ backgroundColor: scrolled ? 'rgba(10,15,30,0.95)' : '#0a0f1e' }}>
      <div className="max-w-7xl mx-auto flex items-center justify-between h-[60px] px-5 lg:px-8">
        <a href="#" className="flex items-center gap-2.5">
          <div className="w-7 h-7 border border-gold-500 flex items-center justify-center">
            <span className="text-[10px] font-bold tracking-wider text-gold-400">NX</span>
          </div>
          <span className="text-sm font-semibold tracking-[0.15em] uppercase text-white">NexGénesis</span>
        </a>

        <nav className="hidden lg:flex items-center gap-0">
          {links.map(l => (
            <a key={l.href} href={l.href} className="px-3.5 py-1.5 text-[12px] font-medium tracking-wide text-white/50 hover:text-white transition-colors">{l.label}</a>
          ))}
        </nav>

        <button onClick={() => setOpen(!open)} className="lg:hidden p-2 text-white">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" style={{ backgroundColor: '#0a0f1e' }}>
          <div className="flex items-center justify-between h-[60px] px-5 border-b border-white/5">
            <a href="#" className="flex items-center gap-2.5">
              <div className="w-7 h-7 border border-gold-500 flex items-center justify-center"><span className="text-[10px] font-bold tracking-wider text-gold-400">NX</span></div>
              <span className="text-sm font-semibold tracking-[0.15em] uppercase text-white">NexGénesis</span>
            </a>
            <button onClick={() => setOpen(false)} className="p-2 text-white/60"><X size={20} /></button>
          </div>
          <nav className="flex flex-col p-6 gap-0">
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3.5 text-[15px] text-white/50 hover:text-white border-b border-white/5 tracking-wide">{l.label}</a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
