import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MessageSquare, ChevronDown, Snowflake, Sparkles } from 'lucide-react';
import rawStats from '../data/rawStats.json';
import { TIMELINE_EVENTS, MEMBER_PROFILES } from '../data/editorialData';

const CATEGORY_FILTERS = [
  { id: 'all', label: '전체 12대 사건' },
  { id: 'wedding', label: '💒 결혼 대첩' },
  { id: 'trip', label: '🏕️ 무주 10주년' },
  { id: 'finance', label: '📉 주식·코인' },
  { id: 'ai', label: '🤖 AI·토스' },
  { id: 'gathering', label: '🍻 모임·대관' },
  { id: 'iceage', label: '❄️ 11월 빙하기' },
];

export function TimelineSection() {
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [openBubbles, setOpenBubbles] = useState<Record<string, boolean>>({
    'jan-nakkyung-wedding': true,
    'aug-18-ai-night': true,
    'aug-muju-homecoming': true,
  });

  const maxMonth = Math.max(...rawStats.monthly2026.map((m) => m.count));

  const filteredEvents = TIMELINE_EVENTS.filter((ev) => {
    if (selectedMonth !== null) {
      if (selectedMonth === 10 || selectedMonth === 11) {
        return ev.id === 'oct-nov-iceage';
      }
      if (selectedMonth === 4 || selectedMonth === 5) {
        return ev.id === 'mar-may-spring';
      }
      return ev.month === selectedMonth;
    }
    if (categoryFilter !== 'all') {
      return ev.category === categoryFilter;
    }
    return true;
  });

  const toggleBubble = (id: string) => {
    setOpenBubbles((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="timeline" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FEE500]/30 bg-[#FEE500]/10 px-3.5 py-1 text-xs font-extrabold text-[#FEE500]">
              <Calendar className="h-3.5 w-3.5" />
              CHAPTER 01 · 2026 CHRONICLE
            </div>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl text-white">
              2026 무주팸 <span className="text-[#FEE500]">대서사시 타임라인</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-400">
              월별 그래프 막대를 클릭하면 해당 달의 핵심 사건만 필터링됩니다. 각 사건 카드의 <strong className="text-white">“실제 톡 엿보기”</strong>로 당시 생생한 원본 대화를 열어보세요!
            </p>
          </div>
          {selectedMonth !== null && (
            <button
              onClick={() => setSelectedMonth(null)}
              className="self-start md:self-auto rounded-xl border border-[#FEE500]/40 bg-[#FEE500]/15 px-4 py-2 text-xs font-black text-[#FEE500] hover:bg-[#FEE500]/25 cursor-pointer"
            >
              {selectedMonth}월 필터 해제 (전체 보기) ✕
            </button>
          )}
        </motion.div>

        {/* Interactive 12-Month Waveform Scrubber */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 rounded-3xl border border-white/12 bg-[#0b0e1a]/80 p-5 sm:p-7 backdrop-blur-xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div>
              <div className="text-xs font-bold text-slate-400">월별 대화량 인터랙티브 스크러버 (클릭하여 탐색)</div>
              <div className="text-sm font-extrabold text-white mt-0.5">
                🔥 최고점: <span className="text-[#FF4D6D]">8월 857건</span> (무주 10주년 + AI 밤샘 특강) · ❄️ 최저점: <span className="text-[#38BDF8]">11월 0건</span> (50일 빙하기)
              </div>
            </div>
            <div className="text-xs font-mono-num text-slate-400">TOTAL 3,073 MSGS</div>
          </div>

          <div className="grid grid-cols-12 gap-1.5 sm:gap-3 items-end h-44 sm:h-52 pt-6">
            {rawStats.monthly2026.map((m) => {
              const isSelected = selectedMonth === m.month;
              const isPeak = m.month === 8;
              const isZero = m.count === 0;
              const pct = Math.max(5, (m.count / maxMonth) * 100);
              return (
                <button
                  key={m.month}
                  onClick={() => {
                    setCategoryFilter('all');
                    setSelectedMonth((prev) => (prev === m.month ? null : m.month));
                  }}
                  className="group relative flex h-full flex-col items-center justify-end gap-1.5 cursor-pointer"
                >
                  <span
                    className={`font-mono-num text-[10px] sm:text-xs font-bold transition-transform group-hover:-translate-y-1 ${
                      isZero
                        ? 'text-[#38BDF8]'
                        : isPeak
                          ? 'text-[#FF4D6D]'
                          : isSelected
                            ? 'text-[#FEE500]'
                            : 'text-slate-400 group-hover:text-white'
                    }`}
                  >
                    {isZero ? '0❄️' : m.count}
                  </span>
                  <div className="relative flex w-full flex-1 items-end">
                    <motion.div
                      initial={{ height: `${Math.max(12, pct * 0.4)}%` }}
                      whileInView={{ height: `${pct}%` }}
                      viewport={{ once: true, amount: 0.01 }}
                      transition={{ duration: 0.65, delay: m.month * 0.025 }}
                      className={`w-full rounded-t-xl transition-all duration-200 ${
                        isZero
                          ? 'border border-dashed border-[#38BDF8]/80 bg-[#38BDF8]/15'
                          : isSelected
                            ? 'bg-gradient-to-t from-[#FEE500] to-[#FFF380] shadow-[0_0_24px_rgba(254,229,0,0.55)]'
                            : isPeak
                              ? 'bg-gradient-to-t from-[#FF4D6D] to-[#FF8FA3] shadow-[0_0_20px_rgba(255,77,109,0.45)] group-hover:brightness-110'
                              : 'bg-gradient-to-t from-white/15 to-white/40 group-hover:from-[#FEE500]/60 group-hover:to-[#FEE500]'
                      }`}
                    />
                  </div>
                  <span
                    className={`text-[10px] sm:text-xs font-bold ${
                      isSelected ? 'text-[#FEE500]' : isZero ? 'text-[#38BDF8]' : 'text-slate-400'
                    }`}
                  >
                    {m.month}월
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Special November Ice Age Alert Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-[#38BDF8]/35 bg-gradient-to-r from-[#071d30]/90 via-[#0a1326]/90 to-[#0e1024]/90 p-5"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#38BDF8]/20 text-[#38BDF8] border border-[#38BDF8]/40">
              <Snowflake className="h-6 w-6 animate-spin" style={{ animationDuration: '12s' }} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[#38BDF8]/20 px-2 py-0.5 text-[10px] font-black text-[#38BDF8]">
                  HISTORICAL ANOMALY
                </span>
                <h3 className="text-sm sm:text-base font-black text-white">
                  2026년 11월: 무주팸 7년 역사상 최초의 ‘대화 0건’ 대멸종 빙하기
                </h3>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-slate-300">
                10월 12일 09:50 이강욱 <span className="text-white font-bold">“다 가능할듯~”</span> 이후 정확히 <strong className="text-[#38BDF8]">50.0일간 무응답</strong> → 12월 1일 09:13 최낙경의 <span className="text-[#FEE500] font-bold">“12/11”</span> 단 한 마디로 무주팸 부활!
              </p>
            </div>
          </div>
          <div className="shrink-0 rounded-xl border border-[#38BDF8]/30 bg-black/30 px-4 py-2 text-center">
            <div className="font-mono-num text-2xl font-black text-[#38BDF8]">50.0일</div>
            <div className="text-[10px] text-slate-400">역대 최장 침묵</div>
          </div>
        </motion.div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {CATEGORY_FILTERS.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedMonth(null);
                setCategoryFilter(cat.id);
              }}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                selectedMonth === null && categoryFilter === cat.id
                  ? 'bg-[#FEE500] text-black shadow-[0_0_20px_rgba(254,229,0,0.3)]'
                  : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Vertical Editorial Timeline */}
        <div className="relative mt-10 space-y-6">
          {/* Glowing vertical spine */}
          <div className="pointer-events-none absolute left-4 sm:left-7 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#FEE500] via-[#FF4D6D] via-[#00F5A0] to-[#EC4899] opacity-35" />

          {filteredEvents.map((ev, index) => {
            const isOpen = !!openBubbles[ev.id];
            return (
              <motion.article
                key={ev.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.25) }}
                className="relative pl-11 sm:pl-18"
              >
                {/* Node dot */}
                <div
                  className="absolute left-[9px] sm:left-[21px] top-6 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-[#06070d]"
                  style={{ backgroundColor: ev.accentColor, boxShadow: `0 0 18px ${ev.accentColor}` }}
                />

                <div className="group rounded-3xl border border-white/10 bg-[#0b0f1d]/85 p-5 sm:p-7 backdrop-blur-xl transition-all hover:border-white/25 hover:bg-[#0e1325]/90">
                  {/* Top Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="font-mono-num rounded-lg px-2.5 py-1 text-xs font-black text-black"
                        style={{ backgroundColor: ev.accentColor }}
                      >
                        {ev.dateLabel}
                      </span>
                      <span className="rounded-lg border border-white/12 bg-white/5 px-2.5 py-1 text-xs font-bold text-slate-200">
                        {ev.categoryLabel}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono-num text-[11px] font-bold text-slate-300">
                      <Sparkles className="h-3 w-3" style={{ color: ev.accentColor }} />
                      {ev.statChip}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-3.5 text-xl sm:text-2xl font-black text-white leading-snug">
                    {ev.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm font-bold" style={{ color: ev.accentColor }}>
                    {ev.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {ev.summary}
                  </p>

                  {/* Cast + Bubble Toggle */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-bold text-slate-500 mr-1">출연진:</span>
                      {ev.cast.slice(0, 7).map((cid) => {
                        const p = MEMBER_PROFILES[cid];
                        if (!p) return null;
                        return (
                          <span
                            key={cid}
                            className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-semibold text-slate-200"
                          >
                            <span>{p.emoji}</span>
                            <span>{p.shortName}</span>
                          </span>
                        );
                      })}
                      {ev.cast.length > 7 && (
                        <span className="text-[11px] text-slate-400 font-mono-num">
                          +{ev.cast.length - 7}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => toggleBubble(ev.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/8 px-3.5 py-2 text-xs font-extrabold text-white transition hover:border-[#FEE500]/50 hover:text-[#FEE500] cursor-pointer"
                    >
                      <MessageSquare className="h-3.5 w-3.5 text-[#FEE500]" />
                      <span>{isOpen ? '원본 톡 접기' : `실제 톡 ${ev.bubbles.length}줄 엿보기`}</span>
                      <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </div>

                  {/* Expandable Authentic KakaoTalk Replay */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 space-y-2.5 rounded-2xl border border-white/10 bg-[#060912]/90 p-4">
                          <div className="flex items-center justify-between text-[10px] font-mono-num text-slate-500 pb-1 border-b border-white/5">
                            <span>KAKAOTALK ARCHIVE EXCERPT</span>
                            <span>VERBATIM 2026 LOG</span>
                          </div>
                          {ev.bubbles.map((b, bi) => {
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
                                  className={`max-w-[92%] sm:max-w-[82%] px-3.5 py-2 text-xs sm:text-sm leading-relaxed ${
                                    b.isMe
                                      ? 'kakao-bubble-yellow font-bold'
                                      : 'kakao-bubble-dark font-medium'
                                  }`}
                                >
                                  {b.text}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
