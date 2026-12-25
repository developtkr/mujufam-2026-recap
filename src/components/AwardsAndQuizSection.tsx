import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, HelpCircle, CheckCircle2, XCircle, RotateCcw, Sparkles, Compass } from 'lucide-react';
import confetti from 'canvas-confetti';
import { AWARDS_2026, QUIZ_QUESTIONS, PREDICTIONS_2027, MEMBER_PROFILES } from '../data/editorialData';

interface AwardsAndQuizSectionProps {
  onOpenStory: () => void;
  onTriggerGry: () => void;
}

export function AwardsAndQuizSection({ onOpenStory, onTriggerGry }: AwardsAndQuizSectionProps) {
  // Awards reveal state
  const [revealed, setRevealed] = useState<Record<string, boolean>>({ mvp: true });

  // Quiz state
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const revealAward = (id: string) => {
    if (!revealed[id]) {
      setRevealed((prev) => ({ ...prev, [id]: true }));
      confetti({
        particleCount: 35,
        spread: 55,
        origin: { y: 0.7 },
        colors: ['#FEE500', '#00E5FF', '#FF4D6D', '#00F5A0'],
      });
    }
  };

  const revealAll = () => {
    const all: Record<string, boolean> = {};
    AWARDS_2026.forEach((a) => (all[a.id] = true));
    setRevealed(all);
    confetti({
      particleCount: 110,
      spread: 85,
      origin: { y: 0.6 },
      colors: ['#FEE500', '#00E5FF', '#FF4D6D', '#00F5A0', '#A855F7'],
    });
  };

  const currentQ = QUIZ_QUESTIONS[qIdx];

  const handleAnswer = (optId: string) => {
    if (picked) return;
    setPicked(optId);
    if (optId === currentQ.correctId) {
      setScore((s) => s + 1);
    }
  };

  const handleNextQ = () => {
    if (qIdx + 1 >= QUIZ_QUESTIONS.length) {
      setFinished(true);
      confetti({
        particleCount: 95,
        spread: 80,
        origin: { y: 0.65 },
        colors: ['#FEE500', '#FF4D6D', '#00F5A0', '#00E5FF'],
      });
    } else {
      setQIdx((i) => i + 1);
      setPicked(null);
    }
  };

  const resetQuiz = () => {
    setQIdx(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  };

  const getQuizGrade = (s: number) => {
    if (s >= 7) return { title: '👑 무주팸 창립 신화급 고인물', desc: '단톡방 정독 100%! 당신은 진짜 무주팸 근본입니다 ㄱㄹㅇ!' };
    if (s >= 5) return { title: '🧬 ㄱㄹㅇ 1급 자격증 보유자', desc: '핵심 떡밥은 다 챙겨보는 우등생! 다음 모임 참석 확정!' };
    if (s >= 3) return { title: '👀 선택적 알람 확인러', desc: '중요한 날만 딱 나타나는 실속파! 위 타임라인 정독 추천!' };
    return { title: '🌙 진태양급 신비주의 은둔러', desc: '혹시 11월 빙하기 때 주무셨나요? 지금 바로 아카이브 정주행 ㄱㄹㅇ!' };
  };

  return (
    <section id="awards" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* ================= PART 1: 2026 AWARDS CEREMONY ================= */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FEE500]/35 bg-[#FEE500]/15 px-3.5 py-1 text-xs font-extrabold text-[#FEE500]">
              <Award className="h-3.5 w-3.5" />
              CHAPTER 07 · 2026 MUJU FAM AWARDS
            </div>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl text-white">
              2026 무주팸 <span className="text-[#FEE500]">연말 어워즈 시상식</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-400">
              각 트로피 봉투를 클릭하여 10개 부문 영예의 수상자를 직접 공개해보세요!
            </p>
          </div>

          <button
            onClick={revealAll}
            className="self-start md:self-auto inline-flex items-center gap-2 rounded-2xl bg-[#FEE500] px-5 py-3 text-xs sm:text-sm font-black text-black shadow-[0_0_30px_rgba(254,229,0,0.35)] hover:brightness-110 active:scale-95 cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            <span>🏆 전체 수상자 한번에 공개!</span>
          </button>
        </motion.div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {AWARDS_2026.map((award) => {
            const isOpen = !!revealed[award.id];
            return (
              <motion.div
                key={award.id}
                whileHover={{ y: -4 }}
                onClick={() => revealAward(award.id)}
                className={`relative cursor-pointer rounded-3xl border p-5 transition-all min-h-[250px] flex flex-col justify-between overflow-hidden ${
                  isOpen
                    ? 'border-white/25 bg-[#0e1326]/95 shadow-[0_12px_40px_rgba(0,0,0,0.5)]'
                    : 'border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] hover:border-[#FEE500]/50'
                }`}
              >
                {!isOpen ? (
                  <div className="flex flex-1 flex-col items-center justify-center text-center py-4">
                    <div className="text-4xl mb-3 animate-float-slow">{award.trophy}</div>
                    <div className="text-sm font-black text-white leading-snug">{award.title}</div>
                    <div className="mt-1.5 text-[11px] text-slate-400">{award.subtitle}</div>
                    <span className="mt-5 rounded-full border border-[#FEE500]/40 bg-[#FEE500]/15 px-3.5 py-1 text-[11px] font-black text-[#FEE500]">
                      탭하여 봉투 개봉 ✉️
                    </span>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-1 flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl">{award.trophy}</span>
                        <span
                          className="rounded-md px-2 py-0.5 font-mono-num text-[9px] font-black text-black"
                          style={{ backgroundColor: award.color }}
                        >
                          WINNER
                        </span>
                      </div>
                      <div className="mt-2 text-xs font-extrabold text-slate-400">{award.title}</div>
                      <div className="mt-1 text-base font-black text-white leading-snug">
                        {award.winnerName}
                      </div>
                      <div
                        className="mt-2 rounded-lg bg-white/6 px-2.5 py-1 font-mono-num text-[10px] font-bold"
                        style={{ color: award.color }}
                      >
                        {award.statProof}
                      </div>
                      <p className="mt-2.5 text-[11px] leading-relaxed text-slate-300">
                        {award.citation}
                      </p>
                    </div>
                    {award.runnerUp && (
                      <div className="mt-3 border-t border-white/8 pt-2 text-[10px] text-slate-500">
                        아차상: {award.runnerUp}
                      </div>
                    )}
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* ================= PART 2: INTERACTIVE QUIZ ================= */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 rounded-3xl border border-[#00E5FF]/30 bg-gradient-to-br from-[#091826]/95 via-[#0b0f1e]/95 to-[#170c24]/95 p-6 sm:p-10 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.6)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#00E5FF]/35 bg-[#00E5FF]/10 px-3 py-1 text-xs font-black text-[#00E5FF]">
                <HelpCircle className="h-3.5 w-3.5" />
                BONUS STAGE · 무주팸 고인물 능력시험
              </div>
              <h3 className="mt-2.5 font-display text-3xl sm:text-4xl text-white">
                “이 말, 2026년 무주팸 <span className="text-[#00E5FF]">누가 했을까?</span>”
              </h3>
            </div>
            {!finished && (
              <div className="rounded-xl border border-white/12 bg-black/40 px-4 py-2 font-mono-num text-xs font-bold text-slate-300">
                Q {qIdx + 1} / {QUIZ_QUESTIONS.length} · 점수{' '}
                <span className="text-[#FEE500]">{score}</span>
              </div>
            )}
          </div>

          <div className="mt-6">
            <AnimatePresence mode="wait">
              {!finished ? (
                <motion.div
                  key={currentQ.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                >
                  {/* Progress Bar */}
                  <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden mb-6">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#00E5FF] to-[#FEE500] transition-all duration-300"
                      style={{ width: `${((qIdx + (picked ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100}%` }}
                    />
                  </div>

                  {/* Quote Prompt */}
                  <div className="rounded-2xl border border-white/12 bg-black/45 p-5 sm:p-7 text-center">
                    <div className="font-mono-num text-xs text-slate-400">
                      {currentQ.dateHint} · {currentQ.contextHint}
                    </div>
                    <div className="mt-3 text-xl sm:text-2xl font-black text-[#FEE500] leading-snug">
                      “{currentQ.quote}”
                    </div>
                  </div>

                  {/* 4 Options */}
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {currentQ.options.map((opt) => {
                      const p = MEMBER_PROFILES[opt.id];
                      const isCorrect = opt.id === currentQ.correctId;
                      const isSelected = opt.id === picked;
                      let cls = 'border-white/12 bg-white/5 hover:border-[#00E5FF]/60 hover:bg-white/10 text-white';
                      if (picked) {
                        if (isCorrect) {
                          cls = 'border-emerald-400 bg-emerald-500/20 text-emerald-200';
                        } else if (isSelected) {
                          cls = 'border-rose-500 bg-rose-500/20 text-rose-200';
                        } else {
                          cls = 'border-white/6 bg-white/[0.02] text-slate-500';
                        }
                      }
                      return (
                        <button
                          key={opt.id}
                          onClick={() => handleAnswer(opt.id)}
                          disabled={!!picked}
                          className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-sm font-black transition cursor-pointer disabled:cursor-default ${cls}`}
                        >
                          <span className="flex items-center gap-2.5">
                            <span className="text-xl">{p?.emoji}</span>
                            <span>{opt.name}</span>
                          </span>
                          {picked && isCorrect && <CheckCircle2 className="h-5 w-5 text-emerald-400" />}
                          {picked && isSelected && !isCorrect && <XCircle className="h-5 w-5 text-rose-400" />}
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation + Next */}
                  {picked && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-white/12 bg-white/5 p-4"
                    >
                      <div className="text-xs sm:text-sm text-slate-200">
                        <strong className={picked === currentQ.correctId ? 'text-emerald-400' : 'text-rose-400'}>
                          {picked === currentQ.correctId ? '🎉 정답입니다!' : '😅 아깝네요!'}
                        </strong>{' '}
                        {currentQ.explanation}
                      </div>
                      <button
                        onClick={handleNextQ}
                        className="shrink-0 rounded-xl bg-[#FEE500] px-5 py-2.5 text-xs font-black text-black hover:brightness-110 cursor-pointer"
                      >
                        {qIdx + 1 >= QUIZ_QUESTIONS.length ? '최종 등급 보기 →' : '다음 문제 →'}
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-2xl border border-[#FEE500]/35 bg-black/45 p-6 sm:p-8 text-center"
                >
                  <div className="font-mono-num text-sm font-bold text-[#00E5FF]">
                    FINAL SCORE: {score} / {QUIZ_QUESTIONS.length}
                  </div>
                  <h4 className="mt-2 font-display text-3xl sm:text-4xl text-[#FEE500]">
                    {getQuizGrade(score).title}
                  </h4>
                  <p className="mt-2 text-sm text-slate-300">{getQuizGrade(score).desc}</p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button
                      onClick={resetQuiz}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-5 py-2.5 text-xs font-black text-white hover:bg-white/20 cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      다시 도전하기
                    </button>
                    <button
                      onClick={onTriggerGry}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#FEE500] px-5 py-2.5 text-xs font-black text-black cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      축하 ㄱㄹㅇ 폭우 발사!
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* ================= PART 3: 2027 PROPHECIES ================= */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-extrabold text-emerald-300">
            <Compass className="h-3.5 w-3.5" />
            EPILOGUE · 2027 PROPHECIES
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-white">
            데이터로 예언하는 <span className="text-[#00F5A0]">2027년 무주팸</span>
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PREDICTIONS_2027.map((pred) => (
              <div
                key={pred.title}
                className="rounded-3xl border border-white/10 bg-[#0b0f1d]/85 p-5 backdrop-blur-xl hover:border-white/25 transition"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{pred.icon}</span>
                  <span
                    className="rounded-lg px-2.5 py-1 font-mono-num text-xs font-black text-black"
                    style={{ backgroundColor: pred.color }}
                  >
                    확률 {pred.probability}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-black text-white">{pred.title}</h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-300">{pred.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ================= GRAND CREDITS FOOTER ================= */}
        <footer className="mt-20 rounded-3xl border border-white/12 bg-gradient-to-b from-[#0e1326]/90 to-[#06070d] p-7 sm:p-10 text-center">
          <div className="text-xs font-mono-num tracking-widest text-[#FEE500] uppercase">
            MUJU FAM 10TH ANNIVERSARY · 2026 COMPLETE ARCHIVE
          </div>
          <h3 className="mt-3 font-display text-3xl sm:text-5xl text-white">
            다들 2026년 고생 많았고,
            <br />
            <span className="text-[#FEE500]">2027년도 건강하게 한잔하자 ㄱㄹㅇ!</span>
          </h3>

          <div className="mt-6 flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
            {Object.values(MEMBER_PROFILES).map((p) => (
              <span
                key={p.id}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-bold text-slate-200"
              >
                {p.emoji} {p.name}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              onClick={onOpenStory}
              className="rounded-2xl bg-[#FEE500] px-6 py-3 text-xs sm:text-sm font-black text-black hover:brightness-110 cursor-pointer"
            >
              ▶ WRAPPED 스토리 모드 다시 보기
            </button>
            <a
              href="#top"
              className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-xs sm:text-sm font-bold text-white hover:bg-white/12"
            >
              ↑ 맨 위로 돌아가기
            </a>
          </div>

          <div className="mt-8 border-t border-white/8 pt-5 text-[11px] text-slate-500 space-y-1">
            <div>
              2026.12.25 22:14 한진성의 도발(“톡으로 꽉 채운 우리의 2026년”)로 촉발된 민영의 주특기 발동 결과물
            </div>
            <div className="font-mono-num">
              ANALYZED 50,040 ALL-TIME MSGS (2020–2026) · 3,073 MSGS IN 2026 · ZERO PII EXPOSED · MADE WITH ❤️ &amp; 543 ㄱㄹㅇs
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
