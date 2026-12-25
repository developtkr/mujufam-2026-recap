import { useState, useEffect, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Swords, X, ChevronLeft, ChevronRight, Sparkles, Quote } from 'lucide-react';
import rawStats from '../data/rawStats.json';
import { MEMBER_PROFILES, type MemberProfile } from '../data/editorialData';

const RADAR_AXES: { key: keyof MemberProfile['radar']; label: string }[] = [
  { key: 'volume', label: '발화량' },
  { key: 'gry', label: 'ㄱㄹㅇ' },
  { key: 'spicy', label: '매운맛' },
  { key: 'humor', label: '유머' },
  { key: 'action', label: '추진력' },
  { key: 'buzz', label: '화제성' },
];

function RadarSVG({
  radarA,
  colorA,
  radarB,
  colorB,
  size = 160,
  showLabels = false,
}: {
  radarA: MemberProfile['radar'];
  colorA: string;
  radarB?: MemberProfile['radar'];
  colorB?: string;
  size?: number;
  showLabels?: boolean;
}) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size * (showLabels ? 0.34 : 0.42);

  const toPoints = (rad: MemberProfile['radar']) =>
    RADAR_AXES.map((ax, i) => {
      const ang = (i / RADAR_AXES.length) * Math.PI * 2 - Math.PI / 2;
      const val = Math.max(8, rad[ax.key]) / 100;
      return `${cx + Math.cos(ang) * r * val},${cy + Math.sin(ang) * r * val}`;
    }).join(' ');

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
      {[0.33, 0.66, 1].map((scale) => (
        <polygon
          key={scale}
          points={RADAR_AXES.map((_, i) => {
            const ang = (i / RADAR_AXES.length) * Math.PI * 2 - Math.PI / 2;
            return `${cx + Math.cos(ang) * r * scale},${cy + Math.sin(ang) * r * scale}`;
          }).join(' ')}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1"
        />
      ))}
      {RADAR_AXES.map((ax, i) => {
        const ang = (i / RADAR_AXES.length) * Math.PI * 2 - Math.PI / 2;
        const x2 = cx + Math.cos(ang) * r;
        const y2 = cy + Math.sin(ang) * r;
        const lx = cx + Math.cos(ang) * (r + 18);
        const ly = cy + Math.sin(ang) * (r + 18);
        return (
          <g key={ax.key}>
            <line x1={cx} y1={cy} x2={x2} y2={y2} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
            {showLabels && (
              <text
                x={lx}
                y={ly + 3}
                textAnchor="middle"
                fill="#cbd5e1"
                fontSize="10"
                fontWeight="700"
              >
                {ax.label}
              </text>
            )}
          </g>
        );
      })}

      {radarB && colorB && (
        <polygon
          points={toPoints(radarB)}
          fill={`${colorB}33`}
          stroke={colorB}
          strokeWidth="2"
        />
      )}

      <polygon
        points={toPoints(radarA)}
        fill={`${colorA}38`}
        stroke={colorA}
        strokeWidth="2.2"
        style={{ filter: `drop-shadow(0 0 6px ${colorA}88)` }}
      />
    </svg>
  );
}

function HoloMemberCard({
  memberId,
  onSelect,
}: {
  memberId: string;
  onSelect: (id: string) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });
  const stat = rawStats.members.find((m) => m.id === memberId)!;
  const profile = MEMBER_PROFILES[memberId];

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 12,
      ry: (px - 0.5) * 14,
      mx: px * 100,
      my: py * 100,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });

  const tierStyle: Record<MemberProfile['tier'], string> = {
    MYTHIC: 'border-[#FEE500]/60 bg-[#FEE500]/15 text-[#FEE500]',
    LEGENDARY: 'border-[#00E5FF]/60 bg-[#00E5FF]/15 text-[#00E5FF]',
    EPIC: 'border-purple-400/60 bg-purple-500/15 text-purple-300',
    RARE: 'border-emerald-400/60 bg-emerald-500/15 text-emerald-300',
    'SECRET RARE': 'border-sky-300/70 bg-sky-400/20 text-sky-200',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      style={{ perspective: 900 }}
    >
      <div
        onMouseMove={handleMove}
        onMouseLeave={resetTilt}
        onClick={() => onSelect(memberId)}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: tilt.rx === 0 && tilt.ry === 0 ? 'transform 0.4s ease' : 'transform 0.08s ease-out',
        }}
        className="holo-card group cursor-pointer rounded-3xl border border-white/12 bg-[#0b0f1e]/90 p-5 shadow-[0_14px_45px_rgba(0,0,0,0.45)] hover:border-white/30 overflow-hidden h-full flex flex-col justify-between"
      >
        {/* Dynamic Holographic Sheen */}
        <div
          className="holo-sheen"
          style={{
            background: `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, ${profile.color}55, transparent 58%)`,
          }}
        />

        {/* Ambient top gradient */}
        <div className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${profile.accentBg}`} />

        <div className="relative z-10">
          {/* Card Header */}
          <div className="flex items-start justify-between gap-2">
            <span className={`rounded-lg border px-2 py-0.5 font-mono-num text-[10px] font-black ${tierStyle[profile.tier]}`}>
              {profile.tier}
            </span>
            <span className="font-mono-num text-xs font-black text-slate-400">
              #{stat.rank2026} · {stat.count2026}건
            </span>
          </div>

          {/* Identity + Mini Radar */}
          <div className="mt-3 flex items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-2xl text-2xl border"
                  style={{
                    borderColor: `${profile.color}66`,
                    backgroundColor: `${profile.color}1a`,
                  }}
                >
                  {profile.emoji}
                </span>
                <div>
                  <h3 className="text-lg font-black text-white leading-tight">{profile.name}</h3>
                  <div className="text-[11px] font-bold" style={{ color: profile.color }}>
                    {profile.nicknames.slice(0, 2).join(' · ')}
                  </div>
                </div>
              </div>
              <p className="mt-2.5 text-xs font-extrabold text-slate-100 leading-snug">
                {profile.archetype}
              </p>
            </div>
            <div className="shrink-0">
              <RadarSVG radarA={profile.radar} colorA={profile.color} size={86} />
            </div>
          </div>

          {/* Quick Stats Strip */}
          <div className="mt-3.5 grid grid-cols-3 gap-1.5 rounded-2xl border border-white/8 bg-black/35 p-2 text-center">
            <div>
              <div className="font-mono-num text-xs font-black text-[#00F5A0]">{stat.gryRate}%</div>
              <div className="text-[9px] text-slate-400">ㄱㄹㅇ밀도</div>
            </div>
            <div>
              <div className="font-mono-num text-xs font-black text-[#FF4D6D]">{stat.swearCount}건</div>
              <div className="text-[9px] text-slate-400">매운맛</div>
            </div>
            <div>
              <div className="font-mono-num text-xs font-black text-[#FEE500]">{stat.laughRate}%</div>
              <div className="text-[9px] text-slate-400">웃음비율</div>
            </div>
          </div>

          {/* Badges */}
          <div className="mt-3 flex flex-wrap gap-1">
            {profile.badges.slice(0, 2).map((b, i) => (
              <span
                key={i}
                className="rounded-md bg-white/6 px-2 py-0.5 text-[10px] font-semibold text-slate-200"
              >
                {b}
              </span>
            ))}
          </div>

          {/* Quote Preview */}
          <div className="mt-3 rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2 text-[11px] text-slate-300 italic line-clamp-2">
            “{profile.iconicQuote.text}”
          </div>
        </div>

        {/* Footer CTA */}
        <div className="relative z-10 mt-4 flex items-center justify-between border-t border-white/8 pt-3 text-[11px] font-bold">
          <span className="text-slate-400 font-mono-num">통산 {stat.countAll.toLocaleString()}건</span>
          <span className="transition group-hover:translate-x-1" style={{ color: profile.color }}>
            상세 분석 보기 →
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export function MemberPokedexSection() {
  const [activeMemberId, setActiveMemberId] = useState<string | null>(null);
  const [vsOpen, setVsOpen] = useState(false);
  const [vsA, setVsA] = useState('minyoung');
  const [vsB, setVsB] = useState('jinsung');

  const members = rawStats.members;
  const activeIdx = activeMemberId ? members.findIndex((m) => m.id === activeMemberId) : -1;
  const activeStat = activeIdx >= 0 ? members[activeIdx] : null;
  const activeProfile = activeMemberId ? MEMBER_PROFILES[activeMemberId] : null;

  useEffect(() => {
    if (!activeMemberId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveMemberId(null);
      if (e.key === 'ArrowRight') {
        const nextIdx = (activeIdx + 1) % members.length;
        setActiveMemberId(members[nextIdx].id);
      }
      if (e.key === 'ArrowLeft') {
        const prevIdx = (activeIdx - 1 + members.length) % members.length;
        setActiveMemberId(members[prevIdx].id);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeMemberId, activeIdx, members]);

  const statA = members.find((m) => m.id === vsA)!;
  const statB = members.find((m) => m.id === vsB)!;
  const profA = MEMBER_PROFILES[vsA];
  const profB = MEMBER_PROFILES[vsB];

  return (
    <section id="members" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FEE500]/30 bg-[#FEE500]/10 px-3.5 py-1 text-xs font-extrabold text-[#FEE500]">
              <Users className="h-3.5 w-3.5" />
              CHAPTER 05 · 11 LEGENDS COLLECTOR DEX
            </div>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl text-white">
              무주팸 11인 <span className="text-[#FEE500]">홀로그램 캐릭터 도감</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-400">
              카드를 클릭하면 각 인원의 <strong className="text-white">6각형 스탯 · 월별 추이 · 시그니처 어휘 · 2026 정밀 분석 리포트</strong>가 열립니다!
            </p>
          </div>

          <button
            onClick={() => setVsOpen((v) => !v)}
            className={`self-start md:self-auto inline-flex items-center gap-2 rounded-2xl border px-5 py-3 text-xs sm:text-sm font-black transition cursor-pointer ${
              vsOpen
                ? 'border-[#FF4D6D] bg-[#FF4D6D] text-white shadow-[0_0_30px_rgba(255,77,109,0.45)]'
                : 'border-white/15 bg-white/8 text-white hover:border-[#FEE500]/60 hover:text-[#FEE500]'
            }`}
          >
            <Swords className="h-4 w-4" />
            <span>{vsOpen ? '2인 VS 비교 닫기' : '⚔️ 2인 스탯 비교 (VS 모드)'}</span>
          </button>
        </motion.div>

        {/* Expandable 2-Person Head-to-Head VS Arena */}
        <AnimatePresence>
          {vsOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-7 rounded-3xl border border-[#FF4D6D]/35 bg-gradient-to-br from-[#190a14]/95 via-[#0c0f1d]/95 to-[#071822]/95 p-5 sm:p-7 backdrop-blur-xl">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div>
                    <div className="text-xs font-black text-[#FF4D6D]">HEAD-TO-HEAD ARENA</div>
                    <h3 className="text-xl font-black text-white">무주팸 2인 초정밀 스탯 대결</h3>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={vsA}
                      onChange={(e) => setVsA(e.target.value)}
                      className="rounded-xl border border-white/20 bg-black/60 px-3 py-2 text-xs font-bold text-white"
                    >
                      {members.map((m) => (
                        <option key={m.id} value={m.id}>
                          {MEMBER_PROFILES[m.id].emoji} {MEMBER_PROFILES[m.id].name}
                        </option>
                      ))}
                    </select>
                    <span className="font-display text-lg text-[#FF4D6D]">VS</span>
                    <select
                      value={vsB}
                      onChange={(e) => setVsB(e.target.value)}
                      className="rounded-xl border border-white/20 bg-black/60 px-3 py-2 text-xs font-bold text-white"
                    >
                      {members.map((m) => (
                        <option key={m.id} value={m.id}>
                          {MEMBER_PROFILES[m.id].emoji} {MEMBER_PROFILES[m.id].name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid items-center gap-6 lg:grid-cols-12">
                  {/* Overlaid Radar */}
                  <div className="lg:col-span-5 flex flex-col items-center">
                    <RadarSVG
                      radarA={profA.radar}
                      colorA={profA.color}
                      radarB={profB.radar}
                      colorB={profB.color}
                      size={230}
                      showLabels
                    />
                    <div className="mt-3 flex items-center gap-4 text-xs font-bold">
                      <span className="flex items-center gap-1.5">
                        <span className="h-3 w-3 rounded-full" style={{ backgroundColor: profA.color }} />
                        {profA.emoji} {profA.name}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="h-3 w-3 rounded-full" style={{ backgroundColor: profB.color }} />
                        {profB.emoji} {profB.name}
                      </span>
                    </div>
                  </div>

                  {/* Head-to-head metric bars */}
                  <div className="lg:col-span-7 space-y-3">
                    {[
                      { label: '2026 발화량', a: statA.count2026, b: statB.count2026, unit: '건' },
                      { label: 'ㄱㄹㅇ 밀도', a: statA.gryRate, b: statB.gryRate, unit: '%' },
                      { label: '욕설(매운맛)', a: statA.swearCount, b: statB.swearCount, unit: '건' },
                      { label: '웃음 비율', a: statA.laughRate, b: statB.laughRate, unit: '%' },
                      { label: '공유 사진', a: statA.photoItems, b: statB.photoItems, unit: '장' },
                      { label: '방 내 언급 횟수', a: statA.mentionedByOthers, b: statB.mentionedByOthers, unit: '회' },
                    ].map((row) => {
                      const total = Math.max(1, row.a + row.b);
                      const pctA = (row.a / total) * 100;
                      return (
                        <div key={row.label}>
                          <div className="flex items-center justify-between text-xs font-bold mb-1">
                            <span className="font-mono-num" style={{ color: profA.color }}>
                              {row.a}
                              {row.unit}
                            </span>
                            <span className="text-slate-300">{row.label}</span>
                            <span className="font-mono-num" style={{ color: profB.color }}>
                              {row.b}
                              {row.unit}
                            </span>
                          </div>
                          <div className="flex h-2.5 overflow-hidden rounded-full bg-white/10">
                            <div
                              className="h-full transition-all duration-400"
                              style={{ width: `${pctA}%`, backgroundColor: profA.color }}
                            />
                            <div
                              className="h-full flex-1 transition-all duration-400"
                              style={{ backgroundColor: profB.color }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 11 Collector Cards Grid */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {members.map((m) => (
            <HoloMemberCard key={m.id} memberId={m.id} onSelect={setActiveMemberId} />
          ))}
        </div>
      </div>

      {/* Deep-Dive Member Dossier Modal (portaled above navbar) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeMemberId && activeStat && activeProfile && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveMemberId(null)}
                className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-xl overflow-y-auto"
              >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/15 bg-[#0b0f1e] p-5 sm:p-8 shadow-[0_30px_100px_rgba(0,0,0,0.9)]"
            >
              {/* Top Bar */}
              <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-5">
                <div className="flex items-center gap-3.5">
                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-2xl text-4xl border-2"
                    style={{
                      borderColor: activeProfile.color,
                      backgroundColor: `${activeProfile.color}20`,
                      boxShadow: `0 0 28px ${activeProfile.color}40`,
                    }}
                  >
                    {activeProfile.emoji}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="rounded-md px-2 py-0.5 font-mono-num text-[10px] font-black text-black"
                        style={{ backgroundColor: activeProfile.color }}
                      >
                        {activeProfile.tier} · RANK #{activeStat.rank2026}
                      </span>
                      <span className="font-mono-num text-xs text-slate-400">
                        카톡명: {activeStat.rawName}
                      </span>
                    </div>
                    <h3 className="mt-1 text-2xl sm:text-3xl font-black text-white">
                      {activeProfile.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-bold" style={{ color: activeProfile.color }}>
                      {activeProfile.archetype}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      const prevIdx = (activeIdx - 1 + members.length) % members.length;
                      setActiveMemberId(members[prevIdx].id);
                    }}
                    className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:bg-white/15 cursor-pointer"
                    aria-label="이전 멤버"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => {
                      const nextIdx = (activeIdx + 1) % members.length;
                      setActiveMemberId(members[nextIdx].id);
                    }}
                    className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:bg-white/15 cursor-pointer"
                    aria-label="다음 멤버"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setActiveMemberId(null)}
                    className="rounded-xl bg-white/10 p-2 text-white hover:bg-white/20 cursor-pointer"
                    aria-label="닫기"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Body Grid */}
              <div className="mt-6 grid gap-6 md:grid-cols-12">
                {/* Left: Radar + Mini Monthly Chart */}
                <div className="md:col-span-5 flex flex-col items-center gap-5">
                  <div className="rounded-2xl border border-white/10 bg-black/35 p-4 w-full flex flex-col items-center">
                    <div className="text-[11px] font-bold text-slate-400 mb-1">6대 능력치 레이더</div>
                    <RadarSVG radarA={activeProfile.radar} colorA={activeProfile.color} size={200} showLabels />
                  </div>

                  {/* Personal Monthly Sparkline */}
                  <div className="rounded-2xl border border-white/10 bg-black/35 p-4 w-full">
                    <div className="flex justify-between text-[11px] font-bold text-slate-400 mb-2">
                      <span>2026 월별 출현량</span>
                      <span className="font-mono-num text-white">{activeStat.activeDays}일 출석</span>
                    </div>
                    <div className="flex items-end gap-1 h-16">
                      {activeStat.months.map((cnt, mo) => {
                        const maxM = Math.max(1, ...activeStat.months);
                        return (
                          <div key={mo} className="flex-1 flex flex-col items-center gap-0.5 h-full justify-end">
                            <div
                              className="w-full rounded-t"
                              style={{
                                height: `${Math.max(cnt > 0 ? 10 : 3, (cnt / maxM) * 100)}%`,
                                backgroundColor: cnt > 0 ? activeProfile.color : 'rgba(255,255,255,0.08)',
                              }}
                              title={`${mo + 1}월: ${cnt}건`}
                            />
                            <span className="text-[8px] font-mono-num text-slate-500">{mo + 1}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Right: Numbers + Editorial Analysis + Highlights */}
                <div className="md:col-span-7 space-y-5">
                  {/* 6 Stat Chips */}
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl bg-white/5 p-2.5">
                      <div className="font-mono-num text-base font-black text-white">{activeStat.count2026}건</div>
                      <div className="text-[10px] text-slate-400">2026 ({activeStat.share2026}%)</div>
                    </div>
                    <div className="rounded-xl bg-white/5 p-2.5">
                      <div className="font-mono-num text-base font-black text-[#00F5A0]">
                        {activeStat.gryCount}회
                      </div>
                      <div className="text-[10px] text-slate-400">ㄱㄹㅇ ({activeStat.gryRate}%)</div>
                    </div>
                    <div className="rounded-xl bg-white/5 p-2.5">
                      <div className="font-mono-num text-base font-black text-[#FF4D6D]">
                        {activeStat.swearCount}건
                      </div>
                      <div className="text-[10px] text-slate-400">검증 욕설</div>
                    </div>
                    <div className="rounded-xl bg-white/5 p-2.5">
                      <div className="font-mono-num text-base font-black text-[#FEE500]">
                        {activeStat.avgLen}자
                      </div>
                      <div className="text-[10px] text-slate-400">평균 글자수</div>
                    </div>
                    <div className="rounded-xl bg-white/5 p-2.5">
                      <div className="font-mono-num text-base font-black text-cyan-300">
                        {activeStat.photoItems}장
                      </div>
                      <div className="text-[10px] text-slate-400">사진 공유</div>
                    </div>
                    <div className="rounded-xl bg-white/5 p-2.5">
                      <div className="font-mono-num text-base font-black text-purple-300">
                        {activeStat.mentionedByOthers}회
                      </div>
                      <div className="text-[10px] text-slate-400">타인 언급</div>
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {activeProfile.badges.map((b, i) => (
                      <span
                        key={i}
                        className="rounded-lg border border-white/12 bg-white/6 px-2.5 py-1 text-xs font-bold text-slate-100"
                      >
                        {b}
                      </span>
                    ))}
                  </div>

                  {/* Editorial Profile */}
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-1.5">
                      2026 CHARACTER DOSSIER
                    </h4>
                    <p className="text-sm leading-relaxed text-slate-200">{activeProfile.analysis}</p>
                  </div>

                  {/* Iconic Quote */}
                  <div
                    className="rounded-2xl border p-4"
                    style={{
                      borderColor: `${activeProfile.color}40`,
                      backgroundColor: `${activeProfile.color}10`,
                    }}
                  >
                    <div className="flex items-center gap-1.5 text-[11px] font-black" style={{ color: activeProfile.color }}>
                      <Quote className="h-3.5 w-3.5" />
                      2026 올해의 대표 어록 ({activeProfile.iconicQuote.date})
                    </div>
                    <div className="mt-1.5 text-sm sm:text-base font-black text-white">
                      “{activeProfile.iconicQuote.text}”
                    </div>
                    <div className="mt-1 text-xs text-slate-300">{activeProfile.iconicQuote.context}</div>
                  </div>

                  {/* 2026 Highlights */}
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2">
                      2026 KEY MOMENTS
                    </h4>
                    <ul className="space-y-1.5">
                      {activeProfile.highlights2026.map((hl, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                          <span style={{ color: activeProfile.color }}>▸</span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Fun Fact + Signature Words */}
                  <div className="rounded-xl border border-white/10 bg-black/35 p-3.5 space-y-2">
                    <div className="flex items-start gap-2 text-xs text-slate-200">
                      <Sparkles className="h-4 w-4 shrink-0 text-[#FEE500] mt-0.5" />
                      <span>
                        <strong className="text-[#FEE500]">TMI 팩트:</strong> {activeProfile.funFact}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="text-[11px] text-slate-400">시그니처 어휘:</span>
                      {activeProfile.signatureWords.map((w) => (
                        <span
                          key={w}
                          className="rounded-md bg-white/8 px-2 py-0.5 font-mono-num text-[11px] font-bold text-white"
                        >
                          #{w}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
