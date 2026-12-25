import { useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Zap, Eye, EyeOff, Trophy, Sparkles } from 'lucide-react';
import rawStats from '../data/rawStats.json';
import { MEMBER_PROFILES } from '../data/editorialData';

interface SpeechLabSectionProps {
  onTriggerGry: () => void;
}

const SWEAR_EVIDENCE = [
  {
    senderId: 'minyoung',
    date: '01.23 23:11',
    mild: '진짜 개부럽다 / ** / **!!!! / 나는!!! / 개**들 ㅠ',
    raw: '진짜 개브럽다 / 시발 / 시발!!!! / 나는!!! / 개샛ㅅㄱ긱들 ㅠ',
    tag: '진주 전야제 부러움 폭발',
  },
  {
    senderId: 'minyoung',
    date: '01.27 09:22',
    mild: '돈 ** 어케 벌지 / 근로소득 아무리 벌어도 부족하네 ****',
    raw: '돈 ㅅㅂ 어케벙지 / 근로소득 아무리 벌어도 부족하네 ㅅㅂㅅㅂ',
    tag: '근로소득 현타',
  },
  {
    senderId: 'jinsung',
    date: '08.18 19:24',
    mild: '레스고 ** ** (만장일치 통과 환호)',
    raw: '레스고 뿨킹 비치',
    tag: '글로벌 품격 욕설',
  },
  {
    senderId: 'younghoon',
    date: '08.18 22:59',
    mild: '팁? 나 방금 머릿속으로 아 ** 내 자리에 민영이형 어떻게 못 앉히나 했는데',
    raw: '팁? 나 방금 머릿속으로 아 시바 내자리에 민영이형 어떻게 못앉히나 했는데',
    tag: '하닉망 동지의 절규',
  },
  {
    senderId: 'nakkyung',
    date: '01.23 23:07',
    mild: '개부럽다 ***.. / 죠졌다 아맥 없는데 ㄱㄹㅇ / ** 설렌다',
    raw: '개부럽다 시부럴.. / 죠졋다 아맥 없는데 ㄱㄹㅇ / 젼나 설렌다',
    tag: '구수한 경상도 사투리 3종',
  },
  {
    senderId: 'minyoung',
    date: '10.08 15:14',
    mild: '토스 ** **해봤자 추가수당 찔끔인데 ㅜ ㄱㄹㅇ',
    raw: '토스 ㅅㅂ 지랄해봤자 추가수당 찔끔린디 ㅜ ㄱㄹㅇ',
    tag: '삼전 7.5억 뉴스 충격',
  },
];

type GuinnessTab = 'starter' | 'burst' | 'laugh' | 'photo' | 'reply' | 'mention' | 'night' | 'length';

const GUINNESS_TABS: { id: GuinnessTab; label: string; emoji: string; unit: string; subtitle: string }[] = [
  { id: 'starter', label: '불씨 지피기', emoji: '🔥', unit: '회', subtitle: '6시간 이상 침묵을 깨고 먼저 대화를 연 횟수' },
  { id: 'mention', label: '언급 1위', emoji: '📣', unit: '회', subtitle: '다른 멤버들이 본인의 이름/별명을 부른 횟수' },
  { id: 'laugh', label: '웃음 비율', emoji: '🤣', unit: '%', subtitle: '전체 발화 중 웃음(ㅋㅋ/ㅎㅎ)이 포함된 비율' },
  { id: 'burst', label: '연타 기관총', emoji: '🔫', unit: '연타', subtitle: '한 번 입 열면 평균 몇 마디를 연속 전송하는가' },
  { id: 'photo', label: '포토그래퍼', emoji: '📸', unit: '장', subtitle: '2026년 방에 공유한 총 사진 장수' },
  { id: 'night', label: '새벽 올빼미', emoji: '🦉', unit: '건', subtitle: '새벽 00:00 ~ 05:59 야행성 발화량' },
  { id: 'length', label: '장문 장인', emoji: '📝', unit: '자', subtitle: '메시지 1건당 평균 글자 수' },
  { id: 'reply', label: '답장속도 팩트체크', emoji: '⏱️', unit: '초', subtitle: '[답장왕] 윤호영의 진실! (중앙 답장시간, 낮을수록 빠름)' },
];

export function SpeechLabSection({ onTriggerGry }: SpeechLabSectionProps) {
  const [gryMode, setGryMode] = useState<'count' | 'rate'>('rate');
  const [rawMode, setRawMode] = useState(false);
  const [gTab, setGTab] = useState<GuinnessTab>('starter');

  const members = rawStats.members;

  const grySorted = [...members].sort((a, b) =>
    gryMode === 'count' ? b.gryCount - a.gryCount : b.gryRate - a.gryRate
  );
  const maxGryVal = gryMode === 'count' ? grySorted[0].gryCount : grySorted[0].gryRate;

  const swearSorted = [...members].sort((a, b) => b.swearCount - a.swearCount);
  const cleanMembers = members.filter((m) => m.swearCount === 0);

  const getGuinnessRows = () => {
    const mapped = members.map((m) => {
      let value = 0;
      let extra = '';
      if (gTab === 'starter') {
        value = m.convStarters;
        extra = `종결 ${m.convKillers}회`;
      } else if (gTab === 'mention') {
        value = m.mentionedByOthers;
        extra = m.id === 'jaewoo' ? '천룡인 화제성 압도적 1위!' : `발화 ${m.count2026}건`;
      } else if (gTab === 'laugh') {
        value = m.laughRate;
        extra = `최장 ${m.maxLaughLen}연타 ㅋ`;
      } else if (gTab === 'burst') {
        value = m.burstAvg;
        extra = `최대 ${m.maxBurst}연타`;
      } else if (gTab === 'photo') {
        value = m.photoItems;
        extra = `총 ${m.activeDays}일 출석`;
      } else if (gTab === 'night') {
        value = m.nightMsgs;
        extra = m.id === 'minyoung' ? '방 전체 새벽의 52%!' : `피크 ${m.peakHour}시`;
      } else if (gTab === 'length') {
        value = m.avgLen;
        extra = `총 ${m.chars.toLocaleString()}자`;
      } else if (gTab === 'reply') {
        value = m.medianReplySec;
        extra = m.id === 'hoyoung' ? '⚠️ 닉네임 압수 위기!' : m.medianReplySec <= 60 ? '빛의 속도 1분컷' : '여유파';
      }
      return { id: m.id, value, extra };
    });

    if (gTab === 'reply') {
      return mapped.sort((a, b) => b.value - a.value); // slowest at top for comedic effect, or let's sort fastest first? Wait — let's sort fastest first & highlight 호영!
    }
    return mapped.sort((a, b) => b.value - a.value);
  };

  const activeGTab = GUINNESS_TABS.find((t) => t.id === gTab)!;
  const gRows = getGuinnessRows();
  const maxGVal = Math.max(1, ...gRows.map((r) => r.value));

  return (
    <section id="speech" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00F5A0]/30 bg-[#00F5A0]/10 px-3.5 py-1 text-xs font-extrabold text-[#00F5A0]">
            <Zap className="h-3.5 w-3.5" />
            CHAPTER 03 · LINGUISTIC FORENSICS
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-white">
            <span className="text-[#00F5A0]">ㄱㄹㅇ</span> 생태학 · <span className="text-[#FF4D6D]">욕설 청문회</span> · 발화 기네스
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-400">
            누가 제일 많이 욕했는지, 누가 ㄱㄹㅇ 중독자인지, 그리고 `[답장왕]` 윤호영은 진짜 답장왕인지 3,073건 전수 조사로 팩트체크했습니다.
          </p>
        </motion.div>

        {/* Grid: Part A (ㄱㄹㅇ Ecology) + Part B (Profanity Court) */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* PART A: ㄱㄹㅇ Ecology */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-[#00F5A0]/25 bg-[#091418]/85 p-5 sm:p-7 backdrop-blur-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-black tracking-wider text-[#00F5A0] uppercase">
                    RELIGION OF MUJU FAM
                  </span>
                  <h3 className="mt-1 text-2xl font-black text-white">
                    ㄱㄹㅇ 생태학 연구소
                  </h3>
                </div>
                <button
                  onClick={onTriggerGry}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#00F5A0] px-3.5 py-2 text-xs font-black text-black shadow-[0_0_20px_rgba(0,245,160,0.4)] hover:brightness-110 active:scale-95 cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  ㄱㄹㅇ 폭우!
                </button>
              </div>

              {/* Key Facts strip */}
              <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-[#00F5A0]/20 bg-black/35 p-3 text-center">
                <div>
                  <div className="font-mono-num text-lg sm:text-xl font-black text-[#00F5A0]">543회</div>
                  <div className="text-[10px] text-slate-400">2026 총 출현</div>
                </div>
                <div>
                  <div className="font-mono-num text-lg sm:text-xl font-black text-[#FEE500]">98.3%</div>
                  <div className="text-[10px] text-slate-400">문장 끝 마침표 용법</div>
                </div>
                <div>
                  <div className="font-mono-num text-lg sm:text-xl font-black text-white">124건</div>
                  <div className="text-[10px] text-slate-400">단독 ㄱㄹㅇ 발사</div>
                </div>
              </div>

              {/* Mode Switcher */}
              <div className="mt-5 flex rounded-xl bg-white/5 p-1">
                <button
                  onClick={() => setGryMode('rate')}
                  className={`flex-1 rounded-lg py-2 text-xs font-black transition cursor-pointer ${
                    gryMode === 'rate' ? 'bg-[#00F5A0] text-black' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  🧬 중독 밀도 순 (100마디당 %)
                </button>
                <button
                  onClick={() => setGryMode('count')}
                  className={`flex-1 rounded-lg py-2 text-xs font-black transition cursor-pointer ${
                    gryMode === 'count' ? 'bg-[#00F5A0] text-black' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  🔥 총량 순 (횟수)
                </button>
              </div>

              {/* Leaderboard Bars */}
              <div className="mt-4 space-y-2">
                {grySorted.map((m, idx) => {
                  const p = MEMBER_PROFILES[m.id];
                  const val = gryMode === 'count' ? m.gryCount : m.gryRate;
                  const pct = (val / maxGryVal) * 100;
                  return (
                    <div key={m.id} className="flex items-center gap-2.5">
                      <span className="font-mono-num w-5 text-xs font-black text-slate-500">{idx + 1}</span>
                      <span className="w-20 truncate text-xs font-bold text-slate-200">
                        {p.emoji} {p.shortName}
                      </span>
                      <div className="flex-1 h-5 rounded-lg bg-white/5 overflow-hidden relative">
                        <motion.div
                          layout
                          initial={{ width: 0 }}
                          whileInView={{ width: `${Math.max(val > 0 ? 4 : 0, pct)}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5 }}
                          className="h-full rounded-lg"
                          style={{
                            background:
                              idx === 0
                                ? 'linear-gradient(90deg, #00F5A0, #00E5FF)'
                                : m.gryCount === 0
                                  ? 'transparent'
                                  : `linear-gradient(90deg, ${p.color}88, ${p.color})`,
                          }}
                        />
                        {m.gryCount === 0 && (
                          <span className="absolute inset-y-0 left-2 flex items-center text-[10px] font-bold text-sky-300">
                            🌿 무공해 청정구역 (0회!)
                          </span>
                        )}
                      </div>
                      <span className="font-mono-num w-14 text-right text-xs font-black text-white">
                        {gryMode === 'count' ? `${m.gryCount}회` : `${m.gryRate}%`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Variant Taxonomy */}
            <div className="mt-6 border-t border-white/10 pt-4">
              <div className="text-[11px] font-bold text-slate-400 mb-2">
                2026 ㄱㄹㅇ 변종 도감 (개인 고유 방언 주의)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {rawStats.gryVariants.map((v) => (
                  <span
                    key={v.variant}
                    className="inline-flex items-center gap-1 rounded-full border border-[#00F5A0]/25 bg-[#00F5A0]/10 px-2.5 py-1 text-xs font-bold text-[#00F5A0]"
                  >
                    <span>{v.variant}</span>
                    <span className="font-mono-num text-[10px] text-white/80">{v.count}</span>
                  </span>
                ))}
              </div>
              <p className="mt-2 text-[11px] text-slate-400">
                * <strong className="text-rose-300">ㄱㄹ용(9)</strong>은 한진성 애교체, <strong className="text-cyan-300">ㄱㄹ여(8)</strong>는 최낙경 사투리체!
              </p>
            </div>
          </motion.div>

          {/* PART B: 2026 Profanity & Spicy Court */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-[#FF4D6D]/25 bg-[#190a10]/85 p-5 sm:p-7 backdrop-blur-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-black tracking-wider text-[#FF4D6D] uppercase">
                    SPICY SPEECH AUDIT · VERIFIED
                  </span>
                  <h3 className="mt-1 text-2xl font-black text-white flex items-center gap-2">
                    <Flame className="h-6 w-6 text-[#FF4D6D]" />
                    2026 욕설·매운맛 청문회
                  </h3>
                </div>
                <button
                  onClick={() => setRawMode((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-black transition cursor-pointer ${
                    rawMode
                      ? 'border-[#FF4D6D] bg-[#FF4D6D] text-white shadow-[0_0_20px_rgba(255,77,109,0.5)]'
                      : 'border-white/15 bg-white/8 text-slate-200 hover:bg-white/15'
                  }`}
                >
                  {rawMode ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  {rawMode ? '날것 원문 ON 🔥' : '순한맛 필터 ON 🌶️'}
                </button>
              </div>

              {/* Headline Callout */}
              <div className="mt-4 rounded-2xl border border-[#FF4D6D]/30 bg-black/40 p-3.5 flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-[#FF4D6D]">🏆 부동의 1위 · 과반 독식!</div>
                  <div className="text-sm sm:text-base font-black text-white mt-0.5">
                    이민영 36건 = 방 전체 욕설(67건)의 <span className="text-[#FEE500] font-mono-num">53.7%</span>
                  </div>
                </div>
                <div className="font-mono-num text-3xl font-black text-[#FF4D6D] shrink-0">4.35%</div>
              </div>

              {/* Profanity Bars */}
              <div className="mt-4 space-y-2">
                {swearSorted
                  .filter((m) => m.swearCount > 0)
                  .map((m, idx) => {
                    const p = MEMBER_PROFILES[m.id];
                    const pct = (m.swearCount / 36) * 100;
                    return (
                      <div key={m.id} className="flex items-center gap-2.5">
                        <span className="font-mono-num w-5 text-xs font-black text-slate-500">{idx + 1}</span>
                        <span className="w-20 truncate text-xs font-bold text-slate-200">
                          {p.emoji} {p.shortName}
                        </span>
                        <div className="flex-1 h-5 rounded-lg bg-white/5 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${Math.max(5, pct)}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="h-full rounded-lg bg-gradient-to-r from-[#FF4D6D] to-[#FF8A00]"
                          />
                        </div>
                        <span className="font-mono-num w-24 text-right text-xs font-black text-white">
                          {m.swearCount}건{' '}
                          <span className="text-[10px] font-normal text-slate-400">({m.swearRate}%)</span>
                        </span>
                      </div>
                    );
                  })}
              </div>

              {/* Clean Hall of Fame */}
              <div className="mt-4 rounded-xl border border-sky-400/25 bg-sky-500/10 p-3">
                <div className="text-[11px] font-black text-sky-300">
                  🕊️ 청정 무공해 4인방 (엄격 욕설 0건! 오탐 ‘비치된건가’ 완전 배제)
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {cleanMembers.map((m) => {
                    const p = MEMBER_PROFILES[m.id];
                    return (
                      <span
                        key={m.id}
                        className="rounded-full border border-sky-300/30 bg-sky-400/10 px-2.5 py-0.5 text-xs font-bold text-white"
                      >
                        {p.emoji} {p.name} (0건)
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Evidence Locker */}
            <div className="mt-5 border-t border-white/10 pt-4">
              <div className="text-[11px] font-bold text-slate-400 mb-2">
                ⚖️ 청문회 핵심 증거 자료 (상단 토글로 날것 원문 전환 가능)
              </div>
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {SWEAR_EVIDENCE.map((ev, i) => {
                  const p = MEMBER_PROFILES[ev.senderId];
                  return (
                    <div key={i} className="rounded-xl border border-white/8 bg-black/35 px-3 py-2">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-black" style={{ color: p.color }}>
                          {p.emoji} {p.name} · {ev.tag}
                        </span>
                        <span className="font-mono-num text-slate-500">{ev.date}</span>
                      </div>
                      <div className="mt-1 text-xs font-medium text-slate-200">
                        “{rawMode ? ev.raw : ev.mild}”
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* PART C: 8-Category Speech Guinness Book */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 rounded-3xl border border-white/12 bg-[#0b0f1d]/85 p-5 sm:p-7 backdrop-blur-xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-black text-[#FEE500]">
                <Trophy className="h-4 w-4" />
                SPEECH BEHAVIOR GUINNESS BOOK
              </div>
              <h3 className="mt-1 text-2xl font-black text-white">발화 습관 8대 부문 기네스북</h3>
            </div>
            <div className="text-xs font-semibold text-slate-400">{activeGTab.subtitle}</div>
          </div>

          {/* 8 Tabs */}
          <div className="mt-5 flex flex-wrap gap-2">
            {GUINNESS_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setGTab(tab.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition cursor-pointer ${
                  gTab === tab.id
                    ? 'bg-[#FEE500] text-black shadow-[0_0_20px_rgba(254,229,0,0.35)]'
                    : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/12 hover:text-white'
                }`}
              >
                {tab.emoji} {tab.label}
              </button>
            ))}
          </div>

          {/* Reply Speed Fact-check special alert */}
          {gTab === 'reply' && (
            <div className="mt-4 rounded-2xl border border-amber-400/35 bg-amber-500/10 p-3.5 text-xs sm:text-sm text-amber-200">
              ⚠️ <strong>긴급 팩트체크:</strong> 닉네임이 <code className="rounded bg-black/40 px-1.5 py-0.5 text-[#FEE500]">[답장왕] 윤호영</code>이지만
              실제 2026년 중앙 답장 시간은 <strong>180초(3분)</strong>로 11명 중 9위! (민영·진성·자헌·강욱·재우·영훈·용덕 7인이 공동 60초 1위. 420초 오수식이 여유 만점 1위!)
            </div>
          )}

          {/* Animated Leaderboard Grid */}
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {gRows.map((row, idx) => {
              const p = MEMBER_PROFILES[row.id];
              const pct = (row.value / maxGVal) * 100;
              return (
                <motion.div
                  layout
                  key={`${gTab}-${row.id}`}
                  className={`rounded-2xl border p-3.5 transition ${
                    idx === 0
                      ? 'border-[#FEE500]/50 bg-[#FEE500]/10 shadow-[0_0_25px_rgba(254,229,0,0.12)]'
                      : 'border-white/8 bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-lg font-mono-num text-xs font-black ${
                          idx === 0
                            ? 'bg-[#FEE500] text-black'
                            : idx === 1
                              ? 'bg-slate-300 text-black'
                              : idx === 2
                                ? 'bg-amber-600 text-white'
                                : 'bg-white/10 text-slate-400'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="text-sm font-black text-white">
                        {p.emoji} {p.name}
                      </span>
                    </div>
                    <span className="font-mono-num text-sm font-black" style={{ color: p.color }}>
                      {row.value}
                      {activeGTab.unit}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(4, pct)}%`, backgroundColor: p.color }}
                    />
                  </div>
                  <div className="mt-1.5 text-[11px] text-slate-400">{row.extra}</div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
