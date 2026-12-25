export interface MemberProfile {
  id: string;
  name: string;
  shortName: string;
  nicknames: string[];
  color: string;
  accentBg: string;
  emoji: string;
  tier: 'MYTHIC' | 'LEGENDARY' | 'EPIC' | 'RARE' | 'SECRET RARE';
  archetype: string;
  tagline: string;
  badges: string[];
  signatureWords: string[];
  iconicQuote: {
    text: string;
    date: string;
    context: string;
  };
  radar: {
    volume: number;    // 발화량
    gry: number;       // ㄱㄹㅇ력
    spicy: number;     // 매운맛
    humor: number;     // 웃음·유머
    action: number;    // 추진·출석
    buzz: number;      // 화제성
  };
  analysis: string;
  highlights2026: string[];
  funFact: string;
}

export interface TimelineBubble {
  senderId: string;
  senderName: string;
  time: string;
  text: string;
  isMe?: boolean;
}

export interface TimelineEvent {
  id: string;
  month: number;
  dateLabel: string;
  title: string;
  subtitle: string;
  category: 'wedding' | 'trip' | 'finance' | 'ai' | 'gathering' | 'iceage' | 'meta';
  categoryLabel: string;
  accentColor: string;
  statChip: string;
  summary: string;
  cast: string[];
  bubbles: TimelineBubble[];
}

export interface HallOfFameScene {
  id: string;
  title: string;
  date: string;
  category: 'roast' | 'finance' | 'wedding' | 'muju';
  categoryLabel: string;
  commentary: string;
  baseApplause: number;
  bubbles: TimelineBubble[];
}

export interface AwardItem {
  id: string;
  trophy: string;
  title: string;
  subtitle: string;
  winnerId: string;
  winnerName: string;
  runnerUp?: string;
  statProof: string;
  citation: string;
  color: string;
}

export interface QuizQuestion {
  id: number;
  quote: string;
  dateHint: string;
  contextHint: string;
  options: { id: string; name: string }[];
  correctId: string;
  explanation: string;
}

export const MEMBER_PROFILES: Record<string, MemberProfile> = {
  minyoung: {
    id: 'minyoung',
    name: '이민영',
    shortName: '민영',
    nicknames: ['민햄', '영감', 'Carl', '토스 AI 팀장'],
    color: '#FEE500',
    accentBg: 'from-amber-400/25 via-yellow-500/10 to-transparent',
    emoji: '👑',
    tier: 'MYTHIC',
    archetype: '토스 AI 교주 겸 판교 대관주',
    tagline: '7년 연속 부동의 1황 · 욕설 53.7% 독식 · 새벽 6시간 반 폭우 귀가의 전설',
    badges: ['👑 7년 연속 1위 (누적 16,348건)', '🌶️ 2026 매운맛 1위 (36건)', '🦉 새벽 올빼미 압도적 1위', '🏛️ 판교 민햄 하우스 대관주'],
    signatureWords: ['ㄱㄹㅇ (151회)', '존나/ㅈㄴ', '시발/ㅅㅂ', '개웃기네', 'glm'],
    iconicQuote: {
      text: '나는 간보는 하남자 아니다 ㄱㄹㅇ',
      date: '2026.12.10 00:24',
      context: '연말모임 장소 고민 끝에 판교 자택 대관 + 발베니 오픈을 확정하며',
    },
    radar: { volume: 100, gry: 96, spicy: 100, humor: 92, action: 88, buzz: 90 },
    analysis:
      '무주팸 전체 7년 역사(50,040건)의 무려 32.7%를 혼자 책임지는 영원한 1황. 2026년에도 828건(26.9%)으로 정상을 지켰으며, 욕설(36건)·ㄱㄹㅇ 총량(151회)·새벽 발화(23건)·연타 기관총(회당 2.35연타) 4관왕을 휩쓸었다. 낮에는 회칙을 12분 만에 꺼내 만장일치 투표를 통과시키는 일잘러이자 토스 AI 무료 컨설턴트, 새벽엔 폭우를 뚫고 휴게소 10번 들러 6시간 반 만에 귀가해 교회에 출석하는 불굴의 가장. 12월 25일 밤 10시 14분, 진성의 도발에 "주특기"를 꺼내며 결국 이 사이트까지 만들어냈다.',
    highlights2026: [
      '1월 진주 전야제 못 가고 눈 보며 "시발!!!! 나는!!!" 역대급 부러움 폭발',
      '8월 18일 무주팸 「별첨 2. 재정 운영 세칙」 발동 & 밤샘 AI 바이브코딩 특강',
      '8월 30일 새벽 무주→판교 6시간 반 폭우 운전 + 졸음쉼터 10회 정차 후 교회 출석',
      '12월 11일 판교 자택 대관 + 발베니 오픈 + 진성 집사 고용 + 데블스플랜 개최',
    ],
    funFact: '새벽 0~5시 메시지 23건은 나머지 10명 전체 합계(21건)보다 많다!',
  },
  jinsung: {
    id: 'jinsung',
    name: '한진성',
    shortName: '진성',
    nicknames: ['한진성TL', '닉스 지휘자', '총무', '섹무새'],
    color: '#FF4D6D',
    accentBg: 'from-rose-500/25 via-pink-500/10 to-transparent',
    emoji: '📉',
    tier: 'MYTHIC',
    archetype: '야수의 심장 풀숏·AX 100억 바이브코더',
    tagline: '통산 2위 등극 · 출석왕 & 불씨왕 & 포토왕 · 토스 양말 보따리 전설',
    badges: ['🔥 대화 시작 불씨왕 1위 (23회)', '📸 포토그래퍼 1위 (44장)', '📅 2026 출석왕 1위 (59일)', '📰 매경 뉴스 3위 닉스 지휘자'],
    signatureWords: ['ㄱㄹ용 (9회)', '씝/씹', '둠스데이', '똥꼬쇼', '행님'],
    iconicQuote: {
      text: '코딩 못하는데 저는 왜 AI파트로 이적된거죠 ㄱㄹㅇ 일단 클로드 max 결제했습니다',
      date: '2026.08.18 22:29',
      context: '내년 AI 투자 100억 할당받고 GLM 5.2와 사투를 벌이며',
    },
    radar: { volume: 96, gry: 93, spicy: 72, humor: 82, action: 100, buzz: 97 },
    analysis:
      '2026년 무주팸의 실질적 엔진이자 콘텐츠 발전소. 782건으로 최낙경을 통산 누적에서 드디어 추월(8,369 vs 8,300)하며 역대 2위에 올라섰다. 1월 "코스피 둠-스-데-이" 외친 지 19분 만에 떡상당해 "내 돈이 녹고 있어"를 외치다, 7월엔 현금 0원 풀매수 레버리지로 "했제2"를 찍은 롤러코스터의 사나이. 하반기엔 AI파트 발령·매경 뉴스 3위 등극·토스 본진 양말 털이·판교 민햄 하우스 4시 51분 조기 출근 집사까지 2026년 떡밥의 절반을 혼자 생산했다.',
    highlights2026: [
      '1월 27일 09:06 "코스피 둠스데이" → 09:25 떡상 "숏 살리도" 19분 컷 레전드',
      '6월 17일 재우 결혼 D-4에 발리 사진 투척 ("재우야 결혼식은 미안하다 발리 시원하네")',
      '9월 8일 매일경제 뉴스 3위 기사 등극 ("닉스 지휘자", "조만간 임원")',
      '9월 11일 토스 본진 침입해 냉동식품·치간칫솔·양말까지 보따리 쇼핑',
    ],
    funFact: '민영과의 5분 내 티키타카 230회로 2026년 압도적 1위 케미 듀오 결성!',
  },
  nakkyung: {
    id: 'nakkyung',
    name: '최낙경',
    shortName: '낙경',
    nicknames: ['낙햄', '1월 새신랑', '강남남자(진주)'],
    color: '#00E5FF',
    accentBg: 'from-cyan-400/25 via-sky-500/10 to-transparent',
    emoji: '💒',
    tier: 'LEGENDARY',
    archetype: '1월 품절남 · 50일 빙하기 해빙사',
    tagline: '호랑이다찌 08·12 합체 설계자 · 개굳/젼나 방언 장인 · 생일 요정',
    badges: ['💍 2026 1호 품절남 (1/24)', '❄️ 50일 대침묵 해빙자 (12/1)', '🎂 생일 챙기기 1등 요정', '🗣️ 고유방언 ㄱㄹ여·젼나 장인'],
    signatureWords: ['개굳 (7회)', 'ㄱㄹ여 (8회)', '젼나 (3회)', '영감', '굳굳'],
    iconicQuote: {
      text: '혼인신고는 혹시 몰라서 안해뒀긴 해 ㄱㄹㅇ',
      date: '2026.02.03 15:47',
      context: '결혼식 10일 뒤 "아직 구라같다"는 민영의 말에 남긴 초특급 유부남 드립',
    },
    radar: { volume: 68, gry: 76, spicy: 38, humor: 88, action: 85, buzz: 78 },
    analysis:
      '2026년의 포문을 1월 1일 삼천포 해돋이와 1월 24일 진주 결혼식으로 화려하게 연 남자. 결혼식 전야제에서 08선배들과 12후배들을 같은 방에 배치하고 "자리가 없어서 어쩔 수 없었어"라며 판을 짠 설계자이자, 7월 공금 300만 돌파 때 "무주 리멤버 가자"를 제안해 10주년 여행을 성사시킨 주역. 호영·강욱·진성의 생일을 전부 가장 먼저 챙겼고, 11월 50일간의 대침묵을 12월 1일 "12/11" 단 한 마디로 깨뜨린 무주팸의 따뜻한 맏형 라인.',
    highlights2026: [
      '1월 23~24일 진주 결혼식 + 숙소비 전액 플렉스 + 호랑이다찌 08·12 대화합',
      '7월 9일 "10년차 안됐나 무주 리멤버 가자" 10주년 홈커밍 최초 제안',
      '8월 25일 "집밖은 항상 설레지 ㄱㄹㅇ" & 폭우에도 "폭포도 거슬러 올라가야지"',
      '12월 1일 50일 대침묵 종결 + 12월 11일 전날 과음 "심신미약"으로 영통 불참 선언',
    ],
    funFact: '2026년 429건 중 충격 이모티콘(ㄷㄷ) 사용 횟수 0회! 무엇에도 놀라지 않는 강철 멘탈.',
  },
  jaheon: {
    id: 'jaheon',
    name: '이자헌',
    shortName: '자헌',
    nicknames: ['좌헌', '행동대장', '예약의 신'],
    color: '#00F5A0',
    accentBg: 'from-emerald-400/25 via-teal-500/10 to-transparent',
    emoji: '🧭',
    tier: 'LEGENDARY',
    archetype: '무주팸 공식 행동대장 · ㄱㄹㅇ 중독 1위',
    tagline: 'ㄱㄹㅇ 밀도 27.3%(압도적 1위) · 무주 리조트 52분 컷 예약의 사나이',
    badges: ['🧬 ㄱㄹㅇ 밀도 1위 (27.3%)', '⚡ 무주 리조트 52분 컷 예약', '🔫 최장 단독 연타 1위 (9연타)', '📸 포토그래퍼 2위 (30장)'],
    signatureWords: ['ㄱㄹㅇ (27.3%)', '추진', '서치', '넵넵', '지린다'],
    iconicQuote: {
      text: '8인실도 매진이라 5인실 두개 잡았습니다',
      date: '2026.07.23 16:57',
      context: '무주 리마인드 여행 투표 마감 52분 만에 리조트 2채를 빛의 속도로 결제하며',
    },
    radar: { volume: 52, gry: 100, spicy: 14, humor: 68, action: 98, buzz: 58 },
    analysis:
      '말보다 행동이 먼저 나가는 무주팸 최고의 실무 추진력 1티어. 1월 진주 ' +
      '오징어게임방 서치·예약·4차 정산(432,700원)부터, 7월 무주 10주년 리조트 52분 컷 예약, 12월 호영 멘탈 이슈 때 즉각 구원 등판해 강남 단체석 후보 4곳을 뽑아낸 일잘러. 게다가 256마디 중 무려 70번의 ㄱㄹㅇ를 날려 **밀도 27.3%(3.7마디마다 1번)**라는 경이로운 중독 지수 1위를 달성했다. 욕설은 12월 11일 "중국인 ㅅㅂ" 딱 1건으로 신사 품격까지 유지!',
    highlights2026: [
      '1월 13~26일 진주 파티룸 3파전 리포트 작성, 예약, 432,700원 4차 정산 총괄',
      '7월 23일 무주 10주년 리마인드 여행 투표 종료 52분 만에 5인실 2개 예약 완료',
      '8월 24일 무주 컨텐츠 기획하려다 "클로드가 거절하네 ㄱㄹㅇ" 명장면',
      '12월 9일 호영 구원 등판해 연말모임 후보 1·2·3 + "4. 민햄 하우스" 즉석 편성',
    ],
    funFact: '1월 진주 8장 + 6월 재우 결혼식 11장 등 단체 모임 인증샷 아카이빙 1등 공신!',
  },
  kangwook: {
    id: 'kangwook',
    name: '이강욱',
    shortName: '강욱',
    nicknames: ['강욱', '몽골 도파민남', '삼성 감사팀'],
    color: '#A855F7',
    accentBg: 'from-purple-500/25 via-violet-500/10 to-transparent',
    emoji: '🚀',
    tier: 'EPIC',
    archetype: '2026 최대 떡상러(+6계단) · 도파민남',
    tagline: '2025 11위 → 2026 5위 수직 상승 · 몽골 게르팅 · 공항 긴급출동',
    badges: ['📈 랭킹 최대 떡상 (+6계단)', '🏕️ 몽골 게르팅 도파민남', '🔍 감사팀 전배 (원래 루팡?)', '💎 삼전 7.5억 수혜 주목'],
    signatureWords: ['ㄱㄹㅇ (19.0%)', '저도', '암때나', '3시간반', '기차'],
    iconicQuote: {
      text: '저도 이제 결혼해야해서 ㄱㄹㅇ 공항좀 들렀다 오겠습니다...',
      date: '2026.08.28 08:07',
      context: '무주 카풀 펑크내고 긴급상황(?)을 고백했다가 용덕에게 팩폭 폭격을 맞으며',
    },
    radar: { volume: 44, gry: 82, spicy: 16, humor: 62, action: 72, buzz: 86 },
    analysis:
      '2025년 최하위(11위, 89건)에서 2026년 5위(184건)로 무려 6계단을 수직 상승한 올해의 MIP! 8월 생일을 몽골에서 보내며 "몽골 게르팅 / 도파민의 삶"으로 방을 뒤집어 놓더니, 무주 여행 전날 "공항 좀 들렀다 가겠다" 선언으로 용덕과의 전설적 티키타카를 탄생시켰다. 9월엔 아셈타워 재우 변호사에게 연애 판별을 받고, 10월엔 삼전 성과급 7.5억 뉴스의 최대 관심 대상이 되었으며, 12월엔 감사팀 전배 후 "일안하는 루팡 색출?" 질문에 "원래 저였긴 한데"라는 쿨한 셀프 디스를 남겼다.',
    highlights2026: [
      '1월 24일 진주 결혼식 직후 안암 지도교수 퇴임식까지 뛰는 강철 KTX+SRT 스케줄',
      '8월 19일 몽골 여행 중 생일 ("몽골에서 게르팅 중", "몽골여자 기가 쎄서")',
      '8월 28일 무주 카풀 펑크 & 공항 출동 사건 → 8월 29일 밤 폭우 뚫고 단독 합류',
      '12월 1일 감사팀 전배 발표 & 12월 11일 야근 끝내고 밤 11:47 "지금 가면 되나요" → 5분 만에 "취소 ㄱㄹㅇ"',
    ],
    funFact: '50일간 무주팸 빙하기를 열었던 10월 12일 마지막 메시지("다 가능할듯~")의 주인공!',
  },
  jaewoo: {
    id: 'jaewoo',
    name: '서재우',
    shortName: '재우',
    nicknames: ['좌우', '6월 새신랑', '아셈타워 천룡인', '변호사님'],
    color: '#3B82F6',
    accentBg: 'from-blue-500/25 via-indigo-500/10 to-transparent',
    emoji: '⚖️',
    tier: 'EPIC',
    archetype: '6월 새신랑 · 언급 1위 아셈타워 천룡인',
    tagline: '방 내 이름 언급 56회(압도적 1위) · 욕설 0 청정 변호사 · 30만 찬조',
    badges: ['📣 방 내 언급 1위 (56회!)', '💍 2026 2호 품절남 (6/21)', '🕊️ 욕설 0건 청정 변호사', '💸 뒤풀이 30만 찬조 플렉스'],
    signatureWords: ['감사합니다 (5회)', '너무부럽다', '형님들', '술똥', '아이고'],
    iconicQuote: {
      text: '딱 다들 가니까 술똥 지대로 오는데 ㄱㄹㅇ 실패하고 버스 탔거든요',
      date: '2026.01.24 15:48',
      context: '진주 전야제 다음 날 고속버스 귀경길, 휴게소 10분 존버의 공포를 중계하며',
    },
    radar: { volume: 38, gry: 68, spicy: 5, humor: 66, action: 56, buzz: 100 },
    analysis:
      '본인이 직접 말한 것보다 남들이 부른 횟수가 더 많은 2026년 화제성 1위(언급 56회!). 1월 진주 숙소를 "오징어게임방"으로 명명하며 스타트를 끊었고, 6월 21일 결혼식에서 역전할머니맥주 뒤풀이에 30만 원을 통 크게 찬조했다. 하반기 로펌(아셈타워) 이직 후 살인적 야근으로 무주 10주년 여행에 불참하며 "너무 부럽다" 봇이 되었고, 10월엔 "천룡인을 어떻게 봅니까", "당일까지 의심해야지" 집중 포화를 맞았지만 결국 12월 판교 대관에 당당히 참석해 데블스플랜 3등까지 차지했다!',
    highlights2026: [
      '1월 진주 ' + "'오징어게임방'" + ' 작명 & 전설의 귀경길 술똥 존버 중계',
      '4~6월 청모 파토의 아픔을 딛고 6월 21일 성대한 결혼식 + 뒤풀이 30만 찬조',
      '8월 30일 10년 전 무주 알바 옛 사진 속 "서재우 실종 미스터리"의 주인공',
      '10월 8일 담배 타임에 소환당해 "아셈타워 천룡인" 공식 밈 등극',
    ],
    funFact: '147건 발화 중 욕설은 단 0건! 변호사의 품격은 지키되 "술똥"과 "뒤지겠습니다"로 솔직함은 챙겼다.',
  },
  younghoon: {
    id: 'younghoon',
    name: '손영훈',
    shortName: '영훈',
    nicknames: ['짜파', '짭', '인간 리액션 머신'],
    color: '#FB923C',
    accentBg: 'from-orange-400/25 via-amber-500/10 to-transparent',
    emoji: '😂',
    tier: 'EPIC',
    archetype: '웃음 비율 50.4% 인간 리액션 머신',
    tagline: '최장 19연타 ㅋㅋㅋ 보유자 · 2026 +3계단 도약 · 무주 터미널 낭만파',
    badges: ['🤣 웃음 비율 1위 (50.4%)', '⚡ 최장 웃음 기록 (19연타 ㅋ)', '🌶️ 매운맛 비율 2위 (3.05%)', '🚌 무주 10시 버스 낭만파'],
    signatureWords: ['ㅋㅋㅋㅋㅋ(50.4%)', '진성이', '개웃기네', '대충', '기저귀'],
    iconicQuote: {
      text: '팁? 나 방금 머릿속으로 아 시바 내 자리에 민영이형 어떻게 못앉히나 했는데',
      date: '2026.08.18 22:59',
      context: '같은 하닉망에서 AI 팁을 구하는 진성에게 던진 개발자 100% 공감 펀치라인',
    },
    radar: { volume: 34, gry: 34, spicy: 76, humor: 100, action: 58, buzz: 54 },
    analysis:
      '역대 통산 10위에서 2026년 7위(131건)로 3계단 도약한 분위기 메이커! 던지는 메시지 두 개 중 하나(50.4%)에 웃음이 들어가며, 무주팸 2026년 최장 웃음 기록(19연타 `ㅋㅋㅋ`)을 보유하고 있다. 1월 진주 사진엔 "몽골사람같누", "호영이 왜케 AI로 붙여놓은거 같냐", 8월 IMAX 오디세이엔 "아맥 보면 기저귀 챙겨가야 될걸?" 등 짧고 굵은 한 방 드립의 달인. 무주 10주년 여행엔 버스 타고 10시에 혼자 내려가 카페에서 "폰만 있다면 무서울게 없음"이라며 여유를 즐긴 진정한 낭만파.',
    highlights2026: [
      '1월 24일 진주 결혼식 짤방에 "몽골사람같누", "AI로 붙여놓은거 같냐" 2연타',
      '8월 6일 영화 오디세이 극찬 ("슈퍼개잼 리얼개꿀잼, 아맥 보면 기저귀 챙겨가야")',
      '8월 18일 하닉망 동지 진성에게 "내 자리에 민영이형 어떻게 못앉히나" 명대사',
      '8월 29일 무주 터미널 10시 차 낭만 단독 출격 + 진성 원픽 천지가든 발견',
    ],
    funFact: '평균 메시지 길이 17.7자(전체 3위)로 한 마디를 쓸 때 알차고 묵직하게 웃긴다!',
  },
  yongdeok: {
    id: 'yongdeok',
    name: '윤용덕',
    shortName: '용덕',
    nicknames: ['덕이', '덕아', '팩폭 스나이퍼'],
    color: '#14B8A6',
    accentBg: 'from-teal-400/25 via-cyan-500/10 to-transparent',
    emoji: '🎯',
    tier: 'RARE',
    archetype: '2026 촌철살인 팩폭 스나이퍼',
    tagline: 'ㄱㄹㅇ 밀도 2위(23.5%) · 공항 팩폭 대첩 MVP · 150km/h 질주남',
    badges: ['🎯 2026 올해의 팩폭상', '🧬 ㄱㄹㅇ 밀도 2위 (23.5%)', '🏎️ 무주 150km/h 질주', '🥈 판교 데블스플랜 2등'],
    signatureWords: ['ㄱㄹㅇ (23.5%)', '재우', '호영이가', '같아요', '어키'],
    iconicQuote: {
      text: '다 큰 어른이 공항에서 혼자 못 나오겠냐 왜 공항까지 가 ㄱㄹㅇ / 하늘나라나 먼저 가고~ ㄱㄹㅇ',
      date: '2026.08.28 08:09',
      context: '무주 카풀 빼고 공항 간다는 강욱을 1분 만에 초토화시킨 2026 최고의 콤보',
    },
    radar: { volume: 30, gry: 92, spicy: 46, humor: 80, action: 66, buzz: 68 },
    analysis:
      '평균 메시지 길이 8.9자(공동 최단)의 군더더기 없는 타격감! 평소에 조용히 있다가 딱 결정적 순간에 꽂아 넣는 촌철살인 한 줄 팩폭은 2026년 무주팸 최강 타율을 자랑한다. 호영의 결혼 견제구엔 9분 만에 "미친놈인가", 강욱의 공항 핑계엔 "하늘나라나 먼저 가고~", 재우의 참석 선언엔 "당일까지 의심해야지~", 민영의 판교 자책엔 "강남이었어도 똑같았을 것 같아요"로 위로까지 완벽. 12월 판교 대관에선 편의점 소주·얼음·일회용품 풀세팅 셔틀까지 도맡은 든든한 의리남.',
    highlights2026: [
      '2월 20일 호영 "용덕이형보단 빨리 결혼" 도발에 "미친놈인가 ㅋㅋㅋㅋㅋㅋㅋ"',
      '8월 28일 강욱 공항 사건 팩폭 2연타 ("다 큰 어른이..." + "하늘나라나 먼저 가고~")',
      '8월 29일 폭우 예보 뚫고 "150키로로 달려가는 중 / 속도 낮춰도 위험한 거 같아요"',
      '12월 11일 판교 편의점 풀셔틀 + 데블스플랜 최종 2등 입상',
    ],
    funFact: '이자헌(27.3%)에 이은 ㄱㄹㅇ 밀도 2위(23.5%) — 4.3마디마다 ㄱㄹㅇ를 찍는 정통파!',
  },
  soosik: {
    id: 'soosik',
    name: '오수식',
    shortName: '수식',
    nicknames: ['수식냥이', '결혼식 사회자', '데블스플랜 1등'],
    color: '#EC4899',
    accentBg: 'from-pink-500/25 via-fuchsia-500/10 to-transparent',
    emoji: '🧠',
    tier: 'RARE',
    archetype: '청정 무공해 명언 제조기 · 지니어스',
    tagline: '욕설 0건 신사 · "효자헷징ㄷㄷ" 창시자 · 판교 데블스플랜 우승자',
    badges: ['🏆 판교 데블스플랜 1등', '🕊️ 욕설 0건 무공해 신사', '🎤 재우 결혼식 공식 사회자', '💡 2026 띵언 제조기'],
    signatureWords: ['해피하십쇼', '캬', 'ㅎㅎ', 'ㄷㄷ', '아맥'],
    iconicQuote: {
      text: '효자헷징ㄷㄷ / 저거 챙겨서 당근하는거 아니야?',
      date: '2026.02.06 & 09.11',
      context: '민영의 엄마 주식 역지표와 진성의 토스 양말 털이에 던진 깔끔한 일침',
    },
    radar: { volume: 28, gry: 30, spicy: 0, humor: 76, action: 62, buzz: 58 },
    analysis:
      '101건의 발화 동안 거친 욕설 0건, ㄱㄹㅇ도 단 6회(5.9%)만 쓴 무주팸 최고의 젠틀맨이자 숨은 브레인. "해피하십쇼~" 같은 특유의 다정한 유행어 뒤에 뼈 있는 한 줄 위트를 숨겨둔다. 민영이 엄마 주식 타이밍을 한탄하자 "효자헷징ㄷㄷ"을 즉석 작명하고, 진성이 토스 양말을 챙기자 "당근하는거 아니야?"로 정확히 찔렀으며, "토스 사내변 지원서 쓰러갑니다 (100점은 안맞아야지)"로 깨알 개그까지. 6월 재우 결혼식 사회를 완벽 소화하고 12월 판교 데블스플랜에서 당당히 최종 1등에 등극했다.',
    highlights2026: [
      '1월 1일 울산 해돋이 공유 & 진주 오겜방 현장 풍경 사진 리포터',
      '2월 6일 민영 "엄마가 주식사자하실때 팔았어야" → "효자헷징ㄷㄷ" 올해의 신조어 탄생',
      '6월 17일 제주 수국 휴가 & 6월 21일 재우 결혼식 사회자 대활약',
      '12월 11일 판교 민햄 하우스 대관 무알콜 투혼 & 데블스플랜 최종 1등!',
    ],
    funFact: '중앙 답장 시간 420초(7분) — 절대 급하지 않게, 한 박자 쉬고 정확한 명언만 꽂는다.',
  },
  hoyoung: {
    id: 'hoyoung',
    name: '윤호영',
    shortName: '호영',
    nicknames: ['[답장왕]', '호숲', '여의도 VC 심사역'],
    color: '#F59E0B',
    accentBg: 'from-amber-500/25 via-orange-500/10 to-transparent',
    emoji: '📊',
    tier: 'RARE',
    archetype: '닉네임 압수 위기의 여의도 VC 심사역',
    tagline: '역대 5위→2026 10위 · 시그니처 워드 "죄송합니다" · 쩐주님 눈물',
    badges: ['⚠️ [답장왕] 닉네임 감사 대상', '📈 무주팸 공식 증시 애널리스트', '🙏 시그니처 "죄송합니다" 3회', '🕊️ 욕설 0건 & 새벽 0건'],
    signatureWords: ['죄송합니다 (3회)', 'ㅎㅎㅎ', '하이닉스', '모르겠어요', '안오심까'],
    iconicQuote: {
      text: '형님 저는 40에 하는게 목푭니다 ㅋㅋㅋㅋ 근데 용덕이형보다는 빨리할거같긴해요 ㄱㄹㅇ',
      date: '2026.02.20 14:48',
      context: '결혼 질문에 용덕을 정조준하며 무주팸 2026년 2월을 뒤집어 놓은 견제구',
    },
    radar: { volume: 26, gry: 54, spicy: 0, humor: 70, action: 52, buzz: 82 },
    analysis:
      '무주팸 공식 닉네임은 `[답장왕]`이지만 2026년 발화량 10위(89건), 중앙 답장속도 180초로 닉네임 압수 위기에 처한 여의도 심사역! 하지만 등장할 때마다 파급력은 1티어다. 2월 용덕 저격 결혼 견제구, 7월 "진성이형 풀매수=인버스 / 4500 가면 마포대교 하루 10명", 10월 삼성전자 성과급 7.5억 기사 투척으로 방을 초토화시켰다. 12월 첫 투자건 공모가 이슈로 멘탈이 흔들려 연말모임 팔로업을 놓쳤지만, 형들의 따뜻한 응원("더 큰 게 온다!")과 함께 12월 12일 결혼식에서 홀로 민영을 찾는 반전 매력까지 선보였다.',
    highlights2026: [
      '2월 20일 하이닉스 ADR 분석 직후 "용덕이형보단 빨리 결혼" 초강력 견제구',
      '3월 2일 회비 미납으로 "그냥 1년치 납부해" 소환 → "완료.. 죄송합니다 ㅠ"',
      '10월 8일 "삼전 반도체 성과급 7.5억" 기사 투척으로 무주팸 전체 멘붕 유발',
      '12월 9일 첫 투자건 상장 고백("쩐주형님들 돈이...") → 무주팸 따뜻한 응원 세례',
    ],
    funFact: '새벽 0~5시 메시지 0건, 욕설 0건! 여의도 금융맨의 규칙적인 수면과 바른 언어생활.',
  },
  taeyang: {
    id: 'taeyang',
    name: '진태양',
    shortName: '태양',
    nicknames: ['태양', '경매 은둔고수', '물결 장인'],
    color: '#38BDF8',
    accentBg: 'from-sky-400/25 via-blue-500/10 to-transparent',
    emoji: '☀️',
    tier: 'SECRET RARE',
    archetype: '연 11마디 · 평균 24.1자 경매 은둔고수',
    tagline: '유일한 ㄱㄹㅇ 0% & 욕설 0% 청정수 · 12월 14일 경매 최종 보스',
    badges: ['💎 SECRET RARE (연 11회 출현)', '🌿 유일한 ㄱㄹㅇ 0% 무공해', '📝 최장 평균 글자수 1위 (24.1자)', '🔨 12/14 경매 은둔고수'],
    signatureWords: ['~~~~~~~!', '토스 스삐릿!!', '도박장', '반성합니다', '경매'],
    iconicQuote: {
      text: '크 토스 클래스가 다르네~ 토스 스삐릿!!',
      date: '2026.09.11 13:51',
      context: '진성이 토스 본진에서 간식·양말을 터는 사진을 보고 남긴 2026년 가장 텐션 높은 한 마디',
    },
    radar: { volume: 12, gry: 0, spicy: 0, humor: 48, action: 25, buzz: 42 },
    analysis:
      '2025년 6위(151건)에서 2026년 11위(11건)로 완벽한 신비주의 은둔 모드에 돌입한 시크릿 레어 캐릭터! 1년 동안 딱 11마디를 남겼지만, 한 마디 평균 길이는 24.1자로 방 전체 1위다. 543번의 ㄱㄹㅇ 광풍 속에서 11명 중 유일하게 단 한 번도 `ㄱㄹㅇ`에 오염되지 않았고 욕설도 0건! 새해 첫날 물결 7개(`~~~~~~~!`)로 인사하고, 8월 민영의 6시간 반 운전 후 교회 출석에 "반성하게 되네요"라며 감동하더니, 12월 9일 "12/14(월)에 경매라서 최종 준비가 필요할 것 같네요"라는 묵직한 한 방을 남기고 사라졌다.',
    highlights2026: [
      '1월 1일 새해 인사부터 물결 7개("모두 새해 복 많이 받으십쇼~~~~~~~!")',
      '7월 31일 코스피 급등락에 "ㄹㅇ 도박장이 되버린듯 합니다 ㅋㅋㅋ" 일침',
      '8월 30일 민영의 6.5시간 폭우 운전 후 교회 출석에 진심 어린 리스펙트',
      '12월 9일 "12/14(월)에 경매라서..." 한 줄로 무주팸의 궁금증을 폭발시킴',
    ],
    funFact: '2026년 전체 11마디 중 무려 6마디에 물결(~)이 들어간다. 무주팸 공식 물결(~) 장인!',
  },
};

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'jan-newyear',
    month: 1,
    dateLabel: '01.01',
    title: '삼천포·울산 해돋이와 함께 연 2026년',
    subtitle: '새해 복 많이 받으십쇼~~~~~~~!',
    category: 'gathering',
    categoryLabel: '새해 개막',
    accentColor: '#FEE500',
    statChip: '10명 전원 새해 인사',
    summary:
      '1월 1일 오전 10시 53분, 새신랑 예정자 최낙경의 삼천포 해돋이 사진과 진태양의 물결 7개 새해 인사로 무주팸의 2026년이 열렸다. 저녁엔 오수식의 울산 해돋이까지 더해지며 훈훈하게 출발!',
    cast: ['nakkyung', 'taeyang', 'jinsung', 'yongdeok', 'younghoon', 'jaheon', 'jaewoo', 'hoyoung', 'soosik'],
    bubbles: [
      { senderId: 'nakkyung', senderName: '최낙경', time: '오전 10:53', text: '다들 새해 복 많이 받고~~ 건강하고 행복한 한 해 보내자~~ 삼천포 새해 전달~' },
      { senderId: 'taeyang', senderName: '진태양', time: '오전 10:53', text: '모두 새해 복 많이 받으십쇼~~~~~~~!' },
      { senderId: 'jinsung', senderName: '한진성12', time: '오전 11:12', text: '해피뉴~~~~~ / year' },
      { senderId: 'soosik', senderName: '오수식12', time: '오후 7:17', text: '새해복 많이받으세유~~~~ 울산해돋이도~' },
    ],
  },
  {
    id: 'jan-nakkyung-wedding',
    month: 1,
    dateLabel: '01.23 — 01.24',
    title: '최낙경 진주 결혼식 & 오겜방·08×12 대화합 대첩',
    subtitle: '호랑이다찌 테이블 분리 선언 → 1시간 만에 완전 합체',
    category: 'wedding',
    categoryLabel: '결혼 대첩 #1',
    accentColor: '#00E5FF',
    statChip: '1/23~24 244건 · 정산 43.2만원',
    summary:
      '1월 최대 빅이벤트! 이자헌이 서치한 진주 파티룸 이층침대는 서재우에 의해 "오징어게임방"으로 명명됐고, 신랑 낙경은 "숙소비는 내가 낼게" 플렉스 후 호랑이다찌에 08형들과 같은 방을 잡는 빅픽처를 그렸다. 유부남 민영은 집에서 눈 보며 부러움 폭발("시발!!!! 나는!!!"), 새벽 6시 기상 당일치기 감행! 다음 날엔 귀경길 술똥 존버와 4차(?) 정산 432,700원의 전설을 남겼다.',
    cast: ['nakkyung', 'jaheon', 'jinsung', 'minyoung', 'jaewoo', 'kangwook', 'soosik', 'yongdeok', 'younghoon', 'hoyoung'],
    bubbles: [
      { senderId: 'jaewoo', senderName: '서재우', time: '1/13 오후 4:19', text: '2번 파티룸 숙박은 이렇네 ㅋㅋㅋㅋ 약간 오징어게임같네 ㄱㄹㅇ' },
      { senderId: 'minyoung', senderName: 'Minyoung Lee', time: '1/23 오후 11:11', text: '진짜 개브럽다 / 시발 / 시발!!!! / 나는!!! / 개샛ㅅㄱ긱들 ㅠ', isMe: true },
      { senderId: 'nakkyung', senderName: '최낙경', time: '1/23 오후 11:24', text: '그래도 내려온 김에 결혼식장은 꼭 들러 다들… ㄱㄹㅇ' },
      { senderId: 'jaewoo', senderName: '서재우', time: '1/24 오후 3:48', text: '딱 다들 가니까 술똥 지대로 오는데 ㄱㄹㅇ 실패하고 버스 탔거든요 ㅋㅋㅋㅋ' },
      { senderId: 'nakkyung', senderName: '최낙경', time: '2/3 오후 3:47', text: '혼인신고는 혹시 몰라서 안해뒀긴 해 ㄱㄹㅇ' },
    ],
  },
  {
    id: 'jan-feb-doomsday',
    month: 2,
    dateLabel: '01.27 — 02.20',
    title: '코스피 둠스데이 19분 컷 대참사 & 효자헷징',
    subtitle: '셀토스→모델Y 18시간 태세전환 + 호영의 40살 결혼 견제구',
    category: 'finance',
    categoryLabel: '주식·코인 시즌1',
    accentColor: '#FF4D6D',
    statChip: '1/27 111건 · 19분 만에 떡상',
    summary:
      '1월 27일 09:06 한진성이 "코스피 둠-스-데-이 했제 ㄱㄹㅇ"를 외치자마자 19분 뒤 코스피가 급반등하며 "숏 살리도 / 내 돈이 녹고 있어" 대참사 발생! 오후엔 셀토스 3,900 계약했다가 다음날 아침 모델Y로 변심했다. 2월 6일엔 민영의 엄마 주식 역지표에 오수식이 "효자헷징ㄷㄷ" 명언을 남겼고, 2월 20일엔 호영이 용덕에게 결혼 견제구를 던지며 방을 뒤집었다.',
    cast: ['jinsung', 'minyoung', 'hoyoung', 'yongdeok', 'soosik', 'nakkyung', 'kangwook'],
    bubbles: [
      { senderId: 'jinsung', senderName: '한진성12', time: '1/27 오전 9:06', text: '코스피 / 둠 / 스 / 데 / 이 / 했제 ㄱㄹㅇ' },
      { senderId: 'jinsung', senderName: '한진성12', time: '1/27 오전 9:25', text: '어라 떡상하노 / 숏 살리도 ㅜㅜㅜㅜ / 내 돈 이 녹 고 있 어 ㄱㄹㅇ' },
      { senderId: 'minyoung', senderName: 'Minyoung Lee', time: '2/6 오전 9:20', text: '엄마가 주식사자하실때 다 팔았어야됐는데 ㄱㄹㅇ', isMe: true },
      { senderId: 'soosik', senderName: '오수식12', time: '2/6 오전 9:36', text: 'ㅋㅋㅋㅋㄱㅋㅋㄲ 효자헷징ㄷㄷ' },
      { senderId: 'hoyoung', senderName: '[답장왕] 윤호영', time: '2/20 오후 2:48', text: '형님 저는 40에 하는게 목푭니다 ㅋㅋㅋㅋ 근데 용덕이형보다는 빨리할거같긴해요 ㄱㄹㅇ' },
      { senderId: 'yongdeok', senderName: '윤용덕 12', time: '2/20 오후 2:57', text: '미친놈인가 ㅋㅋㅋㅋㅋㅋㅋ' },
    ],
  },
  {
    id: 'mar-may-spring',
    month: 3,
    dateLabel: '03.02 — 05.27',
    title: '봄의 정적: 3월 8건 기적 & 서재우 청모 파토',
    subtitle: '회비 독촉으로 버틴 3월 → 4월 만우절 결혼 선언 → 5월 청모 눈물의 취소',
    category: 'wedding',
    categoryLabel: '봄의 소강기',
    accentColor: '#3B82F6',
    statChip: '3월 8건 · 5월 12건',
    summary:
      '3월 한 달간 전체 대화는 단 8건! 한진성의 회비 1년치 독촉과 민영의 "나 상습범인데 자동이체 언제 걸었지"로 끝났다. 4월 1일 만우절 낙경의 질문으로 서재우 6/21 결혼이 공식화되었지만, 형들이 모두 바쁜 탓에 6/5 청모는 결국 파토... 하지만 "12 따로 하나?"에 자헌이 "따로 했습니다 ㄱㄹㅇ"로 반전 펀치를 날렸다.',
    cast: ['jinsung', 'hoyoung', 'minyoung', 'jaewoo', 'nakkyung', 'jaheon'],
    bubbles: [
      { senderId: 'jinsung', senderName: '한진성12', time: '3/2 오후 10:12', text: '@[답장왕] 윤호영 호영아 그냥 회비 1년치 납부해 ㄱㄹㅇ' },
      { senderId: 'nakkyung', senderName: '최낙경', time: '4/1 오전 11:18', text: '재우야 결혼 해??ㄱㄹㅇ' },
      { senderId: 'jaewoo', senderName: '서재우', time: '5/27 오전 8:51', text: '아쉽지만 청모는 파토하겠습니다 ㅠㅠ 대신 모청 보내드립니다 ㅎㅎ' },
      { senderId: 'jaheon', senderName: '이자헌12', time: '5/27 오전 9:36', text: 'ㅋㅋㅋㅋㅋ 따로 했습미다 ㄱㄹㅇ' },
    ],
  },
  {
    id: 'jun-jaewoo-wedding',
    month: 6,
    dateLabel: '06.17 — 06.23',
    title: '서재우 결혼식 & 발리·제주 배신 & 30만 찬조 뒤풀이',
    subtitle: '수식 사회 × 문정 역전할머니맥주 × "AI는 허상이다 / 풀숏"',
    category: 'wedding',
    categoryLabel: '결혼 대첩 #2',
    accentColor: '#3B82F6',
    statChip: '6월 146건 · 찬조 30만원',
    summary:
      '결혼 D-4, 진성은 발리에서 "재우야 결혼식은 미안하다 발리 시원하네"를 날리고 수식은 제주 수국을 자랑하는 사이 재우는 야근으로 죽어가고 있었다. 6월 21일 본식엔 오수식이 사회를 맡았고, 새신랑 재우의 30만 원 찬조로 문정동 뒤풀이가 성대하게 열렸다! 이틀 뒤엔 진성의 "AI는 허상이다 / 8500 풀숏" vs 강욱의 "메모리기업 다니시는 분 맞아요~?" 명언 배틀이 펼쳐졌다.',
    cast: ['jaewoo', 'jinsung', 'soosik', 'minyoung', 'nakkyung', 'jaheon', 'kangwook', 'yongdeok', 'hoyoung'],
    bubbles: [
      { senderId: 'jinsung', senderName: '한진성12', time: '6/17 오전 10:00', text: '재우야 결혼식은 미안하다 ㄱㄹㅇ 발리 시원하네' },
      { senderId: 'jaewoo', senderName: '서재우', time: '6/17 오후 9:37', text: '지금 일에 치여서 살고있습니다 죽을맛이네요 직전에 ㄱㄹㅇ' },
      { senderId: 'jinsung', senderName: '한진성12', time: '6/21 오후 4:02', text: '재우님께서 30 찬조 하셨습니다 / 재우야 잘먹을게 남은것도 ㄱㄹㅇ' },
      { senderId: 'kangwook', senderName: '이강욱', time: '6/23 오후 4:16', text: '메모리기업 다니시는분 맞아요~?' },
    ],
  },
  {
    id: 'jul-300m-kospi',
    month: 7,
    dateLabel: '07.09 — 07.31',
    title: '회비 300만 돌파 × 무주 10주년 추진 × 파멸적 반등',
    subtitle: '52분 만에 리조트 2채 예약 완료 & "빤쓰라도 팔걸"',
    category: 'finance',
    categoryLabel: '공금 & 주식 시즌2',
    accentColor: '#00F5A0',
    statChip: '7월 322건 · 공금 300만원 돌파',
    summary:
      '7월 9일 회비 300만 원 돌파 인증샷과 함께 최낙경의 "10년차 안됐나 무주 리멤버 가자"가 터졌다. 행동대장 이자헌은 투표 종료 52분 만에 무주리조트 5인실 2채를 예약 완료! 한편 7월 말 진성은 숏에서 현금 0원 레버리지 풀매수로 인생배팅을 감행, 7월 31일 파멸적 반등에 "했제2"를 외쳤고 민영은 "빤쓰라도 팔걸"이라는 2026 불후의 명언을 남겼다.',
    cast: ['jinsung', 'nakkyung', 'jaheon', 'minyoung', 'hoyoung', 'younghoon', 'taeyang', 'yongdeok'],
    bubbles: [
      { senderId: 'jinsung', senderName: '한진성12', time: '7/9 오후 12:17', text: '어느덧 300만원 돌파해버렸는데요 한번 모이셔야죠' },
      { senderId: 'nakkyung', senderName: '최낙경', time: '7/9 오후 12:45', text: '10년차 안됐나 무주 리멤버 가자 ㅋㅋㅋㅋㅋㅋ' },
      { senderId: 'hoyoung', senderName: '[답장왕] 윤호영', time: '7/30 오전 11:02', text: '라고 하는거보니까 인버스다 ㄱㄹㅇ~~~' },
      { senderId: 'minyoung', senderName: 'Minyoung Lee', time: '7/31 오후 3:04', text: '후... 빤쓰라도 팔걸 고추가리는게 뭐라고 안팔았지...', isMe: true },
    ],
  },
  {
    id: 'aug-18-ai-night',
    month: 8,
    dateLabel: '08.18',
    title: '2026 최다 대화일(303건): 회칙 발동 & AI 바이브코딩 밤샘 특강',
    subtitle: '낮엔 「별첨 2. 재정 운영 세칙」 만장일치 · 밤엔 100억 바이브코더 컨설팅',
    category: 'ai',
    categoryLabel: '2026 PEAK DAY',
    accentColor: '#A855F7',
    statChip: '하루 303건 · 2026 1위',
    summary:
      '무주팸 2026년 하루 최다 대화량(303건)을 기록한 전설의 날! 낮에는 민영이 공식 회칙을 소환해 12분 만에 50만 원 이상 지출 투표 안건을 상정, 만장일치로 통과시켰다. 밤 10시 반부터는 "코딩 못하는데 AI파트로 이적+100억 할당"받은 진성이 "온프렘이 뭐에요 / GLM 5.2 똥꼬쇼"를 호소하자 토스 AI 팀장 민영이 실시간 무료 강의를 펼쳤고, 영훈은 "내 자리에 민영이형 어떻게 못앉히나"며 절규했다.',
    cast: ['minyoung', 'jinsung', 'younghoon', 'nakkyung', 'jaheon', 'jaewoo', 'soosik'],
    bubbles: [
      { senderId: 'minyoung', senderName: 'Minyoung Lee', time: '오후 1:38', text: '📢 [투표 안건] 「별첨 2. 재정 운영 세칙」 50만 원 이상 지출 건 승인 요청', isMe: true },
      { senderId: 'jinsung', senderName: '한진성12', time: '오후 7:24', text: '레스고 뿨킹 비치' },
      { senderId: 'jinsung', senderName: '한진성12', time: '오후 10:29', text: '코딩못하는데 저는 왜 AI파트로 이적된거죠 ㄱㄹㅇ 내년 투자 100억 할당 받았는데' },
      { senderId: 'minyoung', senderName: 'Minyoung Lee', time: '오후 10:54', text: '다 해줘 나 요즘 코딩 안해 / 지금 AI 세션 3개에 동시에 시켜놓고 노는중 ㄱㄹㅇ', isMe: true },
      { senderId: 'younghoon', senderName: '손영훈', time: '오후 10:59', text: '팁? 나 방금 머릿속으로 아 시바 내자리에 민영이형 어떻게 못앉히나 했는데' },
    ],
  },
  {
    id: 'aug-muju-homecoming',
    month: 8,
    dateLabel: '08.19 — 08.30',
    title: '무주 10주년 홈커밍 1박 2일 & 6시간 반 폭우 귀가',
    subtitle: '몽골 게르팅 · 공항 팩폭 대첩 · 나솔 오리탕 · 10년 전 재우 실종 미스터리',
    category: 'trip',
    categoryLabel: '2026 메인 이벤트',
    accentColor: '#00F5A0',
    statChip: '8월 857건 · 연중 최다',
    summary:
      '2026년 최대 하이라이트! 출발 전날 강욱의 "공항 좀 들렀다 오겠다" 선언은 용덕의 "하늘나라나 먼저 가고~" 팩폭으로 이어졌다. 골프 선발대(민영·낙경·자헌) 전야제에 이어 폭우 속 민들레2동 602·603호 집결, 나솔 오리탕집 무주오리 성지순례! 그리고 일요일 교회 출석을 위해 새벽 1시 반 출발해 휴게소 10번 들러 6시간 반 만에 도착한 민영의 대서사시와, 10년 전 사진 속 "재우는 뭐 타고 왔냐?" 미스터리까지 완벽한 10주년이었다.',
    cast: ['minyoung', 'jinsung', 'nakkyung', 'jaheon', 'kangwook', 'younghoon', 'yongdeok', 'hoyoung', 'jaewoo', 'taeyang'],
    bubbles: [
      { senderId: 'yongdeok', senderName: '윤용덕 12', time: '8/28 오전 8:09', text: '다 큰 어른이 공항에서 혼자 못 나오겠냐 왜 공항까지 가 ㄱㄹㅇ' },
      { senderId: 'yongdeok', senderName: '윤용덕 12', time: '8/28 오전 8:10', text: '하늘나라나 먼저 가고~ ㄱㄹㅇ' },
      { senderId: 'hoyoung', senderName: '[답장왕] 윤호영', time: '8/29 오후 3:13', text: '여기 나솔 모솔 그 오리탕집 아니에요??' },
      { senderId: 'minyoung', senderName: 'Minyoung Lee', time: '8/30 오전 8:59', text: '6시간반 걸려서 도착 ㄱㄹㅇ 휴게소&졸음쉼터 10번 들른듯 / 애들 둘 데리고 교회가는중 ㄱㄹㅇ', isMe: true },
      { senderId: 'nakkyung', senderName: '최낙경', time: '8/30 오후 1:01', text: '근데 재우는 뭐타고옴? ㅋㅋㅋㅋㅋ 무주 알바 가는 사진에 재우가 없어서' },
    ],
  },
  {
    id: 'sep-toss-socks',
    month: 9,
    dateLabel: '09.08 — 09.15',
    title: '닉스 지휘자 매경 3위 & 9/11 토스 본진 양말 보따리 사건',
    subtitle: 'AI 컨설팅 받으러 갔다가 냉동식품·치간칫솔·양말까지 싹쓸이',
    category: 'ai',
    categoryLabel: '레전드 짤방 사건',
    accentColor: '#FB923C',
    statChip: '9/11 하루 220건 · 2026 2위',
    summary:
      '9월 8일 한진성이 매일경제 뉴스 3위 "닉스 지휘자"로 등극하며 찬사를 받은 지 사흘 뒤! 9월 11일 토스 본진에 민영의 AI 컨설팅을 받으러 간 진성은 엄청난 토스 복지에 눈이 돌아 냉동식품·약·치간칫솔에 이어 양말까지 챙기며 "사내 게시판에 떠도 모른척 부탁드립니다"를 남겼다. 같은 날 강욱은 아셈타워 재우에게 연애 판별을 받고, 진성에게 컨퍼런스 자료 정독 현장을 제보하며 220건의 폭소를 만들었다.',
    cast: ['jinsung', 'minyoung', 'kangwook', 'jaewoo', 'younghoon', 'soosik', 'taeyang', 'nakkyung', 'jaheon'],
    bubbles: [
      { senderId: 'soosik', senderName: '오수식12', time: '9/8 오후 5:47', text: 'ㅋㅋㅋ 캬 매경 뉴스 3위' },
      { senderId: 'jinsung', senderName: '한진성12', time: '9/11 오후 2:15', text: '양말도 좀 가져가겠습니다 / 사내 게시판에 떠도 모른척 부탁드립니다 ㄱㄹㅇ' },
      { senderId: 'younghoon', senderName: '손영훈', time: '9/11 오후 2:20', text: 'ㅋㅋㅋㅋㅋㅋㅋㅋㅋ아니미친 양말까지 챙겨주는 회사가 있다? 보따리 싸서 나가는듯' },
      { senderId: 'soosik', senderName: '오수식12', time: '9/11 오후 2:22', text: '저거 챙겨서 당근하는거 아니야?' },
      { senderId: 'taeyang', senderName: '진태양', time: '9/11 오후 1:51', text: '크 토스 클래스가 다르네~ 토스 스삐릿!!' },
    ],
  },
  {
    id: 'oct-nov-iceage',
    month: 11,
    dateLabel: '10.08 — 11.30',
    title: '삼전 7.5억 충격 → 천룡인 청문회 → 50일 빙하기 (11월 0건!)',
    subtitle: '무주팸 7년 83개월 역사상 최초의 "월 대화 0건" 대멸종 사건',
    category: 'iceage',
    categoryLabel: '7년 최초 0건',
    accentColor: '#38BDF8',
    statChip: '11월 0건 · 50.0일 대침묵',
    summary:
      '10월 8일 호영이 던진 "삼전 성과급 최대 7.5억" 뉴스에 토스 민영까지 "추가수당 찔끔인데 ㅜ"라며 절규했고, 담배 타임에 등장한 서재우는 "천룡인" 밈과 함께 연말모임 잡기의 표적이 되었다. 호영이 야심차게 투표를 올리고 10월 12일 오전 9:50 강욱의 "다 가능할듯~"을 끝으로… 무주팸은 정확히 50일 동안 단 1건의 대화도 없는 7년 역사 최초의 0건 월(11월)을 기록했다!',
    cast: ['hoyoung', 'minyoung', 'jaewoo', 'jinsung', 'yongdeok', 'kangwook', 'nakkyung'],
    bubbles: [
      { senderId: 'hoyoung', senderName: '[답장왕] 윤호영', time: '10/8 오후 2:24', text: '삼성전자 반도체 성과급 내년 3월 말 지급… “연봉 8천만 원이면 최대 7.5억” ㄷㄷㄷ' },
      { senderId: 'jinsung', senderName: '한진성12', time: '10/8 오후 3:29', text: '형님 천룡인을 어떻게 봅니까 ㅜㅜ 그는 너무 높은 사람이 ㄱㄹㅇ' },
      { senderId: 'yongdeok', senderName: '윤용덕 12', time: '10/8 오후 3:40', text: '재우가 날짜 정하면 다들 맞추는걸로 ㄱㄹㅇ 당일까지 의심해야지~ ㄱㄹㅇ' },
      { senderId: 'kangwook', senderName: '이강욱', time: '10/12 오전 9:50', text: '다 가능할듯~  (…이후 50일간 완벽한 침묵 ❄️)' },
    ],
  },
  {
    id: 'dec-pangyo-venue',
    month: 12,
    dateLabel: '12.01 — 12.12',
    title: '호영의 고백 & 판교 "민햄 하우스 대관" 연말모임',
    subtitle: '발베니 · 중국술 · 아구찜 · 데블스플랜 1등 수식 · 다음 대관 15만원 지원 약속',
    category: 'gathering',
    categoryLabel: '연말 피날레',
    accentColor: '#FEE500',
    statChip: '12/9~12 420건 · 6인 근본러',
    summary:
      '12월 1일 낙경이 50일 빙하기를 깨고 등장! 12월 9일 호영이 첫 투자건(인터엑스) 공모가 눈물을 고백하자 형들의 응원과 자헌의 구원 등판이 이어졌고, 민영이 "나는 간보는 하남자 아니다"라며 판교 자택 대관 + 발베니 오픈을 선언했다. 당일 이탈 위기 속 용덕의 "강남이었어도 똑같았을 것 같아요"로 분위기를 살린 6인의 근본러(민영·진성·자헌·용덕·수식·재우)는 새벽 1시까지 데블스플랜(1등 수식·2등 용덕·3등 재우)을 불태웠다!',
    cast: ['minyoung', 'jinsung', 'jaheon', 'yongdeok', 'soosik', 'jaewoo', 'hoyoung', 'nakkyung', 'kangwook', 'younghoon', 'taeyang'],
    bubbles: [
      { senderId: 'hoyoung', senderName: '[답장왕] 윤호영', time: '12/9 오전 10:32', text: '형님... 첫투자건부터 터졌습니다... 쩐주형님들 돈이 좀 날아갔습니다 후웁..' },
      { senderId: 'minyoung', senderName: 'Minyoung Lee', time: '12/10 오전 12:24', text: '나는 간보는 하남자 아니다 ㄱㄹㅇ 발베니 한병 따자 ㄱㄹㅇ', isMe: true },
      { senderId: 'yongdeok', senderName: '윤용덕 12', time: '12/11 오후 3:57', text: '강남이었어도 똑같았을것 같아요 ㄱㄹㅇ~' },
      { senderId: 'jinsung', senderName: '한진성12', time: '12/11 오후 9:58', text: '1등 수식 2등 용덕 3등 재우' },
      { senderId: 'jinsung', senderName: '한진성12', time: '12/12 오후 6:44', text: 'ㅇㅈ 다음 대관 여시면 준비 비용 15 지원으로 열겠습니다 ㄱㄹ용' },
    ],
  },
  {
    id: 'dec-25-meta',
    month: 12,
    dateLabel: '12.25 22:14',
    title: '메타 피날레: "또 내 주특기 꺼내야되나 ㄱㄹㅇ"',
    subtitle: '한진성의 카톡 기본 결산 투척 → 1분 만에 대화 내보내기 → 이 웹페이지 탄생',
    category: 'meta',
    categoryLabel: 'META FINALE',
    accentColor: '#EC4899',
    statChip: '22:14 발동 → 22:15 Export',
    summary:
      '크리스마스 밤 9시 55분, 한진성이 카카오 기본 기능 "톡으로 꽉 채운 우리의 2026년"을 투척하자 19분 뒤 민영이 "아 이거 또 내 주특기 꺼내야되나 ㄱㄹㅇ"를 남기고 정확히 1분 뒤 채팅 로그 52,844줄을 내보냈다. 그리고 지금 여러분이 스크롤하고 있는 바로 이 미친 2026 결산 웹사이트가 탄생했다!',
    cast: ['jinsung', 'minyoung'],
    bubbles: [
      { senderId: 'jinsung', senderName: '한진성12', time: '오후 9:55', text: '톡으로 꽉 채운 우리의 2026년' },
      { senderId: 'minyoung', senderName: 'Minyoung Lee', time: '오후 10:14', text: '아 이거 / 또 내 주특기 꺼내야되나 / ㄱㄹㅇ', isMe: true },
    ],
  },
];

export const HALL_OF_FAME_SCENES: HallOfFameScene[] = [
  {
    id: 'airport-roast',
    title: '🏆 2026 팩폭 대상: "하늘나라나 먼저 가고~"',
    date: '2026.08.28 오전 8:07',
    category: 'roast',
    categoryLabel: '팩폭·디스',
    commentary: '무주 10주년 카풀을 빼고 "공항 좀 들렀다 오겠다"는 강욱에게 윤용덕이 1분 만에 2연타 KO 펀치를 날린 2026년 최고 타율의 티키타카.',
    baseApplause: 99,
    bubbles: [
      { senderId: 'kangwook', senderName: '이강욱', time: '08:07', text: '저도 이제 결혼해야해서 ㄱㄹㅇ 공항좀 들렀다 오겠습니다...' },
      { senderId: 'yongdeok', senderName: '윤용덕 12', time: '08:09', text: '다 큰 어른이 공항에서 혼자 못 나오겠냐 왜 공항까지 가 ㄱㄹㅇ' },
      { senderId: 'younghoon', senderName: '손영훈', time: '08:09', text: '용덕ㅋㅋㅋㅋㅋㅋㅋㅋ조지네걍ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ' },
      { senderId: 'kangwook', senderName: '이강욱', time: '08:10', text: '용덕아 먼저갈게 ㄱㄹㅇ' },
      { senderId: 'yongdeok', senderName: '윤용덕 12', time: '08:10', text: '하늘나라나 먼저 가고~ ㄱㄹㅇ' },
    ],
  },
  {
    id: 'kospi-19min',
    title: '📉 19분 만에 사망한 "코스피 둠스데이" 예언',
    date: '2026.01.27 오전 9:06 ~ 9:25',
    category: 'finance',
    categoryLabel: '주식·AI',
    commentary: '장 시작 6분 만에 자신만만하게 세로 드립으로 둠스데이를 선언했다가, 정확히 19분 뒤 실시간으로 녹아내린 한진성의 인간 역지표 전설.',
    baseApplause: 88,
    bubbles: [
      { senderId: 'jinsung', senderName: '한진성12', time: '09:06', text: '코스피 / 둠 / 스 / 데 / 이 / 했제 ㄱㄹㅇ' },
      { senderId: 'minyoung', senderName: 'Minyoung Lee', time: '09:25', text: '#한국 코스피 — 떡상중 ㄱㄹㅇ ㅋㅋㅋㅋㅋㅋㅋㅋ', isMe: true },
      { senderId: 'jinsung', senderName: '한진성12', time: '09:25', text: '어라 / 떡상하노 / 숏 살리도 ㅜㅜㅜㅜ' },
      { senderId: 'jinsung', senderName: '한진성12', time: '09:47', text: '내 돈 이 녹 고 있 어 ㄱㄹㅇ' },
      { senderId: 'hoyoung', senderName: '[답장왕] 윤호영', time: '14:17', text: '진성이형 살아있지...?' },
    ],
  },
  {
    id: 'toss-socks',
    title: '🧦 9/11 토스 본진 양말 보따리 털이 사건',
    date: '2026.09.11 오후 1:45 ~ 2:22',
    category: 'finance',
    categoryLabel: '주식·AI',
    commentary: 'AI 컨설팅을 핑계로 토스 본진에 입성한 한진성이 냉동식품·치간칫솔·양말까지 챙기며 무주팸 전원에게 대충격을 안긴 사건.',
    baseApplause: 94,
    bubbles: [
      { senderId: 'jinsung', senderName: '한진성12', time: '13:46', text: '좀 뽀려갈려고 ㄱㄹㅇ 형님 사내 게시판에 떠도 모른척 부탁드립니다 ㄱㄹㅇ' },
      { senderId: 'minyoung', senderName: 'Minyoung Lee', time: '13:46', text: '나라고 할게 ㄱㄹㅇ', isMe: true },
      { senderId: 'jinsung', senderName: '한진성12', time: '14:15', text: '(사진) 양말도 좀 가져가겠습니다' },
      { senderId: 'younghoon', senderName: '손영훈', time: '14:20', text: '아니미친 양말까지 챙겨주는 회사가 있다? 저기 털어서 보따리 싸서 나가는듯?;;' },
      { senderId: 'soosik', senderName: '오수식12', time: '14:22', text: '저거 챙겨서 당근하는거 아니야?' },
    ],
  },
  {
    id: 'vibe-coding-100b',
    title: '🤖 코딩 못하는데 AI파트 100억 할당받은 남자',
    date: '2026.08.18 오후 10:29 ~ 11:00',
    category: 'finance',
    categoryLabel: '주식·AI',
    commentary: '2026년 최다 대화일(303건)의 밤을 장식한 바이브코딩 밤샘 특강. "온프렘이 뭐에요"와 "내 자리에 민영이형"의 완벽한 하모니.',
    baseApplause: 91,
    bubbles: [
      { senderId: 'jinsung', senderName: '한진성12', time: '22:29', text: '코딩못하는데 저는 왜 AI파트로 이적된거죠 ㄱㄹㅇ 내년 투자 100억 할당받았는데' },
      { senderId: 'minyoung', senderName: 'Minyoung Lee', time: '22:42', text: '너넨 우리보다 심하게 온프렘만 쓰겠네 ㄷㄷ', isMe: true },
      { senderId: 'jinsung', senderName: '한진성12', time: '22:42', text: '그게 머에요 ㅋㅋㅋㄱ' },
      { senderId: 'minyoung', senderName: 'Minyoung Lee', time: '22:54', text: '다 해줘 나 요즘 코딩 안해 / 지금 AI 세션 3개에 동시에 시켜놓고 노는중 ㄱㄹㅇ', isMe: true },
      { senderId: 'younghoon', senderName: '손영훈', time: '22:59', text: '팁? 나 방금 머릿속으로 아 시바 내자리에 민영이형 어떻게 못앉히나 했는데' },
    ],
  },
  {
    id: 'married-life-quotes',
    title: '💍 유부남 3인의 리얼 토크: 전쟁 vs 휴전국 vs 미신고',
    date: '2026.02.03 & 08.18',
    category: 'wedding',
    categoryLabel: '결혼·유부',
    commentary: '결혼 직후 낙경의 "혼인신고 보류" 선언과, 8월 부부싸움 토크 중 터져 나온 유부남 3인의 레전드 비유.',
    baseApplause: 85,
    bubbles: [
      { senderId: 'nakkyung', senderName: '최낙경', time: '2/3 15:47', text: '혼인신고는 혹시 몰라서 안해뒀긴 해 ㄱㄹㅇ' },
      { senderId: 'nakkyung', senderName: '최낙경', time: '8/18 22:00', text: '일단 이혼은 아냐 아직 ㄱㄹ여' },
      { senderId: 'minyoung', senderName: 'Minyoung Lee', time: '8/18 22:00', text: '부부싸움 칼로물베기~ ㄱㄹㅇ', isMe: true },
      { senderId: 'jinsung', senderName: '한진성12', time: '8/18 22:00', text: '전쟁이던데요 ㄱㄹㅇ / 전 행복해 죽죠 ㄱㄹㅇ' },
      { senderId: 'minyoung', senderName: 'Minyoung Lee', time: '8/18 22:01', text: '나는 뭐 휴전국? ㄲㄹㅇ', isMe: true },
    ],
  },
  {
    id: 'forty-marriage-pitch',
    title: '⚾ 호영의 기습 결혼 견제구 → 용덕 즉각 응징',
    date: '2026.02.20 오후 2:48',
    category: 'roast',
    categoryLabel: '팩폭·디스',
    commentary: '평소 얌전하던 호영이 아무도 예상 못 한 타이밍에 용덕을 정조준해 던진 초고속 직구 견제구.',
    baseApplause: 82,
    bubbles: [
      { senderId: 'nakkyung', senderName: '최낙경', time: '14:27', text: '호영아 결혼 언제해' },
      { senderId: 'hoyoung', senderName: '[답장왕] 윤호영', time: '14:48', text: '형님 저는 40에 하는게 목푭니다 ㅋㅋㅋㅋㅋㅋㅋ' },
      { senderId: 'hoyoung', senderName: '[답장왕] 윤호영', time: '14:48', text: '근데 용덕이형보다는 빨리할거같긴해요 ㄱㄹㅇ' },
      { senderId: 'yongdeok', senderName: '윤용덕 12', time: '14:57', text: '미친놈인가 ㅋㅋㅋㅋㅋㅋㅋ' },
    ],
  },
  {
    id: 'celestial-dragon-jaewoo',
    title: '🐉 아셈타워 "천룡인 서재우" 연말모임 청문회',
    date: '2026.10.08 오후 3:21 ~ 3:55',
    category: 'roast',
    categoryLabel: '팩폭·디스',
    commentary: '담배 피러 나왔다가 8개월 치 불참 업보를 한꺼번에 정산당한 서재우. 과대라인 용덕의 "당일까지 의심"이 화룡점정.',
    baseApplause: 80,
    bubbles: [
      { senderId: 'minyoung', senderName: 'Minyoung Lee', time: '15:21', text: '재우 시발 ㅜ 담배필 시간은 있고 우리 볼 시간은 없고 ㅠ ㄱㄹ용', isMe: true },
      { senderId: 'jinsung', senderName: '한진성12', time: '15:29', text: '형님 천룡인을 어떻게 봅니까 ㅜㅜ 그는 너무 높은 사람이 ㄱㄹㅇ' },
      { senderId: 'jaewoo', senderName: '서재우', time: '15:32', text: '저는 연말모임 잡힌것 없으니 다됩니다 빨리 잡아주세요 ㄱㄹㅇ' },
      { senderId: 'hoyoung', senderName: '[답장왕] 윤호영', time: '15:39', text: '믿는사람 안계시죠? ㄱㄹㅇ' },
      { senderId: 'yongdeok', senderName: '윤용덕 12', time: '15:40', text: '당일까지 의심해야지~ ㄱㄹㅇ' },
    ],
  },
  {
    id: 'muju-6h-odyssey',
    title: '🌧️ 무주→판교 새벽 6시간 반 폭우 귀가 대서사시',
    date: '2026.08.30 오전 1:48 ~ 10:29',
    category: 'muju',
    categoryLabel: '무주·대관',
    commentary: '일요일 교회를 가기 위해 새벽 1시 반 폭우를 뚫고 출발, 휴게소·졸음쉼터 10회 정차 끝에 6시간 반 만에 도착해 교회에 간 진짜 광기.',
    baseApplause: 89,
    bubbles: [
      { senderId: 'minyoung', senderName: 'Minyoung Lee', time: '04:52', text: '휴게소 5번째는 들르는듯 자면서 가느라 아직 가는중 ㅋㅋㅋㅋ', isMe: true },
      { senderId: 'minyoung', senderName: 'Minyoung Lee', time: '06:33', text: '후 ㅅㅂ 30키로 남았다 무주 존나 머네 ㄱㄹㅇ', isMe: true },
      { senderId: 'minyoung', senderName: 'Minyoung Lee', time: '08:59', text: '6시간반 걸려서 도착 ㄱㄹㅇ 휴게소&졸음쉼터 10번 들른듯', isMe: true },
      { senderId: 'minyoung', senderName: 'Minyoung Lee', time: '10:16', text: '난 애들 둘 데리고 교회가는중 ㄱㄹㅇ', isMe: true },
      { senderId: 'younghoon', senderName: '손영훈', time: '10:29', text: '민영이형진짴ㅋㅋㅋㅋ개대단하네 귀가 6시간반ㅋㅋㅋㅋㅋㅋㅋㅋ' },
    ],
  },
  {
    id: 'underwear-stock',
    title: '🩲 효자헷징 & "빤쓰라도 팔걸" 2026 투자 철학 명언집',
    date: '2026.02.06 & 07.31',
    category: 'finance',
    categoryLabel: '주식·AI',
    commentary: '월스트리트 교과서엔 절대 실리지 않을 무주팸만의 두 가지 투자 명언: 엄마 매수 신호 = 효자헷징, 그리고 빤쓰 풀매수 철학.',
    baseApplause: 84,
    bubbles: [
      { senderId: 'minyoung', senderName: 'Minyoung Lee', time: '2/6 09:20', text: '엄마가 주식사자하실때 다 팔았어야됐는데 ㄱㄹㅇ', isMe: true },
      { senderId: 'soosik', senderName: '오수식12', time: '2/6 09:36', text: 'ㅋㅋㅋㅋㄱㅋㅋㄲ 효자헷징ㄷㄷ' },
      { senderId: 'jinsung', senderName: '한진성12', time: '7/31 14:59', text: '그나저나 빤스팔아서 사신분들 190~210 정조준입니다 ㄱㄹㅇ' },
      { senderId: 'minyoung', senderName: 'Minyoung Lee', time: '7/31 15:04', text: '후... 빤쓰라도 팔걸 고추가리는게 뭐라고 안팔았지...', isMe: true },
    ],
  },
  {
    id: 'jinju-envy-explosion',
    title: '❄️ 진주 전야제 부러움 폭발 & 신랑의 마지막 당부',
    date: '2026.01.23 오후 11:10 ~ 11:24',
    category: 'wedding',
    categoryLabel: '결혼·유부',
    commentary: '진주 파티룸에서 2차 달리는 7인방을 보며 서울에서 폭설과 함께 절규한 민영과, 하객들의 생존을 걱정한 신랑 최낙경.',
    baseApplause: 78,
    bubbles: [
      { senderId: 'minyoung', senderName: 'Minyoung Lee', time: '23:11', text: '진짜 개브럽다 / 시발 / 시발!!!! / 나는!!! / 개샛ㅅㄱ긱들 ㅠ', isMe: true },
      { senderId: 'jinsung', senderName: '한진성12', time: '23:11', text: '오세여 ㅋ' },
      { senderId: 'nakkyung', senderName: '최낙경', time: '23:24', text: '그래도 내려온 김에 결혼식장은 꼭 들러 다들… ㄱㄹㅇ' },
      { senderId: 'minyoung', senderName: 'Minyoung Lee', time: '1/24 06:05', text: '이거맞냐 결혼식 갈라고 6시 기상 맞냐! ㄱㄹㅇ', isMe: true },
    ],
  },
];

export const AWARDS_2026: AwardItem[] = [
  {
    id: 'mvp',
    trophy: '🏆',
    title: '2026 올해의 대상 (MVP)',
    subtitle: '무주팸 7년 왕좌 수성 + 판교 대관 + 주특기 결산 제작',
    winnerId: 'minyoung',
    winnerName: '이민영 (Minyoung Lee)',
    runnerUp: '한진성 (782건 · 단 46건 차!)',
    statProof: '828건 (26.9%) · ㄱㄹㅇ 151회 · 새벽 23건',
    citation: '7년 연속 발화량 1위, 회칙 발동, 무료 AI 컨설팅, 6시간 반 폭우 운전, 판교 자택 대관, 그리고 12/25 밤 이 웹사이트 제작까지 2026년을 지배했다.',
    color: '#FEE500',
  },
  {
    id: 'gry-addict',
    trophy: '🧬',
    title: 'ㄱㄹㅇ 하이퍼인플레이션상',
    subtitle: '3.7마디마다 1번 ㄱㄹㅇ를 찍는 절대 중독자',
    winnerId: 'jaheon',
    winnerName: '이자헌',
    runnerUp: '윤용덕 (23.5%) · 이민영 (총량 151회)',
    statProof: '발화 대비 27.3% (70회 / 256건)',
    citation: '2026년 무주팸 ㄱㄹㅇ 비율 역대 최고치(17.67%, 543회) 돌파의 일등 공신. 문장 끝 마침표 대신 ㄱㄹㅇ를 의무 장착한다.',
    color: '#00F5A0',
  },
  {
    id: 'spicy-king',
    trophy: '🌶️',
    title: '언어의 연금술사 (매운맛)상',
    subtitle: '방 전체 욕설의 과반(53.7%)을 홀로 담당',
    winnerId: 'minyoung',
    winnerName: '이민영 (Minyoung Lee)',
    runnerUp: '한진성 (18건) · 손영훈 (비율 2위 3.05%)',
    statProof: '엄격 집계 36건 (발화 중 4.35%)',
    citation: '진주 부러움, 근로소득 절망, 무주 폭우 운전, 삼전 7.5억 뉴스 앞에서 누구보다 솔직하고 구수한 감정을 표출했다.',
    color: '#FF4D6D',
  },
  {
    id: 'pure-angel',
    trophy: '🕊️',
    title: '청정 무공해 천사상',
    subtitle: '1년 365일 단 한 번의 욕설도 허용치 않은 4인방',
    winnerId: 'soosik',
    winnerName: '오수식 · 서재우 · 윤호영 · 진태양',
    statProof: '엄격 욕설 0건 (진태양은 ㄱㄹㅇ도 0건!)',
    citation: '거친 무주팸 생태계 속에서 언어 품격을 사수한 청정 4인방. 특히 진태양은 욕설 0 + ㄱㄹㅇ 0의 완벽한 무공해 구역!',
    color: '#38BDF8',
  },
  {
    id: 'mip',
    trophy: '🚀',
    title: '2026 떡상 어워드 (MIP)',
    subtitle: '작년 꼴찌에서 올해 TOP 5로 수직 점프',
    winnerId: 'kangwook',
    winnerName: '이강욱',
    runnerUp: '손영훈 (10위→7위, +3계단)',
    statProof: '2025 11위(89건) → 2026 5위(184건, +107%)',
    citation: '몽골 게르팅, 공항 긴급출동, 감사팀 전배까지 2026년 가장 화려한 캐릭터 서사를 써내며 6계단 수직 상승!',
    color: '#A855F7',
  },
  {
    id: 'roast-king',
    trophy: '🎯',
    title: '올해의 촌철살인 팩폭상',
    subtitle: '단 두 문장으로 단톡방을 초토화시킨 스나이퍼',
    winnerId: 'yongdeok',
    winnerName: '윤용덕',
    runnerUp: '윤호영 ("용덕이형보단 빨리 결혼")',
    statProof: '8/28 "다 큰 어른이..." → "하늘나라나 먼저 가고~"',
    citation: '말수는 아끼되 쏠 때마다 헤드샷! 2026년 최강 타율의 팩폭과 판교 편의점 풀셔틀 의리까지 겸비했다.',
    color: '#14B8A6',
  },
  {
    id: 'engine',
    trophy: '🔥',
    title: '무주팸 심폐소생술사 (엔진상)',
    subtitle: '출석왕 · 대화 시작왕 · 사진왕 트리플 크라운',
    winnerId: 'jinsung',
    winnerName: '한진성',
    runnerUp: '최낙경 (대화 시작 15회 · 50일 빙하기 해빙)',
    statProof: '출석 59일 · 시작 23회 · 사진 44장 · 통산 2위 등극',
    citation: '코스피 둠스데이부터 AX 100억, 토스 양말 털이까지 쉬지 않고 불씨를 지펴 무주팸의 심장을 뛰게 한 최고의 총무.',
    color: '#FB7185',
  },
  {
    id: 'laugh-machine',
    trophy: '🤣',
    title: '인간 리액션 머신상',
    subtitle: '2마디 중 1마디가 웃음 + 최장 19연타 ㅋㅋㅋ',
    winnerId: 'younghoon',
    winnerName: '손영훈',
    runnerUp: '최낙경 (웃음 117회 · 27.3%)',
    statProof: '웃음 비율 50.4% · 최장 19연타 ㅋ',
    citation: '어떤 드립이 나와도 가장 먼저 터져주고, IMAX 기저귀와 하닉망 절규로 2026년 타율 100% 리액션을 보여줬다.',
    color: '#FB923C',
  },
  {
    id: 'action-leader',
    trophy: '⚡',
    title: '빛의 속도 행동대장상',
    subtitle: '투표 종료 52분 만에 무주 리조트 2채 결제',
    winnerId: 'jaheon',
    winnerName: '이자헌',
    runnerUp: '최낙경 (진주 호랑이다찌 & 픽업 총괄)',
    statProof: '진주 숙소·무주 리조트·연말모임 3연속 총괄',
    citation: '무주팸이 실제로 얼굴을 볼 수 있었던 결정적 이유. 예약·서치·정산까지 군말 없이 해결하는 진정한 행동대장.',
    color: '#34D399',
  },
  {
    id: 'hermit-master',
    trophy: '🌙',
    title: '신비주의 은둔고수상',
    subtitle: '1년에 11마디만 남기고 경매장으로 사라진 사나이',
    winnerId: 'taeyang',
    winnerName: '진태양',
    runnerUp: '서재우 (언급 56회 아셈타워 천룡인)',
    statProof: '11건 · 평균 24.1자(1위) · ㄱㄹㅇ 0%',
    citation: '한 마디를 써도 장문으로 정성껏! 12월 14일 경매 최종 준비를 선언하며 2027년 최대 궁금증 떡밥을 투척했다.',
    color: '#60A5FA',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    quote: '혼인신고는 혹시 몰라서 안해뒀긴 해 ㄱㄹㅇ',
    dateHint: '2026년 2월 3일',
    contextHint: '결혼식 10일 뒤에 남긴 레전드 유부남 드립',
    options: [
      { id: 'nakkyung', name: '최낙경' },
      { id: 'jaewoo', name: '서재우' },
      { id: 'minyoung', name: '이민영' },
      { id: 'jinsung', name: '한진성' },
    ],
    correctId: 'nakkyung',
    explanation: '1월 24일 진주 결혼식 직후, 민영이 "아직 구라같은데"라고 하자 최낙경이 날린 명대사!',
  },
  {
    id: 2,
    quote: '다 큰 어른이 공항에서 혼자 못 나오겠냐 왜 공항까지 가 ㄱㄹㅇ',
    dateHint: '2026년 8월 28일',
    contextHint: '무주 여행 카풀 펑크 소식을 듣자마자 날린 일격',
    options: [
      { id: 'minyoung', name: '이민영' },
      { id: 'yongdeok', name: '윤용덕' },
      { id: 'jinsung', name: '한진성' },
      { id: 'younghoon', name: '손영훈' },
    ],
    correctId: 'yongdeok',
    explanation: '윤용덕의 2026 최고 팩폭! 직후 "하늘나라나 먼저 가고~"까지 2연타를 완성했다.',
  },
  {
    id: 3,
    quote: '효자헷징ㄷㄷ',
    dateHint: '2026년 2월 6일',
    contextHint: '"엄마가 주식 사자 하실 때 다 팔았어야 됐는데"에 달린 댓글',
    options: [
      { id: 'hoyoung', name: '윤호영' },
      { id: 'soosik', name: '오수식' },
      { id: 'jaheon', name: '이자헌' },
      { id: 'kangwook', name: '이강욱' },
    ],
    correctId: 'soosik',
    explanation: '명언 제조기 오수식의 작품! 9월엔 진성의 토스 양말을 보고 "당근하는거 아니야?"도 남겼다.',
  },
  {
    id: 4,
    quote: '형님 저는 40에 하는게 목푭니다 ㅋㅋㅋㅋ 근데 용덕이형보다는 빨리할거같긴해요 ㄱㄹㅇ',
    dateHint: '2026년 2월 20일',
    contextHint: '주식 질문 직후 날아온 결혼 질문에 대한 역습',
    options: [
      { id: 'kangwook', name: '이강욱' },
      { id: 'jaheon', name: '이자헌' },
      { id: 'hoyoung', name: '윤호영' },
      { id: 'jaewoo', name: '서재우' },
    ],
    correctId: 'hoyoung',
    explanation: '[답장왕] 윤호영의 기습 견제구! 9분 만에 윤용덕의 "미친놈인가"를 이끌어냈다.',
  },
  {
    id: 5,
    quote: '후... 빤쓰라도 팔걸 고추가리는게 뭐라고 안팔았지...',
    dateHint: '2026년 7월 31일',
    contextHint: '코스피 파멸적 반등 직후 빤스 풀매수 얘기에 남긴 한탄',
    options: [
      { id: 'jinsung', name: '한진성' },
      { id: 'minyoung', name: '이민영' },
      { id: 'nakkyung', name: '최낙경' },
      { id: 'younghoon', name: '손영훈' },
    ],
    correctId: 'minyoung',
    explanation: '이민영의 2026년 투자 철학 명언! 진성의 "빤스 팔아서 사신 분들"에 화답했다.',
  },
  {
    id: 6,
    quote: '팁? 나 방금 머릿속으로 아 시바 내자리에 민영이형 어떻게 못앉히나 했는데',
    dateHint: '2026년 8월 18일',
    contextHint: '진성이 사내 AI 팁을 물어보자 같은 하닉망 동지가 남긴 절규',
    options: [
      { id: 'soosik', name: '오수식' },
      { id: 'younghoon', name: '손영훈' },
      { id: 'kangwook', name: '이강욱' },
      { id: 'yongdeok', name: '윤용덕' },
    ],
    correctId: 'younghoon',
    explanation: '손영훈의 2026년 최고 펀치라인! "하닉망 써야 돼서 진성이랑 상황 똑같음"과 함께 폭발.',
  },
  {
    id: 7,
    quote: '크 토스 클래스가 다르네~ 토스 스삐릿!!',
    dateHint: '2026년 9월 11일',
    contextHint: '한진성이 토스 본진 복지를 터는 인증샷에 남긴 감탄사',
    options: [
      { id: 'taeyang', name: '진태양' },
      { id: 'jaheon', name: '이자헌' },
      { id: 'jaewoo', name: '서재우' },
      { id: 'hoyoung', name: '윤호영' },
    ],
    correctId: 'taeyang',
    explanation: '연 11마디 은둔고수 진태양의 2026년 최고 텐션 발화! (11마디 중 무려 2마디를 토스 복지에 썼다)',
  },
  {
    id: 8,
    quote: '레스고 뿨킹 비치',
    dateHint: '2026년 8월 18일',
    contextHint: '무주 행사 비용 지원 투표가 만장일치 통과되자 터진 환호성',
    options: [
      { id: 'minyoung', name: '이민영' },
      { id: 'jinsung', name: '한진성' },
      { id: 'nakkyung', name: '최낙경' },
      { id: 'yongdeok', name: '윤용덕' },
    ],
    correctId: 'jinsung',
    explanation: '한진성의 글로벌 품격(?) 환호성! 민영의 "만장일치 레쓰고네요" 바로 밑에 달렸다.',
  },
];

export const PREDICTIONS_2027 = [
  {
    icon: '💒',
    title: '무주팸 3호 품절남 탄생?',
    desc: '1월 낙경, 6월 재우에 이어 "저도 이제 결혼해야 해서"를 외친 강욱이 2027년 청첩장 배턴을 이어받을 것인가!',
    probability: '78%',
    color: '#A855F7',
  },
  {
    icon: '🏠',
    title: '민햄 하우스 2차 대관 성사',
    desc: '총무 한진성이 공식 약속한 "준비 비용 15만 원 지원" 대관 패키지 가동 + 발베니 2호병 오픈 유력.',
    probability: '94%',
    color: '#FEE500',
  },
  {
    icon: '🧬',
    title: 'ㄱㄹㅇ 인플레이션 20% 돌파',
    desc: '11.8%(2020) → 17.67%(2026) 우상향 곡선 지속 시, 2027년엔 5마디당 1번 ㄱㄹㅇ 시대 개막. 진태양의 0% 방어 여부가 관전 포인트.',
    probability: '86%',
    color: '#00F5A0',
  },
  {
    icon: '🤖',
    title: '한진성 AI 100억 팀장 승격 & 풀숏 시즌 3',
    desc: 'GLM 5.2 똥꼬쇼를 넘어 자체 에이전트 완성! 단, 코스피 숏을 외치는 날은 여전히 무주팸 공식 매수 신호로 활용될 예정.',
    probability: '99%',
    color: '#FF4D6D',
  },
  {
    icon: '📈',
    title: '호영 2호 투자 대박 & [답장왕] 명예 회복',
    desc: '형들의 "더 큰 게 온다!" 저주 아닌 축복 발동! 2027년엔 대박 엑시트와 함께 답장 속도 60초대 복귀 기원.',
    probability: '88%',
    color: '#F59E0B',
  },
  {
    icon: '❄️',
    title: '11월 빙하기 재발 방지 캠페인',
    desc: '2026년 11월 "0건"의 흑역사를 되풀이하지 않기 위해, 2027년 11월 1일엔 누가 먼저든 "생존신고 ㄱㄹㅇ" 1건 의무 발사!',
    probability: '100%',
    color: '#38BDF8',
  },
];
