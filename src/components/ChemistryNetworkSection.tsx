import { useState } from 'react';
import { motion } from 'framer-motion';
import { Network, HeartHandshake } from 'lucide-react';
import rawStats from '../data/rawStats.json';
import { MEMBER_PROFILES } from '../data/editorialData';

const TOPIC_META = [
  { key: 'stock', label: '📉 주식·코인·성과급', color: '#FF4D6D' },
  { key: 'ai', label: '🤖 AI·바이브코딩', color: '#A855F7' },
  { key: 'travel', label: '🏕️ 무주·진주·여행', color: '#00F5A0' },
  { key: 'wedding', label: '💒 결혼·연애·유부', color: '#00E5FF' },
  { key: 'food', label: '🍻 술·맛집·대관', color: '#FEE500' },
  { key: 'money', label: '💸 정산·회비·찬조', color: '#FB923C' },
] as const;

export function ChemistryNetworkSection() {
  const [selectedId, setSelectedId] = useState<string | null>('minyoung');
  const [activeTopic, setActiveTopic] = useState<(typeof TOPIC_META)[number]['key']>('stock');

  const members = rawStats.members;
  const pairs = rawStats.pairs;
  const maxPair = pairs[0]?.count || 230;

  // Arrange 11 nodes in a balanced circular constellation
  const cx = 260;
  const cy = 240;
  const radius = 178;

  const nodePos: Record<string, { x: number; y: number }> = {};
  members.forEach((m, i) => {
    const angle = (i / members.length) * Math.PI * 2 - Math.PI / 2;
    nodePos[m.id] = {
      x: cx + Math.cos(angle) * radius,
      y: cy + Math.sin(angle) * radius,
    };
  });

  const selectedPartners = selectedId
    ? pairs
        .filter((p) => p.a === selectedId || p.b === selectedId)
        .map((p) => ({
          partnerId: p.a === selectedId ? p.b : p.a,
          count: p.count,
        }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 4)
    : [];

  const topicLeaders = [...members]
    .map((m) => ({
      id: m.id,
      hits: (m.topics as Record<string, number>)[activeTopic] || 0,
    }))
    .sort((a, b) => b.hits - a.hits)
    .slice(0, 6);
  const maxTopicHits = Math.max(1, topicLeaders[0]?.hits || 1);
  const activeTopicInfo = TOPIC_META.find((t) => t.key === activeTopic)!;

  return (
    <section id="chemistry" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/35 bg-purple-500/15 px-3.5 py-1 text-xs font-extrabold text-purple-300">
            <Network className="h-3.5 w-3.5" />
            CHAPTER 04 · CHEMISTRY CONSTELLATION
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-white">
            무주팸 <span className="text-[#A855F7]">케미 관계망</span> &amp; 주제 지배자
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-400">
            5분 이내 상호 응답 빈도로 계산한 11인의 티키타카 별자리입니다. 노드를 클릭하면 해당 멤버의 <strong className="text-white">영혼의 단짝 TOP 4</strong>가 빛납니다!
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Interactive SVG Constellation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 rounded-3xl border border-white/12 bg-[#0b0f1d]/85 p-4 sm:p-6 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between mb-2 px-1">
              <div className="text-xs font-bold text-slate-300">
                ✨ 멤버 노드를 클릭/호버하여 케미 연결선 탐색
              </div>
              {selectedId && (
                <button
                  onClick={() => setSelectedId(null)}
                  className="text-[11px] font-bold text-[#FEE500] hover:underline cursor-pointer"
                >
                  전체 연결 보기
                </button>
              )}
            </div>

            <div className="flex justify-center">
              <svg viewBox="0 0 520 480" className="w-full max-w-[520px] h-auto select-none">
                {/* Ambient orbital rings */}
                <circle cx={cx} cy={cy} r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 6" />
                <circle cx={cx} cy={cy} r={radius * 0.55} fill="none" stroke="rgba(255,255,255,0.04)" />

                {/* Curved Bezier Edges */}
                {pairs.slice(0, 26).map((pair) => {
                  const pA = nodePos[pair.a];
                  const pB = nodePos[pair.b];
                  if (!pA || !pB) return null;
                  const isHighlighted = !selectedId || pair.a === selectedId || pair.b === selectedId;
                  const strength = pair.count / maxPair;
                  const strokeW = 1.2 + strength * 7.5;
                  const isTopDuo = pair.count === maxPair;
                  const colorA = MEMBER_PROFILES[pair.a]?.color || '#FEE500';
                  return (
                    <path
                      key={`${pair.a}-${pair.b}`}
                      d={`M ${pA.x} ${pA.y} Q ${cx} ${cy} ${pB.x} ${pB.y}`}
                      fill="none"
                      stroke={isTopDuo ? '#FEE500' : colorA}
                      strokeWidth={isHighlighted ? strokeW : 0.8}
                      strokeOpacity={isHighlighted ? Math.max(0.28, 0.25 + strength * 0.75) : 0.05}
                      strokeLinecap="round"
                      style={
                        isHighlighted && isTopDuo
                          ? { filter: 'drop-shadow(0 0 8px rgba(254,229,0,0.75))' }
                          : undefined
                      }
                    />
                  );
                })}

                {/* Center Badge */}
                <g>
                  <circle cx={cx} cy={cy} r="36" fill="#090c17" stroke="rgba(254,229,0,0.35)" strokeWidth="1.5" />
                  <text x={cx} y={cy - 4} textAnchor="middle" fill="#FEE500" fontSize="11" fontWeight="900">
                    무주팸
                  </text>
                  <text x={cx} y={cy + 12} textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono">
                    11 NODES
                  </text>
                </g>

                {/* Member Nodes */}
                {members.map((m) => {
                  const pos = nodePos[m.id];
                  const p = MEMBER_PROFILES[m.id];
                  const isSel = selectedId === m.id;
                  const nodeR = 19 + (m.count2026 / 828) * 11;
                  return (
                    <g
                      key={m.id}
                      onClick={() => setSelectedId((prev) => (prev === m.id ? null : m.id))}
                      className="cursor-pointer"
                    >
                      {isSel && (
                        <circle
                          cx={pos.x}
                          cy={pos.y}
                          r={nodeR + 8}
                          fill="none"
                          stroke={p.color}
                          strokeWidth="2"
                          strokeOpacity="0.7"
                        />
                      )}
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={nodeR}
                        fill="#0e1324"
                        stroke={p.color}
                        strokeWidth={isSel ? 3 : 2}
                        style={isSel ? { filter: `drop-shadow(0 0 12px ${p.color})` } : undefined}
                      />
                      <text x={pos.x} y={pos.y - 1} textAnchor="middle" fontSize="13">
                        {p.emoji}
                      </text>
                      <text
                        x={pos.x}
                        y={pos.y + 13}
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="9.5"
                        fontWeight="800"
                      >
                        {p.shortName}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </motion.div>

          {/* Right Panel: Selected Node Chemistry + Top 5 Overall Pairs */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Selected Partner Breakdown */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-white/12 bg-[#0b0f1d]/85 p-5 sm:p-6 backdrop-blur-xl"
            >
              <div className="flex items-center gap-2 text-xs font-black text-[#FEE500] mb-3">
                <HeartHandshake className="h-4 w-4" />
                {selectedId
                  ? `${MEMBER_PROFILES[selectedId].emoji} ${MEMBER_PROFILES[selectedId].name}의 영혼의 단짝 TOP 4`
                  : '2026 전체 영혼의 단짝 TOP 5'}
              </div>

              {selectedId ? (
                <div className="space-y-2.5">
                  {selectedPartners.map((sp, i) => {
                    const partner = MEMBER_PROFILES[sp.partnerId];
                    const pct = (sp.count / (selectedPartners[0]?.count || 1)) * 100;
                    return (
                      <div key={sp.partnerId} className="rounded-xl bg-white/5 p-3">
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span className="text-white">
                            #{i + 1} {partner.emoji} {partner.name}
                          </span>
                          <span className="font-mono-num" style={{ color: partner.color }}>
                            {sp.count}회 티키타카
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${pct}%`, backgroundColor: partner.color }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-2">
                  {pairs.slice(0, 5).map((pair, i) => {
                    const a = MEMBER_PROFILES[pair.a];
                    const b = MEMBER_PROFILES[pair.b];
                    return (
                      <div
                        key={`${pair.a}-${pair.b}`}
                        className="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5 text-xs"
                      >
                        <span className="font-extrabold text-white">
                          #{i + 1} {a.emoji} {a.shortName} ↔ {b.emoji} {b.shortName}
                        </span>
                        <span className="font-mono-num font-black text-[#FEE500]">{pair.count}회</span>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Crown Duo Callout */}
              <div className="mt-4 rounded-2xl border border-[#FEE500]/30 bg-[#FEE500]/10 p-3.5">
                <div className="text-[11px] font-black text-[#FEE500]">👑 2026 압도적 1위 케미 듀오</div>
                <div className="mt-1 text-sm font-black text-white">
                  이민영 ↔ 한진성 · <span className="font-mono-num text-[#FEE500]">230회</span>
                </div>
                <p className="mt-0.5 text-xs text-slate-300">
                  2위 페어(진성↔강욱 58회)의 4배! 주식 둠스데이·AI 바이브코딩·토스 양말·판교 집사까지 2026년의 모든 서사를 함께 썼다.
                </p>
              </div>
            </motion.div>

            {/* 6-Topic Dominance Matrix */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-white/12 bg-[#0b0f1d]/85 p-5 sm:p-6 backdrop-blur-xl"
            >
              <h3 className="text-base font-black text-white">주제별 지배자 레이더</h3>
              <p className="text-xs text-slate-400 mt-0.5">주제를 클릭해 각 분야 최강 수다쟁이를 확인하세요</p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {TOPIC_META.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setActiveTopic(t.key)}
                    className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                      activeTopic === t.key ? 'text-black' : 'bg-white/5 text-slate-300 hover:bg-white/12'
                    }`}
                    style={activeTopic === t.key ? { backgroundColor: t.color } : undefined}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="mt-4 space-y-2">
                {topicLeaders.map((tl, idx) => {
                  const p = MEMBER_PROFILES[tl.id];
                  return (
                    <div key={tl.id} className="flex items-center gap-2.5">
                      <span className="font-mono-num w-4 text-[11px] font-black text-slate-500">{idx + 1}</span>
                      <span className="w-20 text-xs font-bold text-slate-200">
                        {p.emoji} {p.shortName}
                      </span>
                      <div className="flex-1 h-4 rounded-md bg-white/5 overflow-hidden">
                        <div
                          className="h-full rounded-md transition-all duration-400"
                          style={{
                            width: `${Math.max(5, (tl.hits / maxTopicHits) * 100)}%`,
                            backgroundColor: activeTopicInfo.color,
                          }}
                        />
                      </div>
                      <span className="font-mono-num w-10 text-right text-xs font-black text-white">
                        {tl.hits}회
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
