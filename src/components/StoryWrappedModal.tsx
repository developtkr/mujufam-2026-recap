import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import rawStats from '../data/rawStats.json';
import { MEMBER_PROFILES } from '../data/editorialData';

interface StoryWrappedModalProps {
  open: boolean;
  onClose: () => void;
}

const TOTAL_SLIDES = 10;

export function StoryWrappedModal({ open, onClose }: StoryWrappedModalProps) {
  const [slide, setSlide] = useState(0);

  const next = useCallback(() => {
    setSlide((prev) => {
      if (prev >= TOTAL_SLIDES - 1) {
        onClose();
        return 0;
      }
      return prev + 1;
    });
  }, [onClose]);

  const prev = useCallback(() => {
    setSlide((p) => Math.max(0, p - 1));
  }, []);

  useEffect(() => {
    if (!open) return;
    setSlide(0);
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        next();
      }
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, next, prev, onClose]);

  useEffect(() => {
    if (open && slide === TOTAL_SLIDES - 1) {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#FEE500', '#FF4D6D', '#00E5FF', '#00F5A0', '#A855F7'],
      });
    }
  }, [open, slide]);

  if (!open) return null;

  const meta = rawStats.meta;
  const members = rawStats.members;

  const slideThemes = [
    'from-[#111528] via-[#090b14] to-[#1a1305]',
    'from-[#1c1603] via-[#0b0d17] to-[#081b21]',
    'from-[#051829] via-[#080d1c] to-[#120826]',
    'from-[#042119] via-[#070d14] to-[#1a1803]',
    'from-[#260611] via-[#0d0810] to-[#1c0b05]',
    'from-[#19092b] via-[#090b16] to-[#071c26]',
    'from-[#230b19] via-[#0b0c18] to-[#1f1805]',
    'from-[#081d22] via-[#090b14] to-[#1a0a24]',
    'from-[#101325] via-[#070811] to-[#1c1406]',
    'from-[#261e03] via-[#0e0a16] to-[#260816]',
  ];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-xl">
      <div
        className={`relative flex h-full w-full max-w-2xl flex-col justify-between overflow-hidden bg-gradient-to-br ${slideThemes[slide]} sm:h-[92vh] sm:rounded-3xl sm:border sm:border-white/15 shadow-[0_30px_100px_rgba(0,0,0,0.9)]`}
      >
        {/* Top Progress Bars + Close */}
        <div className="relative z-20 px-4 pt-4">
          <div className="flex gap-1.5">
            {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setSlide(idx)}
                className="h-1 flex-1 overflow-hidden rounded-full bg-white/20 cursor-pointer"
                aria-label={`슬라이드 ${idx + 1}`}
              >
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    idx <= slide ? 'w-full bg-[#FEE500]' : 'w-0 bg-transparent'
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-[#FEE500] px-2 py-0.5 text-[11px] font-black text-black">
                MUJU 2026
              </span>
              <span className="font-mono-num text-xs text-slate-300">
                {String(slide + 1).padStart(2, '0')} / {TOTAL_SLIDES}
              </span>
            </div>
            <button
              onClick={onClose}
              className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20 cursor-pointer"
              aria-label="스토리 모드 닫기"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Slide Body */}
        <div className="relative z-10 flex flex-1 items-center justify-center px-6 py-4 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="w-full max-w-lg text-center"
            >
              {slide === 0 && (
                <div className="space-y-6">
                  <div className="inline-block rounded-full border border-[#FEE500]/40 bg-[#FEE500]/15 px-4 py-1 text-xs font-extrabold text-[#FEE500]">
                    2026.12.25 22:14 · PROLOGUE
                  </div>
                  <h2 className="font-display text-4xl sm:text-5xl leading-tight text-white">
                    “또 내 주특기
                    <br />
                    <span className="text-[#FEE500]">꺼내야되나 ㄱㄹㅇ</span>”
                  </h2>
                  <div className="mx-auto max-w-sm space-y-2.5 rounded-2xl border border-white/15 bg-black/40 p-4 text-left">
                    <div className="text-[11px] text-slate-400">한진성12 · 21:55</div>
                    <div className="kakao-bubble-white inline-block px-3.5 py-2 text-xs font-bold">
                      톡으로 꽉 채운 우리의 2026년
                    </div>
                    <div className="text-right text-[11px] text-[#FEE500]">Minyoung Lee · 22:14</div>
                    <div className="flex justify-end">
                      <div className="kakao-bubble-yellow px-3.5 py-2 text-xs font-black">
                        아 이거 / 또 내 주특기 꺼내야되나 / ㄱㄹㅇ
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-slate-300">
                    카톡 기본 결산은 너무 심심하니까.
                    <br />
                    무주팸 11인의 2026년을 제대로 해부해봤습니다.
                  </p>
                </div>
              )}

              {slide === 1 && (
                <div className="space-y-5">
                  <div className="text-xs font-bold tracking-widest text-[#FEE500] uppercase">
                    CHAPTER 01 · BIG NUMBERS
                  </div>
                  <h2 className="font-display text-5xl sm:text-6xl text-white">
                    <span className="text-[#FEE500] font-mono-num">{meta.totalMessages2026.toLocaleString()}</span>건
                  </h2>
                  <p className="text-sm text-slate-300">
                    2026년 한 해 동안 무주팸이 주고받은 메시지 수.
                    <br />
                    이로써 2020년 이후 7년 누적 <strong className="text-[#00E5FF] font-mono-num">{meta.totalMessagesAllTime.toLocaleString()}건</strong>을 돌파했습니다!
                  </p>
                  <div className="grid grid-cols-3 gap-2.5 pt-2">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                      <div className="font-mono-num text-xl font-black text-white">33,698</div>
                      <div className="text-[11px] text-slate-400">총 글자 수</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                      <div className="font-mono-num text-xl font-black text-[#FEE500]">3,166</div>
                      <div className="text-[11px] text-slate-400">웃음(ㅋ) 글자</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                      <div className="font-mono-num text-xl font-black text-[#00F5A0]">164장</div>
                      <div className="text-[11px] text-slate-400">공유된 사진</div>
                    </div>
                  </div>
                </div>
              )}

              {slide === 2 && (
                <div className="space-y-5">
                  <div className="text-xs font-bold tracking-widest text-[#38BDF8] uppercase">
                    CHAPTER 02 · FIRE & ICE
                  </div>
                  <h2 className="font-display text-4xl sm:text-5xl text-white leading-tight">
                    8월 <span className="text-[#FF4D6D]">857건</span> 대폭발
                    <br />
                    11월 <span className="text-[#38BDF8]">0건</span> 대멸종 ❄️
                  </h2>
                  <div className="flex items-end justify-between gap-1.5 h-32 rounded-2xl border border-white/10 bg-black/30 p-4">
                    {rawStats.monthly2026.map((m) => (
                      <div key={m.month} className="flex flex-1 flex-col items-center gap-1 h-full justify-end">
                        <div
                          className={`w-full rounded-t-md transition-all ${
                            m.month === 8
                              ? 'bg-[#FF4D6D] shadow-[0_0_16px_#FF4D6D]'
                              : m.month === 11
                                ? 'bg-[#38BDF8]/30 border border-dashed border-[#38BDF8]'
                                : 'bg-[#FEE500]/75'
                          }`}
                          style={{ height: `${Math.max(4, (m.count / 857) * 100)}%` }}
                        />
                        <span className={`text-[9px] font-mono-num ${m.month === 11 ? 'text-[#38BDF8] font-black' : 'text-slate-400'}`}>
                          {m.month}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-slate-300">
                    10/12 강욱 <span className="text-white font-bold">“다 가능할듯~”</span> 이후 정확히 <strong className="text-[#38BDF8]">50일간 침묵</strong>.
                    <br />
                    무주팸 7년 83개월 역사상 <strong className="text-white">최초의 월 0건</strong>을 기록했습니다!
                  </p>
                </div>
              )}

              {slide === 3 && (
                <div className="space-y-5">
                  <div className="text-xs font-bold tracking-widest text-[#00F5A0] uppercase">
                    CHAPTER 03 · RELIGION OF ㄱㄹㅇ
                  </div>
                  <h2 className="font-display text-4xl sm:text-5xl text-white">
                    ㄱㄹㅇ <span className="text-[#00F5A0] font-mono-num">543회</span>
                    <br />
                    역대 최고 <span className="text-[#FEE500]">17.67%</span>
                  </h2>
                  <p className="text-sm text-slate-300">
                    2020년 11.8%에서 매년 상승해 올해 <strong className="text-[#00F5A0]">5.7마디마다 1번</strong>!
                    <br />
                    98.3%가 문장 끝 마침표로 쓰였습니다.
                  </p>
                  <div className="grid grid-cols-2 gap-3 text-left">
                    <div className="rounded-2xl border border-[#00F5A0]/30 bg-[#00F5A0]/10 p-3.5">
                      <div className="text-[11px] font-bold text-[#00F5A0]">🧬 밀도 1위 (중독왕)</div>
                      <div className="mt-1 text-lg font-black text-white">이자헌 · 27.3%</div>
                      <div className="text-xs text-slate-300">3.7마디마다 1번 ㄱㄹㅇ</div>
                    </div>
                    <div className="rounded-2xl border border-sky-400/30 bg-sky-400/10 p-3.5">
                      <div className="text-[11px] font-bold text-sky-300">🌿 유일한 무공해 0%</div>
                      <div className="mt-1 text-lg font-black text-white">진태양 · 0회</div>
                      <div className="text-xs text-slate-300">단 한 번도 감염 안 됨</div>
                    </div>
                  </div>
                </div>
              )}

              {slide === 4 && (
                <div className="space-y-5">
                  <div className="text-xs font-bold tracking-widest text-[#FF4D6D] uppercase">
                    CHAPTER 04 · SPICY COURT 🌶️
                  </div>
                  <h2 className="font-display text-4xl sm:text-5xl text-white">
                    2026 욕설 1위
                    <br />
                    <span className="text-[#FF4D6D]">이민영 · 53.7% 독식</span>
                  </h2>
                  <div className="space-y-2.5 text-left">
                    {[
                      { name: '이민영', count: 36, pct: 100, color: '#FF4D6D', note: '존나 19 · 시발 14' },
                      { name: '한진성', count: 18, pct: 50, color: '#FB7185', note: '씝 · 레스고 뿨킹 비치' },
                      { name: '최낙경', count: 5, pct: 14, color: '#F59E0B', note: '젼나 3 · 시부럴 1' },
                      { name: '손영훈', count: 4, pct: 11, color: '#FB923C', note: '비율 2위 (3.05%)' },
                    ].map((row) => (
                      <div key={row.name} className="rounded-xl bg-white/5 p-3">
                        <div className="flex justify-between text-xs font-bold">
                          <span className="text-white">{row.name} <span className="text-slate-400 font-normal">({row.note})</span></span>
                          <span className="font-mono-num" style={{ color: row.color }}>{row.count}건</span>
                        </div>
                        <div className="mt-1.5 h-2 rounded-full bg-white/10 overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${row.pct}%`, background: row.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="text-xs text-sky-300 font-bold">
                    🕊️ 청정 무공해 0건 4인방: 서재우 · 오수식 · 윤호영 · 진태양
                  </div>
                </div>
              )}

              {slide === 5 && (
                <div className="space-y-5">
                  <div className="text-xs font-bold tracking-widest text-[#A855F7] uppercase">
                    CHAPTER 05 · RANK SHAKE-UP
                  </div>
                  <h2 className="font-display text-4xl sm:text-5xl text-white">
                    2026 <span className="text-[#A855F7]">랭킹 대격변</span>
                  </h2>
                  <div className="space-y-3 text-left">
                    <div className="rounded-2xl border border-purple-400/30 bg-purple-500/15 p-4">
                      <div className="text-xs font-bold text-purple-300">🚀 올해의 최대 떡상러</div>
                      <div className="mt-1 text-xl font-black text-white">이강욱 · 11위 → 5위 (+6계단!)</div>
                      <div className="text-xs text-slate-300 mt-0.5">몽골 게르팅 + 공항 출동 + 감사팀 전배 대활약</div>
                    </div>
                    <div className="rounded-2xl border border-rose-400/30 bg-rose-500/15 p-4">
                      <div className="text-xs font-bold text-rose-300">👑 역대 통산 2위 역전</div>
                      <div className="mt-1 text-xl font-black text-white">한진성 (8,369) &gt; 최낙경 (8,300)</div>
                      <div className="text-xs text-slate-300 mt-0.5">7년 레이스 끝에 69건 차로 마침내 통산 2위 등극!</div>
                    </div>
                    <div className="rounded-2xl border border-sky-400/30 bg-sky-500/15 p-4">
                      <div className="text-xs font-bold text-sky-300">🌙 신비주의 은둔고수</div>
                      <div className="mt-1 text-xl font-black text-white">진태양 · 1년 11마디 (평균 24.1자 1위)</div>
                      <div className="text-xs text-slate-300 mt-0.5">12/14 경매 최종 준비를 남기고 사라지다…</div>
                    </div>
                  </div>
                </div>
              )}

              {slide === 6 && (
                <div className="space-y-5">
                  <div className="text-xs font-bold tracking-widest text-[#FF4D6D] uppercase">
                    CHAPTER 06 · SOULMATES
                  </div>
                  <h2 className="font-display text-4xl sm:text-5xl text-white">
                    2026 영혼의 단짝
                    <br />
                    <span className="text-[#FEE500]">민영</span> × <span className="text-[#FF4D6D]">진성</span>
                  </h2>
                  <div className="mx-auto flex items-center justify-center gap-5 py-2">
                    <div className="flex h-20 w-20 flex-col items-center justify-center rounded-3xl border-2 border-[#FEE500] bg-[#FEE500]/15">
                      <span className="text-2xl">👑</span>
                      <span className="text-xs font-black text-[#FEE500]">이민영</span>
                    </div>
                    <div className="text-center">
                      <div className="font-mono-num text-3xl font-black text-white">230회</div>
                      <div className="text-[11px] text-slate-400">5분 내 티키타카</div>
                    </div>
                    <div className="flex h-20 w-20 flex-col items-center justify-center rounded-3xl border-2 border-[#FF4D6D] bg-[#FF4D6D]/15">
                      <span className="text-2xl">📉</span>
                      <span className="text-xs font-black text-[#FF4D6D]">한진성</span>
                    </div>
                  </div>
                  <p className="text-sm text-slate-300">
                    2위 페어(진성↔강욱 58회)의 무려 <strong className="text-[#FEE500]">4배</strong>!
                    <br />
                    주식 둠스데이 · AI 100억 밤샘 특강 · 토스 본진 양말 털이 · 판교 집사 알바까지 2026년을 함께 불태웠다.
                  </p>
                </div>
              )}

              {slide === 7 && (
                <div className="space-y-5">
                  <div className="text-xs font-bold tracking-widest text-[#00E5FF] uppercase">
                    CHAPTER 07 · QUOTE OF THE YEAR
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl text-white">
                    올해의 촌철살인 팩폭 대상
                  </h2>
                  <div className="space-y-2.5 rounded-2xl border border-white/15 bg-black/40 p-4 text-left">
                    <div className="text-xs text-purple-300 font-bold">이강욱 · 8/28 08:07</div>
                    <div className="kakao-bubble-dark px-3.5 py-2 text-xs">
                      저도 이제 결혼해야해서 ㄱㄹㅇ 공항좀 들렀다 오겠습니다...
                    </div>
                    <div className="text-xs text-teal-300 font-bold pt-1">윤용덕 12 · 08:09</div>
                    <div className="kakao-bubble-white px-3.5 py-2 text-xs font-bold">
                      다 큰 어른이 공항에서 혼자 못 나오겠냐 왜 공항까지 가 ㄱㄹㅇ
                    </div>
                    <div className="text-xs text-purple-300 font-bold pt-1">이강욱 · 08:10</div>
                    <div className="kakao-bubble-dark px-3.5 py-2 text-xs">용덕아 먼저갈게 ㄱㄹㅇ</div>
                    <div className="text-xs text-teal-300 font-bold pt-1">윤용덕 12 · 08:10</div>
                    <div className="kakao-bubble-yellow px-3.5 py-2 text-xs font-black">
                      하늘나라나 먼저 가고~ ㄱㄹㅇ
                    </div>
                  </div>
                </div>
              )}

              {slide === 8 && (
                <div className="space-y-4">
                  <div className="text-xs font-bold tracking-widest text-[#FEE500] uppercase">
                    CHAPTER 08 · ALL 11 LEGENDS
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl text-white">
                    무주팸 11인 한 줄 요약
                  </h2>
                  <div className="grid grid-cols-2 gap-2 text-left max-h-[52vh] overflow-y-auto pr-1">
                    {members.map((m) => {
                      const p = MEMBER_PROFILES[m.id];
                      return (
                        <div key={m.id} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-black text-white">
                              {p.emoji} {p.name}
                            </span>
                            <span className="font-mono-num text-[10px]" style={{ color: p.color }}>
                              {m.count2026}건
                            </span>
                          </div>
                          <div className="mt-0.5 text-[10px] text-slate-300 truncate">{p.archetype}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {slide === 9 && (
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FEE500]/40 bg-[#FEE500]/15 px-4 py-1 text-xs font-black text-[#FEE500]">
                    <Sparkles className="h-3.5 w-3.5" />
                    2026 GRAND FINALE
                  </div>
                  <h2 className="font-display text-4xl sm:text-5xl text-white leading-tight">
                    10주년도 함께,
                    <br />
                    <span className="bg-gradient-to-r from-[#FEE500] via-[#FF4D6D] to-[#00E5FF] bg-clip-text text-transparent">
                      2027년도 가즈아 ㄱㄹㅇ!
                    </span>
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    이제 아래 전체 아카이브에서
                    <br />
                    <strong className="text-white">타임라인 · 24시간 히트맵 · 11인 홀로그램 도감 · 2인 VS 스탯 비교 · 명대사 퀴즈</strong>까지 전부 즐겨보세요!
                  </p>
                  <button
                    onClick={onClose}
                    className="inline-flex items-center gap-2 rounded-2xl bg-[#FEE500] px-8 py-4 text-base font-black text-black shadow-[0_0_40px_rgba(254,229,0,0.45)] transition hover:scale-105 cursor-pointer"
                  >
                    <span>전체 아카이브 입장하기 →</span>
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Controls */}
        <div className="relative z-20 flex items-center justify-between border-t border-white/10 px-5 py-4 bg-black/30">
          <button
            onClick={prev}
            disabled={slide === 0}
            className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-white disabled:opacity-30 hover:bg-white/15 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            이전
          </button>
          <span className="text-[11px] text-slate-400 hidden sm:inline">
            키보드 ← → 또는 버튼으로 이동
          </span>
          <button
            onClick={next}
            className="inline-flex items-center gap-1 rounded-xl bg-[#FEE500] px-5 py-2 text-xs font-black text-black hover:brightness-110 cursor-pointer"
          >
            {slide === TOTAL_SLIDES - 1 ? '아카이브로' : '다음'}
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
