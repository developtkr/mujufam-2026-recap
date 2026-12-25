import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Play, Sparkles, Menu, X } from 'lucide-react';

interface FloatingNavProps {
  onOpenStory: () => void;
  onTriggerGry: () => void;
}

const NAV_ITEMS = [
  { id: 'timeline', label: '타임라인' },
  { id: 'history', label: '7년·히트맵' },
  { id: 'speech', label: 'ㄱㄹㅇ·욕설' },
  { id: 'chemistry', label: '케미망' },
  { id: 'members', label: '11인 도감' },
  { id: 'hof', label: '명대사' },
  { id: 'awards', label: '어워즈·퀴즈' },
];

export function FloatingNav({ onOpenStory, onTriggerGry }: FloatingNavProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      {/* Scroll Progress Line */}
      <motion.div
        style={{ scaleX }}
        className="h-[3px] origin-left bg-gradient-to-r from-[#FEE500] via-[#FF4D6D] to-[#00E5FF]"
      />

      <div className="mx-auto max-w-7xl px-3 sm:px-6 pt-3">
        <div
          className={`flex items-center justify-between rounded-2xl border px-3.5 py-2.5 transition-all duration-300 ${
            scrolled
              ? 'border-white/12 bg-[#090b14]/85 shadow-[0_8px_32px_rgba(0,0,0,0.6)] backdrop-blur-xl'
              : 'border-white/8 bg-[#090b14]/55 backdrop-blur-md'
          }`}
        >
          {/* Logo */}
          <a href="#top" className="flex items-center gap-2.5 group">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FEE500] text-sm font-black text-black shadow-[0_0_20px_rgba(254,229,0,0.4)] transition-transform group-hover:rotate-6">
              무주
            </span>
            <div className="leading-tight">
              <div className="text-xs font-extrabold tracking-wider text-white sm:text-sm">
                MUJU FAM <span className="text-[#FEE500]">2026</span>
              </div>
              <div className="hidden text-[10px] text-slate-400 sm:block font-mono-num">
                3,073 MSGS · 543 ㄱㄹㅇ
              </div>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-[#FEE500]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={onTriggerGry}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/5 px-3 py-1.5 text-xs font-bold text-slate-200 transition hover:border-[#00E5FF]/50 hover:bg-[#00E5FF]/10 hover:text-[#00E5FF] cursor-pointer active:scale-95"
              title="화면에 ㄱㄹㅇ 폭우 발사!"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#00E5FF]" />
              <span>ㄱㄹㅇ 발사</span>
            </button>

            <button
              onClick={onOpenStory}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FEE500] px-3 py-1.5 text-xs font-black text-black shadow-[0_0_20px_rgba(254,229,0,0.3)] transition hover:brightness-110 cursor-pointer active:scale-95"
            >
              <Play className="h-3.5 w-3.5 fill-black" />
              <span>스토리 모드</span>
            </button>

            <button
              onClick={() => setMobileMenu((v) => !v)}
              className="lg:hidden rounded-xl border border-white/10 bg-white/5 p-1.5 text-slate-200"
              aria-label="메뉴 열기"
            >
              {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 rounded-2xl border border-white/12 bg-[#0b0e1a]/95 p-3 backdrop-blur-xl lg:hidden"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenu(false)}
                  className="rounded-xl bg-white/5 px-3 py-2 text-center text-xs font-bold text-slate-200 hover:bg-[#FEE500] hover:text-black"
                >
                  {item.label}
                </a>
              ))}
              <button
                onClick={() => {
                  onTriggerGry();
                  setMobileMenu(false);
                }}
                className="rounded-xl bg-[#00E5FF]/15 border border-[#00E5FF]/30 px-3 py-2 text-center text-xs font-bold text-[#00E5FF]"
              >
                🌧️ ㄱㄹㅇ 폭우
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </header>
  );
}
