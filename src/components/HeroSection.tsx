import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, ChevronDown, Sparkles, Flame, MessageCircle, Snowflake, Zap } from 'lucide-react';
import rawStats from '../data/rawStats.json';

interface HeroSectionProps {
  onOpenStory: () => void;
  onTriggerGry: () => void;
}

const MARQUEE_CHIPS = [
  'ㄱㄹㅇ 543회 역대최고 17.67%',
  '❄️ 11월 대화 0건 · 50일 빙하기',
  '🧦 9/11 토스 본진 양말 보따리 사건',
  '🎯 "하늘나라나 먼저 가고~ ㄱㄹㅇ"',
  '💒 1월 낙경 × 6월 재우 품절남 등극',
  '📉 코스피 둠스데이 19분 컷 대참사',
  '🤖 코딩 못하는데 AI파트 100억 할당',
  '🚗 무주→판교 6시간 반 폭우 운전 후 교회',
  '💡 "효자헷징ㄷㄷ" · "빤쓰라도 팔걸"',
  '🏠 판교 민햄 하우스 대관 & 발베니',
  '🏆 데블스플랜 판교 1등 오수식',
  '☀️ 진태양 연 11마디 · ㄱㄹㅇ 0% 청정수',
];

function AnimatedNumber({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const stepTime = 16;
    const steps = Math.ceil(duration / stepTime);
    const inc = target / steps;
    const timer = setInterval(() => {
      start += inc;
      if (start >= target) {
        setVal(target);
        clearInterval(timer);
      } else {
        setVal(Math.floor(start));
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [target]);
  return (
    <span className="font-mono-num">
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

export function HeroSection({ onOpenStory, onTriggerGry }: HeroSectionProps) {
  const [chatStep, setChatStep] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setChatStep(1), 350),
      setTimeout(() => setChatStep(2), 1050),
      setTimeout(() => setChatStep(3), 1550),
      setTimeout(() => setChatStep(4), 2050),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const meta = rawStats.meta;

  return (
    <section id="top" className="relative z-10 min-h-screen pt-24 pb-16 sm:pt-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Top Meta Pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-2 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FEE500]/30 bg-[#FEE500]/10 px-3.5 py-1.5 text-[11px] sm:text-xs font-bold tracking-wide text-[#FEE500]">
            <span className="h-2 w-2 rounded-full bg-[#FEE500] animate-pulse shrink-0" />
            OFFICIAL 2026 ARCHIVE · 무주팸 11인 결산
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-mono-num text-slate-300">
            2026.01.01 — 2026.12.25 22:15
          </span>
        </motion.div>

        {/* Main Hero Grid: Left Giant Typography + Right Origin Kakao Replay */}
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-12">
          {/* Left Headline */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
            >
              <p className="text-sm font-bold tracking-[0.22em] text-[#00E5FF] uppercase mb-3">
                MUJU FAM // 10TH ANNIVERSARY EDITION
              </p>
              <h1 className="font-display text-5xl sm:text-7xl xl:text-[5.25rem] leading-[1.03] tracking-tight text-white">
                톡으로 꽉 채운
                <br />
                <span className="bg-gradient-to-r from-[#FEE500] via-[#FF8A00] to-[#FF4D6D] bg-clip-text text-transparent">
                  무주팸 2026
                </span>
                <span className="ml-2 inline-block rounded-2xl border border-[#FEE500]/40 bg-[#FEE500]/15 px-3 py-1 align-middle text-2xl sm:text-4xl text-[#FEE500] rotate-[-3deg]">
                  ㄱㄹㅇ
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25 }}
              className="mt-6 max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed text-slate-300"
            >
              두 번의 결혼식, 무주 10주년 홈커밍, 코스피 둠스데이와 AI 100억 바이브코딩,
              토스 본진 양말 보따리, <span className="text-[#38BDF8] font-bold">7년 최초 11월 0건 빙하기</span>,
              그리고 판교 민햄 하우스 대관까지. <br className="hidden sm:block" />
              <strong className="text-white">3,073건의 실제 대화</strong>를 샅샅이 해부한
              카카오톡 기본 리캡 압살용 초정밀 결산 리포트.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.35 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
            >
              <button
                onClick={onOpenStory}
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-2xl bg-[#FEE500] px-7 py-4 text-sm sm:text-base font-black text-black shadow-[0_0_40px_rgba(254,229,0,0.4)] transition-all hover:scale-[1.03] hover:shadow-[0_0_55px_rgba(254,229,0,0.65)] active:scale-95 cursor-pointer"
              >
                <Play className="h-5 w-5 fill-black transition-transform group-hover:scale-110" />
                <span>WRAPPED 스토리 모드로 보기</span>
                <span className="rounded-md bg-black/15 px-2 py-0.5 text-[11px] font-mono-num">
                  10 SLIDES
                </span>
              </button>

              <button
                onClick={onTriggerGry}
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-sm sm:text-base font-bold text-white backdrop-blur-md transition-all hover:border-[#00E5FF]/60 hover:bg-[#00E5FF]/15 hover:text-[#00E5FF] active:scale-95 cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-[#00E5FF]" />
                <span>ㄱㄹㅇ 폭우 발사 🌧️</span>
              </button>
            </motion.div>
          </div>

          {/* Right: Origin Story Live KakaoTalk Replay */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl border border-white/15 bg-gradient-to-b from-[#131829]/95 to-[#0b0e1a]/95 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl">
              {/* Glow behind phone */}
              <div className="pointer-events-none absolute -inset-1 -z-10 rounded-3xl bg-gradient-to-tr from-[#FEE500]/25 via-[#FF4D6D]/20 to-[#00E5FF]/25 blur-xl" />

              {/* Fake KakaoTalk Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FEE500]/20 text-base font-black text-[#FEE500]">
                    💬
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-extrabold text-white">
                      <span>무주팸</span>
                      <span className="text-xs font-mono-num text-slate-400">11</span>
                    </div>
                    <div className="text-[11px] text-[#00F5A0] font-semibold">
                      ● 2026년 12월 25일 · 사건의 발단
                    </div>
                  </div>
                </div>
                <span className="rounded-lg bg-white/8 px-2 py-1 text-[10px] font-mono-num text-slate-300">
                  REAL LOG
                </span>
              </div>

              {/* Animated Messages */}
              <div className="mt-4 space-y-3 min-h-[210px]">
                <div className="text-center">
                  <span className="inline-block rounded-full bg-white/8 px-3 py-0.5 text-[10px] text-slate-400">
                    2026년 12월 25일 금요일
                  </span>
                </div>

                {chatStep >= 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-start gap-2.5"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-rose-500/20 text-xs font-black text-rose-300 border border-rose-400/30">
                      진성
                    </div>
                    <div>
                      <div className="text-[11px] font-bold text-slate-400 mb-1">한진성12</div>
                      <div className="flex items-end gap-1.5">
                        <div className="kakao-bubble-white px-3.5 py-2 text-xs sm:text-sm font-bold shadow">
                          <span className="block text-[10px] font-semibold text-slate-500 mb-0.5">
                            [카카오톡 연말결산 공유]
                          </span>
                          톡으로 꽉 채운 우리의 2026년
                        </div>
                        <span className="text-[10px] text-slate-500 font-mono-num">21:55</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {chatStep >= 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex flex-col items-end gap-1.5 pt-1"
                  >
                    <div className="text-[11px] font-bold text-[#FEE500]">Minyoung Lee (Carl)</div>
                    <div className="flex items-end gap-1.5">
                      <span className="text-[10px] text-slate-500 font-mono-num">22:14</span>
                      <div className="kakao-bubble-yellow px-3.5 py-2 text-xs sm:text-sm font-extrabold shadow">
                        아 이거
                      </div>
                    </div>
                  </motion.div>
                )}

                {chatStep >= 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex justify-end"
                  >
                    <div className="flex items-end gap-1.5">
                      <span className="text-[10px] text-slate-500 font-mono-num">22:14</span>
                      <div className="kakao-bubble-yellow px-3.5 py-2 text-xs sm:text-sm font-extrabold shadow">
                        또 내 주특기 꺼내야되나
                      </div>
                    </div>
                  </motion.div>
                )}

                {chatStep >= 4 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex justify-end"
                  >
                    <div className="flex items-end gap-1.5">
                      <span className="text-[10px] text-slate-500 font-mono-num">22:14</span>
                      <div className="kakao-bubble-yellow px-4 py-2 text-sm font-black shadow-[0_0_24px_rgba(254,229,0,0.45)]">
                        ㄱㄹㅇ
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Footer Stamp */}
              <div className="mt-4 flex items-center justify-between rounded-xl border border-[#FEE500]/25 bg-[#FEE500]/8 px-3.5 py-2.5 text-[11px]">
                <span className="text-slate-300">
                  <strong className="text-[#FEE500]">1분 뒤 (22:15)</strong> 52,844줄 대화 내보내기 완료
                </span>
                <span className="font-mono-num font-bold text-[#00F5A0]">DEPLOYED ✓</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4 Monumental Hero KPI Bento Cards */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-12 grid grid-cols-2 gap-3.5 lg:grid-cols-4"
        >
          <div className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md transition hover:border-[#FEE500]/40 hover:bg-white/[0.06]">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <span>2026 총 대화량</span>
              <MessageCircle className="h-4 w-4 text-[#FEE500]" />
            </div>
            <div className="mt-2 text-3xl sm:text-4xl font-black text-white">
              <AnimatedNumber target={meta.totalMessages2026} />
              <span className="ml-1 text-base font-bold text-[#FEE500]">건</span>
            </div>
            <div className="mt-1.5 text-xs text-slate-400">
              7년 통산 <span className="text-white font-mono-num font-bold">{meta.totalMessagesAllTime.toLocaleString()}</span>건 돌파!
            </div>
          </div>

          <div className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md transition hover:border-[#00F5A0]/40 hover:bg-white/[0.06]">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <span>ㄱㄹㅇ 역대 최고치</span>
              <Zap className="h-4 w-4 text-[#00F5A0]" />
            </div>
            <div className="mt-2 text-3xl sm:text-4xl font-black text-[#00F5A0]">
              <AnimatedNumber target={meta.totalGry2026} />
              <span className="ml-1 text-base font-bold text-white">회</span>
            </div>
            <div className="mt-1.5 text-xs text-slate-400">
              전체 대비 <span className="text-[#00F5A0] font-mono-num font-bold">{meta.gryRate2026}%</span> (5.7마디당 1회)
            </div>
          </div>

          <div className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md transition hover:border-[#38BDF8]/40 hover:bg-white/[0.06]">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <span>11월 대멸종 빙하기</span>
              <Snowflake className="h-4 w-4 text-[#38BDF8]" />
            </div>
            <div className="mt-2 text-3xl sm:text-4xl font-black text-[#38BDF8]">
              <AnimatedNumber target={50} suffix="일" />
            </div>
            <div className="mt-1.5 text-xs text-slate-400">
              11월 <span className="text-[#38BDF8] font-mono-num font-bold">0건</span> · 7년 83개월 최초!
            </div>
          </div>

          <div className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md transition hover:border-[#FF4D6D]/40 hover:bg-white/[0.06]">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <span>웃음 & 매운맛 지수</span>
              <Flame className="h-4 w-4 text-[#FF4D6D]" />
            </div>
            <div className="mt-2 text-3xl sm:text-4xl font-black text-[#FF4D6D]">
              <AnimatedNumber target={meta.totalLaughChars2026} />
              <span className="ml-1 text-base font-bold text-white">ㅋ</span>
            </div>
            <div className="mt-1.5 text-xs text-slate-400">
              사진 <span className="text-white font-mono-num font-bold">{meta.totalPhotos2026}장</span> · 검증 욕설 <span className="text-[#FF4D6D] font-mono-num font-bold">{meta.totalSwears2026}건</span>
            </div>
          </div>
        </motion.div>

        {/* Kinetic Ticker Marquee */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] py-3">
          <div className="animate-marquee flex items-center gap-4">
            {[...MARQUEE_CHIPS, ...MARQUEE_CHIPS].map((chip, idx) => (
              <span
                key={idx}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-bold text-slate-200"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-10 flex justify-center">
          <a
            href="#timeline"
            className="flex flex-col items-center gap-1 text-xs font-semibold text-slate-400 hover:text-[#FEE500] transition"
          >
            <span>아래로 스크롤하여 전체 아카이브 탐험</span>
            <ChevronDown className="h-5 w-5 animate-bounce text-[#FEE500]" />
          </a>
        </div>
      </div>
    </section>
  );
}
