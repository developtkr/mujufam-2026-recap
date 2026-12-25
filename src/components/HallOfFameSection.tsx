import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MessageCircleHeart, ThumbsUp } from 'lucide-react';
import { HALL_OF_FAME_SCENES, MEMBER_PROFILES } from '../data/editorialData';

const HOF_CATEGORIES = [
  { id: 'all', label: '🏆 전체 명장면 10선' },
  { id: 'roast', label: '💀 팩폭·디스' },
  { id: 'finance', label: '📈 주식·AI·토스' },
  { id: 'wedding', label: '💒 결혼·유부' },
  { id: 'muju', label: '🏕️ 무주·대관' },
];

export function HallOfFameSection() {
  const [filter, setFilter] = useState('all');
  const [applause, setApplause] = useState<Record<string, number>>({});
  const [popping, setPopping] = useState<Record<string, number>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem('mujufam_2026_applause');
      if (saved) setApplause(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleClap = (id: string) => {
    setApplause((prev) => {
      const next = { ...prev, [id]: (prev[id] || 0) + 1 };
      try {
        localStorage.setItem('mujufam_2026_applause', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    setPopping((prev) => ({ ...prev, [id]: Date.now() }));
  };

  const scenes = HALL_OF_FAME_SCENES.filter((s) => filter === 'all' || s.category === filter);

  return (
    <section id="hof" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-rose-400/35 bg-rose-500/15 px-3.5 py-1 text-xs font-extrabold text-rose-300">
            <MessageCircleHeart className="h-3.5 w-3.5" />
            CHAPTER 06 · HALL OF FAME
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-white">
            2026 <span className="text-[#FF4D6D]">레전드 티키타카</span> 명예의 전당
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-400">
            단 한 글자도 지어내지 않은 100% 실제 2026년 대화 명장면 10선. 가장 빵 터진 장면에 <strong className="text-[#FEE500]">ㅋㅋㅋ 박수</strong>를 연타해보세요!
          </p>
        </motion.div>

        {/* Filters */}
        <div className="mt-7 flex flex-wrap gap-2">
          {HOF_CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setFilter(c.id)}
              className={`rounded-xl px-4 py-2 text-xs font-extrabold transition cursor-pointer ${
                filter === c.id
                  ? 'bg-[#FF4D6D] text-white shadow-[0_0_20px_rgba(255,77,109,0.4)]'
                  : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/12 hover:text-white'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Masonry-feel 2-Column Theater Cards */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {scenes.map((scene, idx) => {
            const totalClaps = scene.baseApplause + (applause[scene.id] || 0);
            return (
              <motion.div
                key={scene.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ delay: Math.min(idx * 0.04, 0.2) }}
                className="flex flex-col justify-between rounded-3xl border border-white/12 bg-[#0b0f1d]/90 p-5 sm:p-6 backdrop-blur-xl hover:border-white/25 transition"
              >
                <div>
                  {/* Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/8">
                    <span className="rounded-lg bg-white/8 px-2.5 py-1 text-[11px] font-bold text-slate-200">
                      {scene.categoryLabel}
                    </span>
                    <span className="font-mono-num text-[11px] text-slate-400">{scene.date}</span>
                  </div>

                  <h3 className="mt-3 text-lg sm:text-xl font-black text-white">{scene.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {scene.commentary}
                  </p>

                  {/* KakaoTalk Mini Screen */}
                  <div className="mt-4 space-y-2.5 rounded-2xl border border-white/10 bg-[#060913] p-4">
                    {scene.bubbles.map((b, bi) => {
                      const p = MEMBER_PROFILES[b.senderId];
                      return (
                        <div
                          key={bi}
                          className={`flex flex-col ${b.isMe ? 'items-end' : 'items-start'}`}
                        >
                          <div className="flex items-center gap-1.5 text-[11px] font-bold mb-1">
                            <span style={{ color: p?.color || '#fff' }}>
                              {p?.emoji} {b.senderName}
                            </span>
                            <span className="font-mono-num text-[10px] text-slate-500">{b.time}</span>
                          </div>
                          <div
                            className={`max-w-[92%] px-3.5 py-2 text-xs sm:text-sm leading-relaxed ${
                              b.isMe ? 'kakao-bubble-yellow font-bold' : 'kakao-bubble-dark font-medium'
                            }`}
                          >
                            {b.text}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Clap Footer */}
                <div className="mt-4 flex items-center justify-between pt-3 border-t border-white/8">
                  <span className="text-[11px] text-slate-500 font-mono-num">
                    VERBATIM ARCHIVE #{String(idx + 1).padStart(2, '0')}
                  </span>

                  <button
                    onClick={() => handleClap(scene.id)}
                    className="relative inline-flex items-center gap-1.5 rounded-xl border border-[#FEE500]/35 bg-[#FEE500]/10 px-3.5 py-1.5 text-xs font-black text-[#FEE500] transition hover:bg-[#FEE500] hover:text-black active:scale-95 cursor-pointer"
                  >
                    <ThumbsUp className="h-3.5 w-3.5" />
                    <span>ㅋㅋㅋ 인정</span>
                    <span className="font-mono-num ml-1 rounded-md bg-black/25 px-1.5 py-0.5 text-[11px]">
                      {totalClaps}
                    </span>
                    {popping[scene.id] && (
                      <motion.span
                        key={popping[scene.id]}
                        initial={{ opacity: 1, y: 0, scale: 0.9 }}
                        animate={{ opacity: 0, y: -26, scale: 1.25 }}
                        transition={{ duration: 0.55 }}
                        className="pointer-events-none absolute -top-2 right-2 text-xs font-black text-[#FEE500]"
                      >
                        +1 ㅋ!
                      </motion.span>
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
