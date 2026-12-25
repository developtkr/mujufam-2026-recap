import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Clock, ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import rawStats from '../data/rawStats.json';
import { MEMBER_PROFILES } from '../data/editorialData';

const WEEKDAYS = ['월', '화', '수', '목', '금', '토', '일'];

export function HistoryAndHeatmapSection() {
  const [hoveredYear, setHoveredYear] = useState<number | null>(2026);
  const [heatmapMember, setHeatmapMember] = useState<string>('all');
  const [hoveredCell, setHoveredCell] = useState<{ d: number; h: number; v: number } | null>(null);

  const yearly = rawStats.yearly;
  const maxYearMsgs = Math.max(...yearly.map((y) => y.messages));
  const maxGryRate = 20;

  const matrix: number[][] =
    heatmapMember === 'all'
      ? rawStats.hourWeekdayAll
      : (rawStats.hourWeekdayMember as Record<string, number[][]>)[heatmapMember] || rawStats.hourWeekdayAll;

  const maxCell = Math.max(1, ...matrix.flat());

  // Compute SVG polyline for ㄱㄹㅇ inflation curve (viewBox 700 x 240)
  const svgW = 700;
  const svgH = 240;
  const padL = 42;
  const padR = 42;
  const padT = 26;
  const padB = 34;
  const innerW = svgW - padL - padR;
  const innerH = svgH - padT - padB;
  const colW = innerW / yearly.length;

  const gryPoints = yearly
    .map((y, i) => {
      const cx = padL + colW * i + colW / 2;
      const cy = padT + innerH - (y.gryRate / maxGryRate) * innerH;
      return `${cx},${cy}`;
    })
    .join(' ');

  const activeYearData = yearly.find((y) => y.year === hoveredYear) || yearly[yearly.length - 1];

  return (
    <section id="history" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/10 px-3.5 py-1 text-xs font-extrabold text-[#00E5FF]">
            <TrendingUp className="h-3.5 w-3.5" />
            CHAPTER 02 · 7-YEAR MACRO & TIME RADAR
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-white">
            7년의 흥망성쇠 &amp; <span className="text-[#00E5FF]">시공간 레이더</span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-400">
            2020년 폭주 시대(28,596건)부터 2024년 저점을 딛고 2년 연속 3천 건대를 수성한 V자 반등, 그리고 매년 폭등 중인 <strong className="text-[#00F5A0]">ㄱㄹㅇ 하이퍼인플레이션</strong> 곡선.
          </p>
        </motion.div>

        {/* Top Grid: 7-Year Dual Axis Chart + Rank Shake-Up Board */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* 7-Year Dual Axis Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 min-w-0 rounded-3xl border border-white/12 bg-[#0b0f1d]/85 p-5 sm:p-7 backdrop-blur-xl flex flex-col justify-between"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
              <div>
                <h3 className="text-lg font-black text-white">2020–2026 대화량 × ㄱㄹㅇ 인플레이션</h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  막대 = 연간 메시지 수(로그 스케일 보정) · 민트 선 = ㄱㄹㅇ 출현율(%)
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/40 px-3.5 py-2 text-right">
                <div className="font-mono-num text-xs font-black text-[#FEE500]">{activeYearData.year}년</div>
                <div className="font-mono-num text-xs text-white">
                  {activeYearData.messages.toLocaleString()}건 ·{' '}
                  <span className="text-[#00F5A0]">ㄱㄹㅇ {activeYearData.gryRate}%</span>
                </div>
              </div>
            </div>

            <div className="w-full overflow-hidden">
              <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-auto">
                <defs>
                  <linearGradient id="barGradNormal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FEE500" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#FEE500" stopOpacity="0.15" />
                  </linearGradient>
                  <linearGradient id="barGrad2026" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF4D6D" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#FEE500" stopOpacity="0.3" />
                  </linearGradient>
                </defs>

                {/* Horizontal Gridlines */}
                {[0, 5, 10, 15, 20].map((val) => {
                  const gy = padT + innerH - (val / maxGryRate) * innerH;
                  return (
                    <g key={val}>
                      <line x1={padL} y1={gy} x2={svgW - padR} y2={gy} stroke="rgba(255,255,255,0.06)" />
                      <text x={svgW - padR + 6} y={gy + 4} fill="#00F5A0" fontSize="10" fontFamily="JetBrains Mono">
                        {val}%
                      </text>
                    </g>
                  );
                })}

                {/* Bars (sqrt scale so 2022-2026 are clearly visible next to 2020's 28,596!) */}
                {yearly.map((y, i) => {
                  const cx = padL + colW * i + colW / 2;
                  const barW = Math.min(44, colW * 0.52);
                  const normH = (Math.sqrt(y.messages) / Math.sqrt(maxYearMsgs)) * (innerH * 0.92);
                  const by = padT + innerH - normH;
                  const isActive = hoveredYear === y.year;
                  return (
                    <g
                      key={y.year}
                      onMouseEnter={() => setHoveredYear(y.year)}
                      onClick={() => setHoveredYear(y.year)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={cx - barW / 2}
                        y={by}
                        width={barW}
                        height={normH}
                        rx="8"
                        fill={y.year === 2026 ? 'url(#barGrad2026)' : 'url(#barGradNormal)'}
                        opacity={isActive ? 1 : 0.62}
                      />
                      <text
                        x={cx}
                        y={by - 6}
                        textAnchor="middle"
                        fill={isActive ? '#ffffff' : '#94a3b8'}
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="JetBrains Mono"
                      >
                        {y.messages >= 10000 ? `${(y.messages / 1000).toFixed(1)}k` : y.messages.toLocaleString()}
                      </text>
                      <text
                        x={cx}
                        y={svgH - 12}
                        textAnchor="middle"
                        fill={y.year === 2026 ? '#FEE500' : '#94a3b8'}
                        fontSize="12"
                        fontWeight={y.year === 2026 ? '900' : '600'}
                        fontFamily="JetBrains Mono"
                      >
                        {y.year}
                      </text>
                    </g>
                  );
                })}

                {/* ㄱㄹㅇ Rate Polyline */}
                <polyline
                  fill="none"
                  stroke="#00F5A0"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={gryPoints}
                  style={{ filter: 'drop-shadow(0 0 8px rgba(0,245,160,0.75))' }}
                />

                {yearly.map((y, i) => {
                  const cx = padL + colW * i + colW / 2;
                  const cy = padT + innerH - (y.gryRate / maxGryRate) * innerH;
                  return (
                    <g key={`dot-${y.year}`} onMouseEnter={() => setHoveredYear(y.year)} className="cursor-pointer">
                      <circle
                        cx={cx}
                        cy={cy}
                        r={y.year === 2026 ? 6.5 : 4.5}
                        fill={y.year === 2026 ? '#FEE500' : '#00F5A0'}
                        stroke="#06070d"
                        strokeWidth="2"
                      />
                      {y.year === 2026 && (
                        <text
                          x={cx - 8}
                          y={cy - 12}
                          textAnchor="end"
                          fill="#00F5A0"
                          fontSize="11"
                          fontWeight="800"
                          fontFamily="JetBrains Mono"
                        >
                          역대최고 17.67%!
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-xl bg-white/5 p-2.5">
                <div className="text-[11px] text-slate-400">7년 총 누적</div>
                <div className="font-mono-num text-sm sm:text-base font-black text-white">50,040건</div>
              </div>
              <div className="rounded-xl bg-white/5 p-2.5">
                <div className="text-[11px] text-slate-400">2024 저점 대비</div>
                <div className="font-mono-num text-sm sm:text-base font-black text-[#00F5A0]">+130.4%</div>
              </div>
              <div className="rounded-xl bg-white/5 p-2.5">
                <div className="text-[11px] text-slate-400">ㄱㄹㅇ 7년 상승폭</div>
                <div className="font-mono-num text-sm sm:text-base font-black text-[#FEE500]">11.8 → 17.7%</div>
              </div>
            </div>

            {/* 2026 TOP 5 Busiest Days Panel */}
            <div className="mt-5 border-t border-white/10 pt-4">
              <div className="flex items-center justify-between text-xs font-black text-white mb-2.5">
                <span>🔥 2026 하루 최다 폭주일 TOP 5</span>
                <span className="font-mono-num text-[10px] text-slate-400">PEAK DAYS</span>
              </div>
              <div className="space-y-2">
                {[
                  { date: '08.18', count: 303, label: '회칙 발동 & AI 100억 바이브코딩 밤샘 특강', color: '#A855F7' },
                  { date: '09.11', count: 220, label: '토스 본진 침공 & 양말 보따리 털이 사건', color: '#FB923C' },
                  { date: '12.11', count: 163, label: '판교 민햄 하우스 대관 & 데블스플랜 개최', color: '#FEE500' },
                  { date: '01.23', count: 157, label: '최낙경 진주 결혼 전야제 & 08·12 합체', color: '#00E5FF' },
                  { date: '08.30', count: 142, label: '무주→판교 6시간 반 폭우 귀가 & 재우 실종', color: '#00F5A0' },
                ].map((d, i) => (
                  <div key={d.date} className="flex items-center gap-2.5 rounded-xl bg-white/[0.03] px-3 py-2 text-xs">
                    <span className="font-mono-num w-4 text-[11px] font-black text-slate-500">{i + 1}</span>
                    <span
                      className="font-mono-num rounded-md px-1.5 py-0.5 text-[10px] font-black text-black shrink-0"
                      style={{ backgroundColor: d.color }}
                    >
                      {d.date}
                    </span>
                    <span className="flex-1 truncate text-slate-200 font-semibold">{d.label}</span>
                    <span className="font-mono-num font-black text-white shrink-0">{d.count}건</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 2025 → 2026 Rank Shake-Up Board */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 min-w-0 rounded-3xl border border-white/12 bg-[#0b0f1d]/85 p-5 sm:p-6 backdrop-blur-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-black text-white">2025 → 2026 랭킹 대격변</h3>
                  <p className="text-xs text-slate-400">작년 대비 순위 변동 &amp; 통산 누적 마일스톤</p>
                </div>
                <span className="rounded-lg bg-purple-500/20 px-2.5 py-1 text-[10px] font-black text-purple-300">
                  RANK DELTA
                </span>
              </div>

              <div className="space-y-1.5">
                {rawStats.members.map((m) => {
                  const p = MEMBER_PROFILES[m.id];
                  const delta = m.rank2025 - m.rank2026;
                  return (
                    <div
                      key={m.id}
                      className="flex items-center justify-between rounded-xl border border-white/6 bg-white/[0.03] px-3 py-2 hover:bg-white/[0.07] transition"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono-num w-5 text-center text-xs font-black text-slate-400">
                          {m.rank2026}
                        </span>
                        <span className="text-sm">{p.emoji}</span>
                        <div>
                          <div className="text-xs font-extrabold text-white">
                            {p.name}
                            {m.id === 'jinsung' && (
                              <span className="ml-1.5 rounded bg-rose-500/20 px-1.5 py-0.5 text-[9px] text-rose-300">
                                통산 2위 역전!
                              </span>
                            )}
                          </div>
                          <div className="font-mono-num text-[10px] text-slate-400">
                            2026: {m.count2026}건 · 통산 {m.countAll.toLocaleString()}건
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 font-mono-num text-xs font-black">
                        {delta > 0 ? (
                          <span className="inline-flex items-center gap-0.5 rounded-lg bg-emerald-500/15 px-2 py-0.5 text-emerald-400">
                            <ArrowUpRight className="h-3.5 w-3.5" />+{delta}
                          </span>
                        ) : delta < 0 ? (
                          <span className="inline-flex items-center gap-0.5 rounded-lg bg-rose-500/15 px-2 py-0.5 text-rose-400">
                            <ArrowDownRight className="h-3.5 w-3.5" />
                            {delta}
                          </span>
                        ) : (
                          <span className="inline-flex items-center rounded-lg bg-white/5 px-2 py-0.5 text-slate-400">
                            <Minus className="h-3 w-3" />
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Interactive 24x7 Luminous Heatmap */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 rounded-3xl border border-white/12 bg-[#0b0f1d]/85 p-5 sm:p-7 backdrop-blur-xl"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#FEE500]">
                <Clock className="h-4 w-4" />
                24시간 × 7요일 시공간 활동 히트맵
              </div>
              <h3 className="mt-1 text-xl font-black text-white">
                무주팸은 언제 가장 미쳐 날뛰는가?
              </h3>
            </div>

            {hoveredCell ? (
              <div className="rounded-xl border border-[#FEE500]/40 bg-[#FEE500]/10 px-4 py-2 font-mono-num text-xs font-bold text-[#FEE500]">
                {WEEKDAYS[hoveredCell.d]}요일 {String(hoveredCell.h).padStart(2, '0')}시 :{' '}
                <span className="text-white text-sm">{hoveredCell.v}건</span>
              </div>
            ) : (
              <div className="text-xs text-slate-400">
                💡 민영 새벽(0~5시) <strong className="text-white">23건(전체 52%)</strong> · 한진성 밤 22시 AI 야근 피크!
              </div>
            )}
          </div>

          {/* Member Filter Pills for Heatmap */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            <button
              onClick={() => setHeatmapMember('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                heatmapMember === 'all'
                  ? 'bg-[#00E5FF] text-black'
                  : 'bg-white/5 text-slate-300 hover:bg-white/12'
              }`}
            >
              🌐 전체 방 (3,073)
            </button>
            {rawStats.members.map((m) => {
              const p = MEMBER_PROFILES[m.id];
              return (
                <button
                  key={m.id}
                  onClick={() => setHeatmapMember(m.id)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                    heatmapMember === m.id
                      ? 'text-black shadow-md'
                      : 'bg-white/5 text-slate-300 hover:bg-white/12'
                  }`}
                  style={heatmapMember === m.id ? { backgroundColor: p.color } : undefined}
                >
                  {p.emoji} {p.shortName}
                </button>
              );
            })}
          </div>

          {/* Heatmap Matrix */}
          <div className="mt-5 overflow-x-auto pb-2">
            <div className="min-w-[640px]">
              {/* Hour header */}
              <div className="grid grid-cols-[34px_repeat(24,minmax(0,1fr))] gap-1 mb-1.5">
                <div />
                {Array.from({ length: 24 }).map((_, h) => (
                  <div
                    key={h}
                    className={`text-center font-mono-num text-[10px] ${
                      h % 3 === 0 ? 'text-slate-300 font-bold' : 'text-slate-600'
                    }`}
                  >
                    {h}
                  </div>
                ))}
              </div>

              {/* Rows */}
              {WEEKDAYS.map((day, dIdx) => (
                <div key={day} className="grid grid-cols-[34px_repeat(24,minmax(0,1fr))] gap-1 mb-1">
                  <div className="flex items-center text-xs font-bold text-slate-400">{day}</div>
                  {matrix[dIdx].map((val, hIdx) => {
                    const ratio = val / maxCell;
                    let bg = 'rgba(255,255,255,0.04)';
                    let shadow = 'none';
                    if (val > 0) {
                      if (ratio > 0.72) {
                        bg = '#FF4D6D';
                        shadow = '0 0 12px rgba(255,77,109,0.6)';
                      } else if (ratio > 0.42) {
                        bg = '#FEE500';
                        shadow = '0 0 10px rgba(254,229,0,0.45)';
                      } else if (ratio > 0.18) {
                        bg = '#00E5FF';
                      } else {
                        bg = 'rgba(0, 229, 255, 0.32)';
                      }
                    }
                    return (
                      <div
                        key={hIdx}
                        onMouseEnter={() => setHoveredCell({ d: dIdx, h: hIdx, v: val })}
                        onMouseLeave={() => setHoveredCell(null)}
                        className="aspect-square rounded-[5px] transition-transform hover:scale-125 hover:z-10 cursor-crosshair"
                        style={{ backgroundColor: bg, boxShadow: shadow }}
                        title={`${day}요일 ${hIdx}시: ${val}건`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
            <div>🔥 최다 폭주 슬롯: 화요일 22시 (8/18 AI 특강) · 금요일 13~18시 (진주·토스·판교 대관)</div>
            <div className="flex items-center gap-1.5">
              <span>적음</span>
              <span className="h-3 w-3 rounded bg-white/5" />
              <span className="h-3 w-3 rounded bg-[#00E5FF]/35" />
              <span className="h-3 w-3 rounded bg-[#00E5FF]" />
              <span className="h-3 w-3 rounded bg-[#FEE500]" />
              <span className="h-3 w-3 rounded bg-[#FF4D6D]" />
              <span>폭발</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
