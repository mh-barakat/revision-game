import React, { useEffect, useRef, useState } from "react";
import { Home, BookOpen, Lightbulb, Volume2, VolumeX, Maximize, RotateCcw, Trophy, CheckCircle2, XCircle, Play, ChevronRight, Megaphone, User, GraduationCap, Star, Flame } from "lucide-react";

// ===== EDIT HERE — TEACHER CONFIG =====
const CONFIG = {
  title: "Grammar & Vocabulary Challenge",
  subtitle: "Units 1–4 • Grade 10 English",
  teacherName: "اعداد الأستاذ : محمد بركات",
};

// ===== EDIT HERE — QUESTIONS (28) =====
// answer = index of the correct option (0, 1 or 2). Keep exactly 3 options.
// explanation = English. explanationAr = brief Arabic. hint = short clue.
// boldWord = the bold vocabulary word in the question, shown in BOLD.
// special: "double" = points x2 • "bonus" = +10 • "comment" = Comment Challenge +5 • "nohint" = no Hint.
type Question = { unit: number; type: "Grammar" | "Vocabulary" | "Writing"; q: string; options: string[]; answer: number; explanation: string; explanationAr: string; hint: string; hintAr?: string; special?: string; keyword?: string; boldWord?: string };
const QUESTIONS: Question[] = [
  // ===== UNIT 1 — Egypt's Heritage — Past Continuous with Past Simple =====
  { unit: 1, type: "Grammar", q: "While I ___ home, I saw a shooting star.", options: ["walk", "was walking", "walked"], answer: 1, explanation: "Past Continuous for the long action + Past Simple for the short action: was walking / saw.", explanationAr: "ماضٍ مستمر للحدث الطويل + ماضٍ بسيط للحدث القصير.", hint: "“While” + a long action in the past." },
  { unit: 1, type: "Grammar", q: "They ___ football when it started to rain.", options: ["play", "played", "were playing"], answer: 2, explanation: "Past Continuous: were + verb-ing for the long action interrupted by Past Simple.", explanationAr: "ماضٍ مستمر للحدث الطويل الذي قطعه ماضٍ بسيط.", hint: "The long action was in progress when it rained." },
  { unit: 1, type: "Grammar", q: "I ___ a book when the doorbell rang.", options: ["read", "was reading", "reads"], answer: 1, explanation: "Past Continuous for the long action (was reading) + Past Simple for the short action (rang).", explanationAr: "ماضٍ مستمر للحدث الطويل + ماضٍ بسيط للحدث القصير.", hint: "The reading was in progress when the bell rang." },
  { unit: 1, type: "Vocabulary", q: "BOLD VOCAB — “heritage” means:", options: ["history, traditions and values passed down", "new buildings", "food"], answer: 0, explanation: "Heritage = history, traditions and values passed down.", explanationAr: "heritage تعني التراث: تاريخ وتقاليد وقيم تنتقل عبر الأجيال.", hint: "Think of what we receive from our ancestors.", boldWord: "heritage" },
  { unit: 1, type: "Vocabulary", q: "BOLD VOCAB — “monuments” are:", options: ["small shops", "rivers", "historical buildings of importance"], answer: 2, explanation: "Monuments = historical buildings of importance.", explanationAr: "monuments تعني الآثار: مبانٍ تاريخية مهمة.", hint: "Think of famous old buildings.", boldWord: "monuments" },
  { unit: 1, type: "Vocabulary", q: "REVIEW 1 — Our ancestors worked with vision and determination. They had…", options: ["clear goals and strong will", "poor eyesight", "no goals"], answer: 0, explanation: "Vision and determination = clear goals and strong will.", explanationAr: "الرؤية والعزيمة تعني أهدافًا واضحة وإرادة قوية.", hint: "Vision = clear goals; determination = strong will." },
  { unit: 1, type: "Vocabulary", q: "DEFINITION — “civilization” =", options: ["a small village", "a river", "great and lasting achievements of a society"], answer: 2, explanation: "Civilization = great and lasting achievements of a society.", explanationAr: "civilization تعني الحضارة: إنجازات عظيمة ودائمة لمجتمع.", hint: "Think of a great society and its achievements.", special: "double" },

  // ===== UNIT 2 — Hands Help, Hearts Care — Modal verbs =====
  { unit: 2, type: "Grammar", q: "You ___ wear a helmet when riding a motorbike. It's the law.", options: ["should", "must", "shouldn't"], answer: 1, explanation: "Must = rules / law. Modal + infinitive without “to”.", explanationAr: "must للقواعد والقانون، والفعل الناقص + مصدر دون to.", hint: "It is the law — no choice." },
  { unit: 2, type: "Grammar", q: "You ___ eat so much sugar. It's not healthy.", options: ["shouldn't", "must", "have to"], answer: 0, explanation: "Shouldn't = advice not to do something.", explanationAr: "shouldn't للنصيحة بعدم فعل شيء.", hint: "This is advice about health." },
  { unit: 2, type: "Grammar", q: "Drivers ___ use phones while driving.", options: ["should", "have to", "mustn't"], answer: 2, explanation: "Mustn't = prohibition. Modal + infinitive without “to”.", explanationAr: "mustn't للمنع، والفعل الناقص + مصدر دون to.", hint: "It is forbidden." },
  { unit: 2, type: "Vocabulary", q: "BOLD VOCAB — A “volunteer” is:", options: ["a paid worker", "a driver", "a person who works without pay to help others"], answer: 2, explanation: "A volunteer works without pay to help others.", explanationAr: "volunteer متطوع: يعمل دون أجر لمساعدة الآخرين.", hint: "Think of helping without pay.", boldWord: "volunteer" },
  { unit: 2, type: "Vocabulary", q: "BOLD VOCAB — “obligation” means:", options: ["a game", "something you must do", "a holiday"], answer: 1, explanation: "Obligation = something you must do.", explanationAr: "obligation تعني واجب: شيء يجب عليك فعله.", hint: "Think of a duty you must do.", boldWord: "obligation" },
  { unit: 2, type: "Vocabulary", q: "REVIEW 1 — She showed enormous courage when she ___ him from the fire.", options: ["rescued", "pretend", "reserved"], answer: 0, explanation: "Rescued = saved him from the fire.", explanationAr: "rescued أنقذته من النار.", hint: "She saved him from danger." },
  { unit: 2, type: "Vocabulary", q: "DEFINITION — “community” =", options: ["one person", "people who live in same area or have something in common", "a building"], answer: 1, explanation: "Community = people who live in the same area or have something in common.", explanationAr: "community تعني المجتمع: أناس يعيشون في نفس المكان أو يجمعهم شيء مشترك.", hint: "Think of neighbours who share a place.", special: "bonus" },
  { unit: 2, type: "Writing", q: "WRITING CHALLENGE — Write a sentence using the word “volunteer”.", options: [], answer: 0, explanation: "Model answer: I want to volunteer to help my community.", explanationAr: "إجابة نموذجية: أريد أن أتطوع لمساعدة مجتمعي.", hint: "Think of helping others without pay.", hintAr: "فكّر في مساعدة الآخرين دون أجر.", special: "writing", keyword: "volunteer", boldWord: "volunteer" },

  // ===== UNIT 3 — Truth VS Lies — If Conditionals Zero, 1 and 2 =====
  { unit: 3, type: "Grammar", q: "If you mix red and blue, you ___ purple.", options: ["will get", "get", "would get"], answer: 1, explanation: "Zero Conditional: If + Present Simple, Present Simple — a general truth.", explanationAr: "الشرط الصفري: If + مضارع بسيط، مضارع بسيط — حقيقة عامة.", hint: "Mixing colours is always true." },
  { unit: 3, type: "Grammar", q: "If it rains tomorrow, we ___ stay at home.", options: ["would", "stay", "will"], answer: 2, explanation: "1st Conditional: If + Present Simple, will + infinitive — a real future possibility.", explanationAr: "الشرط الأول: If + مضارع بسيط، will + مصدر — احتمال حقيقي في المستقبل.", hint: "A real future possibility uses “will”.", },
  { unit: 3, type: "Grammar", q: "If I had more free time, I ___ learn Spanish.", options: ["will", "would", "learn"], answer: 1, explanation: "2nd Conditional: If + Past Simple, would + infinitive — an impossible dream.", explanationAr: "الشرط الثاني: If + ماضٍ بسيط، would + مصدر — حلم غير ممكن الآن.", hint: "An impossible dream uses “would”.", },
  { unit: 3, type: "Writing", q: "WRITING CHALLENGE — Write a sentence using the word “deceive”.", options: [], answer: 0, explanation: "Model answer: Don't deceive your friends.", explanationAr: "إجابة نموذجية: لا تخدع أصدقاءك.", hint: "Think of a trick that is not true.", hintAr: "فكّر في خدعة غير حقيقية.", special: "writing", keyword: "deceive", boldWord: "deceive" },
  { unit: 3, type: "Vocabulary", q: "BOLD VOCAB — “reputation” means:", options: ["how people see you", "a car", "a school"], answer: 0, explanation: "Reputation = how people see you because you keep promises.", explanationAr: "reputation تعني السمعة: كيف يراك الناس لأنك تفي بوعودك.", hint: "Think of what people think about you.", boldWord: "reputation" },
  { unit: 3, type: "Grammar", q: "REVIEW 1 — If she ___ harder, she will pass.", options: ["study", "studies", "studied"], answer: 1, explanation: "1st Conditional: If + Present Simple (studies), will + infinitive.", explanationAr: "الشرط الأول: If + مضارع بسيط، will + مصدر.", hint: "1st Conditional: If + Present Simple.", special: "nohint" },
  { unit: 3, type: "Vocabulary", q: "DEFINITION — “rumor” =", options: ["a true fact", "a book", "a story that may not be true, passed from person to person"], answer: 2, explanation: "A rumor is a story that may not be true, passed from person to person.", explanationAr: "rumor تعني شائعة: قصة قد لا تكون صحيحة تنتقل بين الناس.", hint: "Think of a story people pass on — it may not be true." },
  { unit: 3, type: "Writing", q: "WRITING CHALLENGE — Write a sentence using the word “rumor”.", options: [], answer: 0, explanation: "Model answer: Don't believe every rumor you hear.", explanationAr: "إجابة نموذجية: لا تصدق كل إشاعة تسمعها.", hint: "Think of a story people pass on that may not be true.", hintAr: "فكّر في قصة يتناقلها الناس وقد لا تكون صحيحة.", special: "writing", keyword: "rumor", boldWord: "rumor" },

  // ===== UNIT 4 — Save and Shine — Verbs + to + Infinitive / Gerund =====
  { unit: 4, type: "Grammar", q: "She enjoys ___ novels.", options: ["to read", "read", "reading"], answer: 2, explanation: "Enjoy + gerund (verb-ing).", explanationAr: "enjoy + gerund: فعل + ing.", hint: "Enjoy + -ing." },
  { unit: 4, type: "Grammar", q: "He promised ___ me with the project.", options: ["help", "to help", "helping"], answer: 1, explanation: "Promise + to + infinitive.", explanationAr: "promise + to + مصدر الفعل.", hint: "Promise goes with “to”.", },
  { unit: 4, type: "Grammar", q: "They avoid ___ junk food.", options: ["to eat", "eating", "eat"], answer: 1, explanation: "Avoid + gerund (verb-ing).", explanationAr: "avoid + gerund: فعل + ing.", hint: "Avoid + -ing." },
  { unit: 4, type: "Vocabulary", q: "BOLD VOCAB — “sustainable” means:", options: ["expensive", "able to continue without causing damage to the environment", "fast"], answer: 1, explanation: "Sustainable = able to continue without causing damage to the environment.", explanationAr: "sustainable تعني مستدام: يستمر دون إيذاء البيئة.", hint: "Think of protecting the environment for the future.", boldWord: "sustainable" },
  { unit: 4, type: "Vocabulary", q: "BOLD VOCAB — “renewable” means:", options: ["something that can be replaced naturally", "cannot be replaced", "harmful"], answer: 0, explanation: "Renewable = something that can be replaced naturally.", explanationAr: "renewable تعني متجدد: يمكن تعويضه طبيعيًا.", hint: "Think of energy nature replaces.", boldWord: "renewable" },
  { unit: 4, type: "Grammar", q: "REVIEW 1 — She decided ___ abroad after graduation.", options: ["going", "goes", "to go"], answer: 2, explanation: "Decide + to + infinitive.", explanationAr: "decide + to + مصدر الفعل.", hint: "Decide goes with “to”.", },
  { unit: 4, type: "Vocabulary", q: "DEFINITION — “misinformation” =", options: ["true news", "information meant to make people believe something false", "a game"], answer: 1, explanation: "Misinformation = information meant to make people believe something false.", explanationAr: "misinformation تعني معلومات مضللة: تجعل الناس يصدقون شيئًا كاذبًا.", hint: "Think of false information." },
  { unit: 4, type: "Writing", q: "WRITING CHALLENGE — Write a sentence using the word “sustainable”.", options: [], answer: 0, explanation: "Model answer: We need a sustainable future.", explanationAr: "إجابة نموذجية: نحتاج إلى مستقبل مستدام.", hint: "Think of protecting the environment for the future.", hintAr: "فكّر في حماية البيئة للمستقبل.", special: "writing", keyword: "sustainable", boldWord: "sustainable" },
];

// Fisher-Yates shuffle, applied at BOTH levels on every new game:
// first the order of the 4 units is shuffled, then the questions are
// shuffled inside each unit. QUESTIONS is the ORIGINAL grouped source and
// is NEVER mutated: every call builds fresh copies. Questions never move
// across units, writing challenges stay attached to their own unit, and
// choice order is never changed. The returned board is also forced to
// differ from the previous board (different unit order AND a different
// question order inside at least one unit) so two consecutive Starts
// never show the same order in testing.
function shuffleCopy<T>(list: T[]): T[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function buildFreshBoard(list: Question[], prevBoard?: Question[]): Question[] {
  const prevUnitOrder = prevBoard ? Array.from(new Set(prevBoard.map((q) => q.unit))) : [];
  const prevKeyByUnit = new Map<number, string>();
  if (prevBoard) {
    for (const unit of [1, 2, 3, 4]) {
      prevKeyByUnit.set(unit, prevBoard.filter((q) => q.unit === unit).map((q) => q.q).join("||"));
    }
  }
  for (let attempt = 0; attempt < 30; attempt++) {
    const unitOrder = shuffleCopy([1, 2, 3, 4]);
    const shuffled: Question[] = [];
    for (const unit of unitOrder) {
      // filter() returns a fresh array; shuffleCopy copies again, so the
      // ORIGINAL QUESTIONS array is never mutated.
      shuffled.push(...shuffleCopy(list.filter((q) => q.unit === unit)));
    }
    if (!prevBoard) return shuffled;
    const unitOrderChanged = unitOrder.join(",") !== prevUnitOrder.join(",");
    const anyUnitOrderChanged = [1, 2, 3, 4].some((unit) => {
      const key = shuffled.filter((q) => q.unit === unit).map((q) => q.q).join("||");
      return key !== prevKeyByUnit.get(unit);
    });
    if (unitOrderChanged && anyUnitOrderChanged) return shuffled;
  }
  // Extremely unlikely fallback: still return a freshly shuffled board.
  const unitOrder = shuffleCopy([1, 2, 3, 4]);
  const shuffled: Question[] = [];
  for (const unit of unitOrder) shuffled.push(...shuffleCopy(list.filter((q) => q.unit === unit)));
  return shuffled;
}
function shuffleWithinUnits(list: Question[]): Question[] {
  return buildFreshBoard(list);
}

type Player = { name: string; className: string; score: number; position: number; streak: number; writingChallengeScore: number };
type Toast = { msg: string; kind: "info" | "good" | "bad" } | null;
type ResultRow = { id: string; studentName: string; className: string; score: number; level: number; badges: number; streak: number; totalQuestions: number; correctCount: number; date: string; dateReadable: string; device: string; writingChallengeScore: number };

const CLASS_OPTIONS = ["أول ثانوي 1", "أول ثانوي 2", "أول ثانوي 3", "أول ثانوي 4"];

// ===== EDIT HERE — DEFINITIONS (16) =====
const DEFINITIONS = [
  { term: "heritage", en: "history, traditions and values passed down", ar: "التراث: تاريخ وتقاليد وقيم تنتقل عبر الأجيال" },
  { term: "civilization", en: "great and lasting achievements of a society", ar: "الحضارة: إنجازات عظيمة ودائمة لمجتمع" },
  { term: "monuments", en: "historical buildings of importance", ar: "الآثار: مبانٍ تاريخية مهمة" },
  { term: "inspire", en: "to make someone want to do something great", ar: "يُلهم: يجعل شخصًا يرغب في فعل شيء عظيم" },
  { term: "volunteer", en: "a person who works without pay to help others", ar: "متطوع: يعمل دون أجر لمساعدة الآخرين" },
  { term: "obligation", en: "something you must do", ar: "واجب: شيء يجب عليك فعله" },
  { term: "community", en: "people who live in same area or have something in common", ar: "المجتمع: أناس يعيشون في نفس المكان أو يجمعهم شيء مشترك" },
  { term: "rescue", en: "to save someone from danger", ar: "ينقذ: ينقذ شخصًا من الخطر" },
  { term: "emergency", en: "a serious, unexpected situation that needs immediate help", ar: "حالة طارئة: موقف خطير وغير متوقع يحتاج مساعدة فورية" },
  { term: "deceive", en: "to trick someone", ar: "يخدع: يخدع شخصًا" },
  { term: "reputation", en: "how people see you because you keep promises", ar: "السمعة: كيف يراك الناس لأنك تفي بوعودك" },
  { term: "rumor", en: "a story that may not be true, passed from person to person", ar: "شائعة: قصة قد لا تكون صحيحة تنتقل بين الناس" },
  { term: "misinformation", en: "information meant to make people believe something false", ar: "معلومات مضللة: تجعل الناس يصدقون شيئًا كاذبًا" },
  { term: "awareness", en: "knowing about a problem and understanding it", ar: "الوعي: معرفة مشكلة وفهمها" },
  { term: "sustainable", en: "able to continue without causing damage to the environment", ar: "مستدام: يستمر دون إيذاء البيئة" },
  { term: "renewable", en: "something that can be replaced naturally", ar: "متجدد: يمكن تعويضه طبيعيًا" },
  { term: "eco-friendly", en: "not harmful to the environment", ar: "صديق للبيئة: لا يضر البيئة" },
  { term: "depletion", en: "using something up until very little is left", ar: "الاستنزاف: استهلاك شيء حتى لا يبقى منه إلا القليل" },
];

// ===== EDIT HERE — KEY VOCABULARY / BOLD WORDS PER UNIT =====
const KEY_VOCAB: Record<number, string[]> = {
  1: ["heritage", "civilization", "monuments", "inspire"],
  2: ["volunteer", "obligation", "community", "rescue", "emergency"],
  3: ["deceive", "reputation", "rumor", "misinformation", "awareness"],
  4: ["sustainable", "renewable", "eco-friendly", "depletion"],
};
const REVIEW_TERMS = ["heritage", "civilization", "monuments", "volunteer", "obligation", "community", "deceive", "rumor", "misinformation", "sustainable", "renewable", "eco-friendly", "depletion"];
const UNIT_META: Record<number, { label: string; icon: string; color: string; grammar: string; grammarAr: string }> = {
  1: { label: "Unit 1 • Egypt's Heritage", icon: "🏛️", color: "#059669", grammar: "Past Continuous with Past Simple", grammarAr: "الماضي المستمر مع الماضي البسيط" },
  2: { label: "Unit 2 • Hands Help, Hearts Care", icon: "🤝", color: "#0284c7", grammar: "Modal verbs: should, shouldn't, must, mustn't, don't have to / have to", grammarAr: "الأفعال الناقصة" },
  3: { label: "Unit 3 • Truth VS Lies", icon: "⚖️", color: "#b45309", grammar: "If Conditionals Zero, 1 and 2", grammarAr: "الجمل الشرطية: الصفري والأول والثاني" },
  4: { label: "Unit 4 • Save and Shine", icon: "🌱", color: "#7c3aed", grammar: "Verbs + to + Infinitive / Verbs + Gerund (V-ing)", grammarAr: "أفعال + to + مصدر / أفعال + Gerund" },
};
function levelOf(score: number) { return 1 + Math.floor(score / 30); }
function badgesOf(position: number) { return Math.floor(position / 3); }
const MAX_SCORE = 423;
const TOTAL = 31;
const RESULTS_COLLECTION = "grammar-challenge-solo-progress";
const TEACHER_PASSWORD = "1812";

async function api(action: string, args: any) {
  const res = await fetch("actions", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action, args }) });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.error) throw new Error(json.error || `Request failed (${res.status})`);
  return json.data;
}

function renderQuestionText(q: Question) {
  if (!q.boldWord) return <>{q.q}</>;
  const parts = q.q.split(q.boldWord);
  return <>{parts[0]}<strong>{q.boldWord}</strong>{parts.slice(1).join(q.boldWord)}</>;
}

function normalizeResult(rec: any): ResultRow | null {
  const v = rec?.value || {};
  // New result format
  if (typeof v.studentName === "string" && v.studentName) {
    const dateIso = typeof v.date === "string" && v.date ? v.date : (typeof rec.created_at === "string" ? rec.created_at : new Date().toISOString());
    return {
      id: String(rec.id),
      studentName: v.studentName,
      className: typeof v.className === "string" ? v.className : "",
      score: Number(v.score) || 0,
      level: Number(v.level) || levelOf(Number(v.score) || 0),
      badges: Number(v.badges) || 0,
      streak: Number(v.streak) || 0,
      totalQuestions: Number(v.totalQuestions) || TOTAL,
      correctCount: Number(v.correctCount) || 0,
      date: dateIso,
      dateReadable: typeof v.dateReadable === "string" && v.dateReadable ? v.dateReadable : new Date(dateIso).toLocaleString(),
      device: typeof v.device === "string" ? v.device : "",
      writingChallengeScore: Number(v.writingChallengeScore) || 0,
    };
  }
  // Legacy solo-progress format (saved before the Teacher Board) — map it so old rows still show.
  if (typeof v.name === "string" && v.name) {
    const pos = Number(v.position) || 0;
    const score = Number(v.score) || 0;
    const dateIso = typeof v.updatedAt === "string" && v.updatedAt ? v.updatedAt : (typeof rec.created_at === "string" ? rec.created_at : new Date().toISOString());
    return {
      id: String(rec.id),
      studentName: v.name,
      className: typeof v.className === "string" ? v.className : "",
      score,
      level: levelOf(score),
      badges: badgesOf(pos),
      streak: Number(v.streak) || 0,
      totalQuestions: TOTAL,
      correctCount: pos,
      date: dateIso,
      dateReadable: new Date(dateIso).toLocaleString(),
      device: "",
      writingChallengeScore: 0,
    };
  }
  return null;
}

export default function App() {
  const [screen, setScreen] = useState<"home" | "board" | "result" | "teacherLogin" | "teacherBoard">("home");
  const [player, setPlayer] = useState<Player>({ name: "", className: "", score: 0, position: 0, streak: 0, writingChallengeScore: 0 });
  const [nameInput, setNameInput] = useState("");
  const [classInput, setClassInput] = useState("");
  const [soundOn, setSoundOn] = useState(true);
  const [showInstructions, setShowInstructions] = useState(false);
  const [toast, setToast] = useState<Toast>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [classError, setClassError] = useState("");
  const classSelectRef = useRef<HTMLSelectElement | null>(null);

  // Fresh board for this load. Every Start / Play Again / Reset replaces
  // it with a brand-new board built by buildFreshBoard() — never reused.
  const [boardQuestions, setBoardQuestions] = useState<Question[]>(() => buildFreshBoard(QUESTIONS));
  // Unit order for this game, derived from the shuffled board: the order
  // in which units first appear in boardQuestions. Board squares already
  // read each square's own q.unit, so their labels always match.
  const unitOrder: number[] = Array.from(new Set(boardQuestions.map((q) => q.unit)));
  const [activeQ, setActiveQ] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const [hiddenOpt, setHiddenOpt] = useState<number | null>(null);
  const [earned, setEarned] = useState(0);
  const [commentText, setCommentText] = useState("");
  const [commentDone, setCommentDone] = useState(false);
  const [commentMsg, setCommentMsg] = useState("");
  const [writingText, setWritingText] = useState("");
  const [writingSubmitted, setWritingSubmitted] = useState(false);
  const [writingValid, setWritingValid] = useState(false);
  const [writingMsg, setWritingMsg] = useState("");
  const [correctCount, setCorrectCount] = useState(0);

  // Finish-save (only on finish, not on every click)
  const [resultSaving, setResultSaving] = useState(false);
  const [resultSaveError, setResultSaveError] = useState("");
  const resultSavedKey = useRef<string | null>(null);
  const [sessionResults, setSessionResults] = useState<ResultRow[]>([]);

  // Teacher Board
  const [teacherPassword, setTeacherPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [teacherResults, setTeacherResults] = useState<ResultRow[]>([]);
  const [teacherLoading, setTeacherLoading] = useState(false);
  const [teacherError, setTeacherError] = useState("");
  const [classFilter, setClassFilter] = useState("الكل");
  const [sortBy, setSortBy] = useState<"score" | "newest" | "name">("score");
  const [searchQuery, setSearchQuery] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [clearingAll, setClearingAll] = useState(false);
  const sessionResultsRef = useRef<ResultRow[]>([]);
  sessionResultsRef.current = sessionResults;

  const audioRef = useRef<AudioContext | null>(null);
  const toastTimer = useRef<any>(null);

  function showToast(msg: string, kind: "info" | "good" | "bad" = "info") {
    setToast({ msg, kind });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  }
  function beep(freq: number, dur = 0.12, type: OscillatorType = "sine") {
    if (!soundOn) return;
    try {
      if (!audioRef.current) audioRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      const ctx = audioRef.current; if (ctx.state === "suspended") ctx.resume();
      const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = freq; o.type = type; g.gain.value = 0.08;
      o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + dur);
    } catch { }
  }

  // Save one result record ONLY when the student finishes.
  async function saveResult(finalPlayer: Player, finalCorrect: number) {
    const key = `${finalPlayer.name}||${finalPlayer.className}||${finalPlayer.score}||${finalCorrect}||${finalPlayer.position}`;
    if (resultSavedKey.current === key) return;
    resultSavedKey.current = key;
    const now = new Date();
    const value = {
      studentName: finalPlayer.name,
      className: finalPlayer.className,
      score: finalPlayer.score,
      level: levelOf(finalPlayer.score),
      badges: badgesOf(finalPlayer.position),
      streak: finalPlayer.streak,
      totalQuestions: TOTAL,
      correctCount: finalCorrect,
      writingChallengeScore: finalPlayer.writingChallengeScore,
      date: now.toISOString(),
      dateReadable: now.toLocaleString(),
      device: typeof navigator !== "undefined" ? String(navigator.userAgent || "").slice(0, 200) : "",
    };
    const localRow: ResultRow = { id: `local-${now.getTime()}`, studentName: value.studentName, className: value.className, score: value.score, level: value.level, badges: value.badges, streak: value.streak, totalQuestions: value.totalQuestions, correctCount: value.correctCount, date: value.date, dateReadable: value.dateReadable, device: value.device, writingChallengeScore: value.writingChallengeScore };
    // Local in-memory fallback for this session if the API is empty / fails.
    setSessionResults(prev => [localRow, ...prev.filter(r => !(r.studentName === localRow.studentName && r.className === localRow.className && r.score === localRow.score && r.date === localRow.date))]);
    setResultSaving(true);
    setResultSaveError("");
    try {
      await api("records.create", { collection: RESULTS_COLLECTION, value, idempotency_key: `result-${now.getTime()}-${finalPlayer.name}-${finalPlayer.className}` });
    } catch (e) {
      setResultSaveError("Result could not be saved. Your result card is still shown.");
    } finally {
      setResultSaving(false);
    }
  }

  async function loadTeacherResults() {
    setTeacherLoading(true);
    setTeacherError("");
    try {
      const all: any[] = [];
      let cursor: string | undefined = undefined;
      do {
        const args: any = { collection: RESULTS_COLLECTION, limit: 100 };
        if (cursor) args.cursor = cursor;
        const data = await api("records.list", args);
        const recs = data?.records || [];
        all.push(...recs);
        cursor = data?.next_cursor || undefined;
      } while (cursor);
      const normalized = all.map(normalizeResult).filter((r): r is ResultRow => r !== null);
      if (normalized.length === 0 && sessionResultsRef.current.length > 0) {
        setTeacherResults(sessionResultsRef.current);
      } else {
        setTeacherResults(normalized);
      }
    } catch (e) {
      setTeacherError("Could not load results. Showing this session's saved results if any.");
      if (sessionResultsRef.current.length > 0) setTeacherResults(sessionResultsRef.current);
      else setTeacherResults([]);
    } finally {
      setTeacherLoading(false);
    }
  }

  function submitTeacherPassword() {
    if (teacherPassword === TEACHER_PASSWORD) {
      setPasswordError("");
      setTeacherPassword("");
      setScreen("teacherBoard");
      loadTeacherResults();
    } else {
      setPasswordError("كلمة المرور غير صحيحة");
    }
  }

  function startGame() {
    const name = nameInput.trim();
    if (!name) { showToast("Enter your name to start.", "bad"); return; }
    if (!classInput) { setClassError("من فضلك اختر الفصل / Please choose your class"); showToast("Please choose your class.", "bad"); classSelectRef.current?.focus(); return; }
    setClassError("");
    // EVERY Start builds a FRESH board: fresh unit order + fresh question
    // order inside every unit, forced to differ from the previous board.
    // A reshuffled board cannot resume old square positions, so Start
    // always begins a new game for this student.
    const freshBoard = buildFreshBoard(QUESTIONS, boardQuestions);
    setBoardQuestions(freshBoard);
    setActiveQ(null);
    const fresh: Player = { name, className: classInput, score: 0, position: 0, streak: 0, writingChallengeScore: 0 };
    setCorrectCount(0);
    resultSavedKey.current = null;
    setResultSaveError("");
    setPlayer(fresh);
    setScreen("board");
    showToast(`Welcome, ${name}! Good luck!`, "good");
    beep(660, 0.15, "sine");
  }

  function openSquare(n: number) {
    if (activeQ !== null) return;
    if (player.position >= TOTAL) { showToast("You already reached the Viral Post.", "info"); return; }
    if (n === TOTAL + 1) { showToast(`Finish all ${TOTAL} squares to reach the Viral Post.`, "info"); return; }
    if (n !== player.position + 1) { showToast(`Not this square. Your next square is ${player.position + 1}.`, "bad"); beep(180, 0.18, "square"); return; }
    setActiveQ(n - 1); setSelected(null); setAnswered(false); setWasCorrect(false); setHintUsed(false); setHiddenOpt(null); setEarned(0); setCommentText(""); setCommentDone(false); setCommentMsg(""); setWritingText(""); setWritingSubmitted(false); setWritingValid(false); setWritingMsg("");
  }

  function useHint() {
    if (activeQ === null) { showToast("Open a question first, then use Hint.", "info"); return; }
    const q = boardQuestions[activeQ];
    if (q.special === "writing") { showToast("Writing Challenge: use the hint below — no points lost.", "info"); return; }
    if (q.special === "nohint") { showToast("No Hint on this square!", "bad"); return; }
    if (answered || hintUsed) return;
    const wrong = [0, 1, 2].filter(i => i !== q.answer);
    setHiddenOpt(wrong[0]);
    setHintUsed(true);
    setPlayer(prev => ({ ...prev, score: Math.max(0, prev.score - 3) }));
    showToast("Hint used: −3 points. One wrong option is hidden.", "info");
    beep(440, 0.12);
  }

  function chooseOption(idx: number) {
    if (activeQ === null || answered || idx === hiddenOpt) return;
    const q = boardQuestions[activeQ];
    setSelected(idx);
    setAnswered(true);
    const correct = idx === q.answer;
    setWasCorrect(correct);
    if (correct) {
      setCorrectCount(c => c + 1);
      let pts = 10 + (hintUsed ? 0 : 2);
      if (q.special === "double") pts = pts * 2;
      if (q.special === "bonus") pts = pts + 10;
      const newStreak = player.streak + 1;
      let streakBonus = 0;
      if (newStreak % 3 === 0) streakBonus = 5;
      const total = pts + streakBonus;
      setEarned(total);
      setPlayer(prev => ({ ...prev, score: prev.score + total, streak: newStreak }));
      beep(760, 0.14); setTimeout(() => beep(980, 0.16), 120);
      if (q.special === "comment") showToast("Correct! Now write your Comment Challenge sentence.", "good");
      else if (streakBonus) showToast(`Correct! +${total} points — streak bonus +5!`, "good");
      else showToast(`Correct! +${total} points.`, "good");
    } else {
      setEarned(0);
      setPlayer(prev => ({ ...prev, streak: 0 }));
      beep(200, 0.22, "square");
    }
  }

  function submitComment() {
    const q = boardQuestions[activeQ!];
    const text = commentText.trim();
    const kw = (q.keyword || "").toLowerCase();
    if (text.length < 8) { setCommentMsg("Write at least 8 characters."); return; }
    if (kw && !text.toLowerCase().includes(kw)) { setCommentMsg(`Include the word “${q.keyword}” in your sentence.`); return; }
    setCommentDone(true); setCommentMsg("");
    setEarned(e => e + 5);
    setPlayer(prev => ({ ...prev, score: prev.score + 5, writingChallengeScore: prev.writingChallengeScore + 5 }));
    showToast("Comment Challenge done! +5 points.", "good"); beep(880, 0.15);
  }

  function submitWriting() {
    const q = boardQuestions[activeQ!];
    const text = writingText.trim();
    const kw = (q.keyword || "").toLowerCase();
    const valid = text.length >= 8 && (!kw || text.toLowerCase().includes(kw));
    setWritingSubmitted(true);
    setWritingValid(valid);
    setAnswered(true);
    setWasCorrect(valid);
    if (valid) {
      setWritingMsg("");
      setEarned(5);
      setPlayer(prev => ({ ...prev, score: prev.score + 5, writingChallengeScore: prev.writingChallengeScore + 5 }));
      showToast("Writing Challenge done! +5 points.", "good"); beep(880, 0.15);
    } else {
      setEarned(0);
      setWritingMsg(text.length < 8 ? "Your sentence is too short — write at least 8 characters and use the target word. +0 points." : `Include the word “${q.keyword}” in your sentence. +0 points.`);
      showToast("Writing Challenge: +0 points. See the model answer below.", "info"); beep(200, 0.22, "square");
    }
  }

  function skipWriting() {
    setWritingSubmitted(true);
    setWritingValid(false);
    setAnswered(true);
    setWasCorrect(false);
    setEarned(0);
    setWritingMsg("Writing skipped — +0 points. See the model answer below.");
  }

  function continueGame() {
    if (activeQ === null) return;
    const q = boardQuestions[activeQ];
    if (q.special === "writing") {
      if (!writingSubmitted) { showToast("Write your sentence and press Check sentence, or choose Skip.", "info"); return; }
      setActiveQ(null);
      const newPos = player.position + 1;
      const updated = { ...player, position: newPos };
      setPlayer(updated);
      if (newPos >= TOTAL) {
        setScreen("result"); beep(880, 0.2); setTimeout(() => beep(1100, 0.25), 180);
        saveResult(updated, correctCount);
        return;
      }
      return;
    }
    if (wasCorrect && q.special === "comment" && !commentDone) {
      showToast("Complete the Comment Challenge or choose Skip comment to continue.", "info");
      return;
    }
    setActiveQ(null);
    if (wasCorrect) {
      const newPos = player.position + 1;
      const updated = { ...player, position: newPos };
      setPlayer(updated);
      if (newPos >= TOTAL) {
        setScreen("result"); beep(880, 0.2); setTimeout(() => beep(1100, 0.25), 180);
        // Save exactly once on finish — result card still shows even if this fails.
        saveResult(updated, correctCount);
        return;
      }
    }
  }
  function skipComment() {
    setCommentDone(true); setCommentMsg("Comment skipped — no +5 bonus.");
  }

  function doReset() {
    setConfirmReset(false);
    setPlayer({ name: "", className: "", score: 0, position: 0, streak: 0, writingChallengeScore: 0 });
    setNameInput(""); setClassInput(""); setScreen("home"); setActiveQ(null);
    setBoardQuestions(buildFreshBoard(QUESTIONS, boardQuestions));
    setCorrectCount(0);
    resultSavedKey.current = null;
    setResultSaveError("");
    showToast("Game reset.", "info");
  }
  function playAgain() {
    // Play Again MUST reshuffle both unit order and questions inside
    // every unit, and differ from the board just played.
    setBoardQuestions(buildFreshBoard(QUESTIONS, boardQuestions));
    setPlayer(prev => ({ ...prev, score: 0, position: 0, streak: 0, writingChallengeScore: 0 }));
    setCorrectCount(0);
    resultSavedKey.current = null;
    setResultSaveError("");
    setScreen("home");
    setActiveQ(null);
  }

  function toggleFullscreen() {
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen?.();
    } catch { }
  }

  async function deleteOneResult(id: string) {
    if (id.startsWith("local-")) {
      setTeacherResults(prev => prev.filter(r => r.id !== id));
      setSessionResults(prev => prev.filter(r => r.id !== id));
      setConfirmDeleteId(null);
      return;
    }
    setDeletingId(id);
    try {
      await api("records.delete", { collection: RESULTS_COLLECTION, id });
      setTeacherResults(prev => prev.filter(r => r.id !== id));
      setConfirmDeleteId(null);
    } catch (e) {
      showToast("Could not delete this result.", "bad");
    } finally {
      setDeletingId(null);
    }
  }

  async function clearAllResults() {
    setClearingAll(true);
    try {
      const all: any[] = [];
      let cursor: string | undefined = undefined;
      do {
        const args: any = { collection: RESULTS_COLLECTION, limit: 100 };
        if (cursor) args.cursor = cursor;
        const data = await api("records.list", args);
        const recs = data?.records || [];
        all.push(...recs);
        cursor = data?.next_cursor || undefined;
      } while (cursor);
      for (const rec of all) {
        await api("records.delete", { collection: RESULTS_COLLECTION, id: rec.id });
      }
      setTeacherResults([]);
      setSessionResults([]);
      setConfirmClearAll(false);
      showToast("All results cleared.", "good");
    } catch (e) {
      showToast("Could not clear all results.", "bad");
    } finally {
      setClearingAll(false);
    }
  }

  const percent = Math.min(100, Math.round((player.score / MAX_SCORE) * 100));
  const passed = percent >= 70;
  const canStart = nameInput.trim() !== "" && classInput !== "";

  // Teacher Board derived view
  const filteredTeacher = teacherResults
    .filter(r => classFilter === "الكل" || r.className === classFilter)
    .filter(r => searchQuery.trim() === "" || r.studentName.toLowerCase().includes(searchQuery.trim().toLowerCase()))
    .slice()
    .sort((a, b) => {
      if (sortBy === "score") return b.score - a.score;
      if (sortBy === "name") return a.studentName.localeCompare(b.studentName, "en");
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  const teacherTotal = teacherResults.length;
  const teacherAvg = teacherTotal === 0 ? 0 : Math.round(teacherResults.reduce((s, r) => s + r.score, 0) / teacherTotal);

  return (
    <div data-safe-area-inset-root style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)", minHeight: "100dvh", background: "var(--bg)" }} className="overflow-x-clip">
      <header data-safe-area-sticky-top style={{ top: "var(--safe-area-inset-top)" }} className="sticky z-30 bg-[var(--fb)] text-white shadow-md">
        <div className="mx-auto max-w-6xl px-3 sm:px-4 py-3 flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 mr-auto min-w-0">
            <span className="w-9 h-9 rounded-full bg-white text-[var(--fb)] grid place-items-center font-black text-lg shrink-0">G</span>
            <div className="min-w-0"><p className="font-bold leading-tight text-[15px] sm:text-lg truncate">Grammar &amp; Vocabulary Challenge</p><p className="text-[11px] sm:text-xs text-blue-100">Units 1–4 • Grade 10 • Solo</p>{player.name ? <p className="text-[11px] sm:text-xs font-bold text-white [overflow-wrap:anywhere]">👤 {player.name}{player.className ? ` | ${player.className}` : ""}</p> : null}</div>
          </div>
          <nav className="flex flex-wrap gap-1.5" aria-label="Game controls">
            <button onClick={() => { setScreen("home"); setActiveQ(null); }} className="px-2.5 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-sm font-bold flex items-center gap-1"><Home size={16} /> Home</button>
            <button onClick={() => setShowInstructions(true)} className="px-2.5 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-sm font-bold flex items-center gap-1"><BookOpen size={16} /> Instructions</button>
            <button onClick={useHint} className="px-2.5 py-2 rounded-lg bg-amber-400 text-[#111827] hover:bg-amber-300 text-sm font-bold flex items-center gap-1"><Lightbulb size={16} /> Hint <span className="hidden sm:inline">−3</span></button>
            <button onClick={() => { setSoundOn(s => !s); }} aria-label="Toggle sound" className="p-2 rounded-lg bg-white/15 hover:bg-white/25">{soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}</button>
            <button onClick={toggleFullscreen} aria-label="Fullscreen" className="p-2 rounded-lg bg-white/15 hover:bg-white/25"><Maximize size={18} /></button>
            <button onClick={() => setConfirmReset(true)} className="px-2.5 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-sm font-bold flex items-center gap-1"><RotateCcw size={16} /> Reset</button>
          </nav>
        </div>
      </header>

      {toast && <div role="status" className="mx-auto max-w-6xl mt-3 px-3"><div className={`px-4 py-3 rounded-xl font-bold text-[15px] ${toast.kind === "good" ? "bg-[#dcfce7] text-[#166534]" : toast.kind === "bad" ? "bg-[#fee2e2] text-[#991b1b]" : "bg-white text-[#0d3a8c] border border-[#cbd8ec]"}`}>{toast.msg}</div></div>}
      {confirmReset && (
        <div className="mx-auto max-w-6xl px-3 mt-3"><div className="bg-white rounded-xl border border-[#cbd8ec] p-4 flex flex-wrap gap-3 items-center justify-between"><p className="font-bold">Reset the game and clear saved progress?</p><div className="flex gap-2"><button onClick={() => setConfirmReset(false)} className="px-4 py-2 rounded-lg border font-bold">Cancel</button><button onClick={doReset} className="px-4 py-2 rounded-lg bg-[#dc2626] text-white font-bold">Reset</button></div></div></div>
      )}

      <main className="mx-auto max-w-6xl px-3 sm:px-4 pb-10 pt-4">
        {screen === "home" && (
          <div className="flex flex-col gap-5">
            <div className="flex justify-end">
              <button onClick={() => { setTeacherPassword(""); setPasswordError(""); setScreen("teacherLogin"); }} className="text-xs px-2.5 py-1.5 rounded-lg bg-white border border-[#cbd8ec] text-[#5b6b82] font-bold hover:bg-[#e8f0fb]">لوحة المعلم / Teacher Board</button>
            </div>
            <p className="text-sm text-[#5b6b82]">Offline note removed</p>
            <section className="bg-white rounded-3xl overflow-hidden border border-[#cbd8ec] shadow-sm">
              <div className="bg-[var(--fb)] text-white px-5 sm:px-8 py-8 sm:py-10">
                <div className="flex flex-wrap items-end gap-4"><h1 className="text-[clamp(28px,6vw,52px)] leading-[1.05] font-black">Your Journey to the Viral Post!</h1><span className="text-[clamp(48px,10vw,84px)] leading-none font-black" aria-label="31 squares">31</span></div>
                <p className="mt-3 text-base sm:text-xl text-blue-50 max-w-3xl">Answer grammar and vocabulary questions from Units 1–4, move across the board, and reach the Viral Post.</p>
                <p className="ar mt-3 text-base sm:text-lg text-blue-50" dir="rtl">أجب عن أسئلة القواعد والمفردات، وتقدّم على اللوحة، حتى تصل إلى المنشور الأكثر انتشارًا.</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="chip bg-white text-[var(--fb)]">🏛️ Unit 1 • Egypt's Heritage</span><span className="chip bg-white text-[var(--fb)]">🤝 Unit 2 • Hands Help, Hearts Care</span><span className="chip bg-white text-[var(--fb)]">⚖️ Unit 3 • Truth VS Lies</span><span className="chip bg-white text-[var(--fb)]">🌱 Unit 4 • Save and Shine</span>
                </div>
              </div>
              <div className="px-5 sm:px-8 py-5 grid sm:grid-cols-3 gap-3 text-[15px]">
                <div className="bg-[#e8f0fb] rounded-2xl p-4"><p className="font-black text-[var(--fb-dark)]">Correct answer = +10</p><p className="mt-1 text-[#334155]">+2 if you answer without a hint. Streak of 3 = +5 bonus.</p><p className="ar mt-1 text-[#334155]" dir="rtl">الإجابة الصحيحة = 10 نقاط، وبدون تلميح +2.</p></div>
                <div className="bg-[#fef3c7] rounded-2xl p-4"><p className="font-black text-[#92400e]">Special squares</p><p className="mt-1 text-[#334155]">Q7 ×2 • Q14 +10 • Q21 No Hint • Writing Q15, Q19, Q23, Q31 +5.</p><p className="ar mt-1 text-[#334155]" dir="rtl">مربعات خاصة: مضاعفة، مكافأة، بدون تلميح، تحديات كتابة.</p></div>
                <div className="bg-[#dcfce7] rounded-2xl p-4"><p className="font-black text-[#166534]">Play in order</p><p className="mt-1 text-[#334155]">Play your next square only. 31 squares. Level = 1 + score ÷ 30.</p><p className="ar mt-1 text-[#334155]" dir="rtl">العب مربعك التالي فقط، بالترتيب.</p></div>
              </div>
            </section>

            <section className="bg-white rounded-3xl border border-[#cbd8ec] p-5 sm:p-7">
              <h2 className="text-2xl font-black flex items-center gap-2"><User className="text-[var(--fb)]" /> Start your game</h2>
              <p className="mt-1 text-[#5b6b82]">Enter your name and choose your class.</p>
              <p className="mt-2 font-bold text-[15px] text-[var(--fb-dark)]" role="status">Unit order this game: {unitOrder.map((u) => `Unit ${u}`).join(" → ")}</p>
              <p className="ar mt-1 text-[15px] text-[#334155]" dir="rtl">ترتيب الوحدات في هذه اللعبة عشوائي.</p>
              <div className="mt-5 grid sm:grid-cols-2 gap-3">
                <label className="block"><span className="font-bold block mb-1">Your name</span><input value={nameInput} onChange={e => setNameInput(e.target.value)} className="w-full border-2 border-[#cbd8ec] rounded-xl px-3 py-2.5 text-lg font-bold" placeholder="Write your name" /></label>
                <label className="block relative z-10"><span className="font-bold block mb-1 flex items-center gap-1"><GraduationCap size={18} /> Class</span><select id="classSelect" ref={classSelectRef} value={classInput} onChange={e => { setClassInput(e.target.value); if (e.target.value) setClassError(""); }} className="w-full border-2 border-[#cbd8ec] rounded-xl px-3 py-2.5 text-lg font-bold bg-white relative z-10" style={{ pointerEvents: "auto" }}><option value="" disabled>— اختر الفصل / Choose your class —</option>{CLASS_OPTIONS.map(c => <option key={c} value={c}>{c}</option>)}</select>{classInput ? <p className="mt-2 font-bold text-[15px] text-[#166534]" role="status">الفصل المختار: {classInput}</p> : null}{classError ? <p className="mt-2 font-bold text-[15px] text-[#b91c1c]" role="alert">{classError}</p> : null}</label>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button onClick={startGame} disabled={!canStart} aria-disabled={!canStart} className="px-6 py-3 rounded-xl bg-[var(--fb)] text-white font-black text-lg flex items-center gap-2 hover:bg-[var(--fb-dark)] disabled:opacity-50 disabled:cursor-not-allowed"><Play size={20} /> Start</button>
                <button onClick={() => setShowInstructions(true)} className="px-4 py-2.5 rounded-xl bg-[#e8f0fb] font-bold">How to play</button>
              </div>
              {resultSaving && <p className="mt-2 text-sm text-[#5b6b82]">Saving result…</p>}
            </section>

            <section className="bg-white rounded-3xl border border-[#cbd8ec] p-5 sm:p-7" aria-label="Your score">
              <h2 className="text-xl font-black flex items-center gap-2"><Trophy className="text-amber-500" /> Your score</h2>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-[#e8f0fb] rounded-2xl p-4 text-center"><p className="text-sm text-[#5b6b82] font-bold">Score</p><p className="text-3xl font-black">{player.score}</p></div>
                <div className="bg-[#dcfce7] rounded-2xl p-4 text-center"><p className="text-sm text-[#5b6b82] font-bold">Level</p><p className="text-3xl font-black">{levelOf(player.score)}</p></div>
                <div className="bg-amber-50 rounded-2xl p-4 text-center"><p className="text-sm text-[#5b6b82] font-bold flex items-center justify-center gap-1"><Star size={15} /> Badges</p><p className="text-3xl font-black">{badgesOf(player.position)}</p></div>
                <div className="bg-orange-50 rounded-2xl p-4 text-center"><p className="text-sm text-[#5b6b82] font-bold flex items-center justify-center gap-1"><Flame size={15} /> Streak</p><p className="text-3xl font-black">{player.streak}</p></div>
              </div>
              <div className="mt-4"><div className="flex justify-between text-sm font-bold"><span>{player.name || "Your journey"}{player.className ? ` • ${player.className}` : ""}</span><span>{player.position}/{TOTAL} squares</span></div><div className="mt-2 h-2.5 bg-[#e2e8f0] rounded-full overflow-hidden"><div className="h-full bg-[var(--fb)]" style={{ width: `${(player.position / TOTAL) * 100}%` }} /></div></div>
            </section>

            <section className="bg-white rounded-3xl border border-[#cbd8ec] p-5 sm:p-7">
              <h2 className="text-2xl font-black">Grammar Rules</h2>
              <p className="mt-1 text-[#5b6b82]">One rule per unit — read it before you play.</p>
              <div className="mt-4 grid sm:grid-cols-2 gap-3">
                {unitOrder.map(u => (
                  <div key={u} className="rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
                    <p className="font-black text-[17px]" style={{ color: UNIT_META[u].color }}>{UNIT_META[u].icon} {UNIT_META[u].label}</p>
                    <p className="mt-2 text-[15px] font-bold text-[#334155]">{UNIT_META[u].grammar}</p>
                    <p className="ar mt-1 text-[15px] text-[#334155]">{UNIT_META[u].grammarAr}</p>
                    {u === 1 && <p className="mt-2 text-sm text-[#475569]">was/were + V-ing for the long action. Past Simple for the short action. while / as / just as / when / during. Stative verbs are not used in continuous.</p>}
                    {u === 2 && <p className="mt-2 text-sm text-[#475569]">should = advice • must = rules / law / strong advice • mustn't = prohibition • have to = no choice • don't have to = no need. Modal + infinitive without “to”.</p>}
                    {u === 3 && <p className="mt-2 text-sm text-[#475569]">Zero: If + Present Simple, Present Simple — general truths. 1st: If + Present Simple, will + inf — real future. 2nd: If + Past Simple, would + inf — impossible dreams.</p>}
                    {u === 4 && <p className="mt-2 text-sm text-[#475569]">decide / promise / refuse / plan / want / hope + to + inf. enjoy / avoid / finish / suggest / mind + V-ing. love / like / hate / prefer / start / begin / continue + both, no change. remember / forget / stop / try + both, with change in meaning.</p>}
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white rounded-3xl border border-[#cbd8ec] p-5 sm:p-7">
              <h2 className="text-2xl font-black">Key Vocabulary — Bold Words</h2>
              <p className="mt-1 text-[#5b6b82]">Bold words appear in <strong>BOLD</strong> in the questions.</p>
              <div className="mt-4 flex flex-col gap-5">
                {unitOrder.map(u => (
                  <div key={u}>
                    <p className="font-black text-[17px]" style={{ color: UNIT_META[u].color }}>{UNIT_META[u].icon} {UNIT_META[u].label}</p>
                    <p className="mt-1 text-[15px] font-bold text-[#334155]">{UNIT_META[u].grammar}</p>
                    <div className="mt-2 overflow-x-auto rounded-2xl border border-[#e2e8f0]">
                      <table className="w-full min-w-[480px] text-left text-[15px]">
                        <thead><tr className="bg-[var(--fb)] text-white"><th className="px-3 py-3 font-black">Word</th><th className="px-3 py-3 font-black">Meaning</th><th className="px-3 py-3 font-black">بالعربي</th></tr></thead>
                        <tbody>
                          {KEY_VOCAB[u].map((w, idx) => {
                            const d = DEFINITIONS.find(x => x.term === w);
                            return <tr key={w} className={idx % 2 === 0 ? "bg-white" : "bg-[#f1f5f9]"}><td className="px-3 py-3 font-black [overflow-wrap:anywhere]">{w}</td><td className="px-3 py-3 text-[#334155] [overflow-wrap:anywhere]">{d ? d.en : ""}</td><td className="ar px-3 py-3 text-[#334155] [overflow-wrap:anywhere]">{d ? d.ar : ""}</td></tr>;
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white rounded-3xl border border-[#cbd8ec] p-5 sm:p-7">
              <h2 className="text-xl font-black">Definitions Review</h2>
              <p className="mt-1 text-[#5b6b82]">Read these definitions before you play.</p>
              <div className="mt-4 overflow-x-auto rounded-2xl border border-[#e2e8f0]">
                <table className="w-full min-w-[480px] text-left text-[15px]">
                  <thead><tr className="bg-[var(--fb)] text-white"><th className="px-3 py-3 font-black">Word</th><th className="px-3 py-3 font-black">Meaning</th><th className="px-3 py-3 font-black">بالعربي</th></tr></thead>
                  <tbody>
                    {REVIEW_TERMS.map((w, idx) => {
                      const d = DEFINITIONS.find(x => x.term === w);
                      return <tr key={w} className={idx % 2 === 0 ? "bg-white" : "bg-[#f1f5f9]"}><td className="px-3 py-3 font-black [overflow-wrap:anywhere]">{w}</td><td className="px-3 py-3 text-[#334155] [overflow-wrap:anywhere]">{d ? d.en : ""}</td><td className="ar px-3 py-3 text-[#334155] [overflow-wrap:anywhere]">{d ? d.ar : ""}</td></tr>;
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}

        {screen === "teacherLogin" && (
          <section className="bg-white rounded-3xl border border-[#cbd8ec] p-5 sm:p-7 max-w-md mx-auto">
            <h1 className="text-2xl font-black">لوحة المعلم / Teacher Board</h1>
            <p className="mt-1 text-[#5b6b82]">Enter the password to continue.</p>
            <label className="block mt-5"><span className="font-bold block mb-1">Password</span><input type="password" value={teacherPassword} onChange={e => { setTeacherPassword(e.target.value); if (passwordError) setPasswordError(""); }} onKeyDown={e => { if (e.key === "Enter") submitTeacherPassword(); }} className="w-full border-2 border-[#cbd8ec] rounded-xl px-3 py-2.5 text-lg font-bold" placeholder="Password" autoComplete="off" /></label>
            {passwordError && <p className="mt-2 font-bold text-[15px] text-[#b91c1c]" role="alert">{passwordError}</p>}
            <div className="mt-4 flex flex-wrap gap-2">
              <button onClick={submitTeacherPassword} className="px-6 py-3 rounded-xl bg-[var(--fb)] text-white font-black">Enter</button>
              <button onClick={() => { setTeacherPassword(""); setPasswordError(""); setScreen("home"); }} className="px-4 py-3 rounded-xl border font-bold">Back</button>
            </div>
          </section>
        )}

        {screen === "teacherBoard" && (
          <section className="bg-white rounded-3xl border border-[#cbd8ec] p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div><h1 className="text-[clamp(22px,5vw,32px)] font-black leading-tight">لوحة المعلم - نتائج الطلاب</h1><p className="mt-1 text-[#5b6b82] font-bold">Total students: {teacherTotal} • Average score: {teacherAvg}</p></div>
              <button onClick={() => setScreen("home")} className="px-4 py-2.5 rounded-xl bg-[var(--fb)] text-white font-bold">العودة للرئيسية</button>
            </div>

            <div className="mt-5 grid sm:grid-cols-3 gap-3">
              <label className="block"><span className="font-bold block mb-1">Filter by Class</span><select value={classFilter} onChange={e => setClassFilter(e.target.value)} className="w-full border-2 border-[#cbd8ec] rounded-xl px-3 py-2.5 font-bold bg-white"><option value="الكل">الكل</option>{CLASS_OPTIONS.map(c => <option key={c} value={c}>{c}</option>)}</select></label>
              <label className="block"><span className="font-bold block mb-1">Sort</span><select value={sortBy} onChange={e => setSortBy(e.target.value as "score" | "newest" | "name")} className="w-full border-2 border-[#cbd8ec] rounded-xl px-3 py-2.5 font-bold bg-white"><option value="score">Highest score</option><option value="newest">Newest</option><option value="name">Name A-Z</option></select></label>
              <label className="block"><span className="font-bold block mb-1">Search by student name</span><input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full border-2 border-[#cbd8ec] rounded-xl px-3 py-2.5 font-bold" placeholder="Search by name…" /></label>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button onClick={loadTeacherResults} disabled={teacherLoading} className="px-4 py-2.5 rounded-xl bg-[#e8f0fb] font-bold">تحديث / Refresh{teacherLoading ? "…" : ""}</button>
              <button onClick={() => setConfirmClearAll(true)} className="px-4 py-2.5 rounded-xl bg-[#fee2e2] text-[#991b1b] font-bold">حذف الكل / Clear All</button>
            </div>
            {teacherError && <p className="mt-3 text-sm font-bold text-[#991b1b]">{teacherError}</p>}
            {confirmClearAll && (
              <div className="mt-4 bg-[#fef3c7] border border-amber-300 rounded-2xl p-4 flex flex-wrap gap-3 items-center justify-between"><p className="font-bold">حذف كل النتائج؟ / Delete all results?</p><div className="flex gap-2"><button onClick={() => setConfirmClearAll(false)} className="px-4 py-2 rounded-lg border bg-white font-bold">Cancel</button><button onClick={clearAllResults} disabled={clearingAll} className="px-4 py-2 rounded-lg bg-[#dc2626] text-white font-bold">{clearingAll ? "Deleting…" : "Delete all"}</button></div></div>
            )}

            <div className="mt-5 overflow-x-auto rounded-2xl border border-[#e2e8f0]">
              {teacherLoading ? <p className="p-4 text-[#5b6b82] font-bold">Loading results…</p> : filteredTeacher.length === 0 ? <p className="text-center py-6 font-bold text-[#5b6b82]">لا توجد نتائج بعد</p> : (
                <table className="w-full min-w-[820px] text-left text-sm">
                  <thead><tr className="bg-[var(--fb)] text-white"><th className="px-3 py-3 font-black">Name</th><th className="px-3 py-3 font-black">Class</th><th className="px-3 py-3 font-black">Score</th><th className="px-3 py-3 font-black">Level</th><th className="px-3 py-3 font-black">Badges</th><th className="px-3 py-3 font-black">Correct / Total</th><th className="px-3 py-3 font-black">Date</th><th className="px-3 py-3 font-black">Action</th></tr></thead>
                  <tbody>
                    {filteredTeacher.map((r, idx) => (
                      <tr key={r.id} className={idx % 2 === 0 ? "bg-white" : "bg-[#f1f5f9]"}>
                        <td className="px-3 py-3 font-black [overflow-wrap:anywhere]">{r.studentName}</td>
                        <td className="px-3 py-3 font-bold [overflow-wrap:anywhere]">{r.className}</td>
                        <td className="px-3 py-3 font-black">{r.score}</td>
                        <td className="px-3 py-3 font-bold">{r.level}</td>
                        <td className="px-3 py-3 font-bold">{r.badges}</td>
                        <td className="px-3 py-3 font-bold">{r.correctCount} / {r.totalQuestions}</td>
                        <td className="px-3 py-3 text-[#64748b] [overflow-wrap:anywhere]">{r.dateReadable}</td>
                        <td className="px-3 py-3">
                          {confirmDeleteId === r.id ? (
                            <span className="flex flex-wrap gap-1.5 items-center"><span className="text-xs font-bold">حذف هذه النتيجة؟</span><button onClick={() => deleteOneResult(r.id)} disabled={deletingId === r.id} className="px-3 py-1.5 rounded-lg bg-[#dc2626] text-white text-xs font-bold">{deletingId === r.id ? "Deleting…" : "Delete"}</button><button onClick={() => setConfirmDeleteId(null)} className="px-3 py-1.5 rounded-lg border bg-white text-xs font-bold">Cancel</button></span>
                          ) : (
                            <button onClick={() => setConfirmDeleteId(r.id)} className="px-3 py-1.5 rounded-lg border bg-white text-xs font-bold text-[#991b1b]">Delete</button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </section>
        )}

        {screen === "board" && (
          <div>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div><h1 className="text-[clamp(24px,5vw,38px)] font-black leading-tight">The Board — {player.name}&apos;s turn</h1><p className="text-[#5b6b82] mt-1">Tap your next square: <strong>square {player.position + 1}</strong>. <span className="ar" dir="rtl">دورك الآن.</span></p><p className="mt-2 font-bold text-[15px] text-[var(--fb-dark)]" role="status">Unit order this game: {unitOrder.map((u) => `Unit ${u}`).join(" → ")}</p></div>
              <button onClick={() => setScreen("result")} className="px-4 py-2.5 rounded-xl bg-white border font-bold flex items-center gap-1"><Trophy size={18} /> See results</button>
            </div>

            <div className="mt-4 flex flex-col lg:flex-row gap-4 items-start">
              <section className="flex-1 w-full min-w-0 bg-white rounded-3xl border border-[#cbd8ec] p-3 sm:p-4">
                <div className="board-grid">
                  {boardQuestions.map((q, i) => {
                    const n = i + 1;
                    const isDone = player.position >= n;
                    const isNext = n === player.position + 1;
                    return (
                      <button key={n} onClick={() => openSquare(n)} className={`square ${isDone ? "done" : isNext ? "next" : "locked"}`} aria-label={`Square ${n}, ${UNIT_META[q.unit].label}`}>
                        <span className="absolute top-1.5 left-2 text-xs font-black text-[#64748b]">{n}</span>
                        {q.special === "double" && <span className="chip bg-[#fef3c7] text-[#92400e]">×2 Double</span>}
                        {q.special === "bonus" && <span className="chip bg-[#dcfce7] text-[#166534]">+10 Bonus</span>}
                        {q.special === "comment" && <span className="chip bg-[#ede9fe] text-[#5b21b6]">✍️ Writing +5</span>}
                        {q.special === "writing" && <span className="chip bg-[#ede9fe] text-[#5b21b6]">✍️ Writing +5</span>}
                        {q.special === "nohint" && <span className="chip bg-[#fee2e2] text-[#991b1b]">No Hint</span>}
                        <span className="text-3xl" aria-hidden>{UNIT_META[q.unit].icon}</span>
                        <span className="text-[12px] font-bold leading-tight" style={{ color: UNIT_META[q.unit].color }}>{UNIT_META[q.unit].label}</span>
                        <span className="text-[11px] text-[#64748b]">{q.type}</span>
                        {isDone && <span className="text-[11px] font-bold text-[#15803d]">✓ Done</span>}
                        {isNext && <span className="text-2xl" aria-label="You are here">📍</span>}
                      </button>
                    );
                  })}
                  <button onClick={() => openSquare(TOTAL + 1)} className="square final-square col-span-2 lg:col-span-2" aria-label={`Final square ${TOTAL + 1} Viral Post`}>
                    <span className="absolute top-1.5 left-2 text-xs font-black">{TOTAL + 1}</span>
                    <Megaphone size={32} /><span className="font-black text-lg leading-tight">VIRAL POST!</span><span className="text-xs text-blue-100">Finish all {TOTAL} squares</span>
                    {player.position >= TOTAL && <span className="text-2xl">📍 You are here!</span>}
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold text-[#475569]"><span>● Next square</span><span>✓ Completed</span><span>📍 Your token</span></div>
              </section>

              <aside className="w-full lg:w-[300px] shrink-0 bg-white rounded-3xl border border-[#cbd8ec] p-4">
                <h2 className="text-xl font-black flex items-center gap-2"><Trophy className="text-amber-500" /> Your progress</h2>
                <div className="mt-3 rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-3">
                  <p className="font-black text-lg [overflow-wrap:anywhere]">{player.name}</p>
                  <p className="text-sm text-[#64748b]">{player.className}</p>
                  <div className="mt-2 flex justify-between text-sm"><span>Score <strong className="text-lg">{player.score}</strong></span><span>Level <strong>{levelOf(player.score)}</strong></span><span>Squares <strong>{player.position}/{TOTAL}</strong></span></div>
                  <div className="mt-2"><div className="h-2.5 bg-[#e2e8f0] rounded-full overflow-hidden"><div className="h-full bg-[var(--fb)]" style={{ width: `${(player.position / TOTAL) * 100}%` }} /></div><p className="mt-1 text-xs text-[#64748b]">🏅 Badges: {badgesOf(player.position)} • Streak: {player.streak}</p></div>
                </div>
                <div className="mt-4 bg-[#e8f0fb] rounded-2xl p-3 text-sm"><p className="font-bold">Scoring</p><p className="mt-1">Correct +10 • No hint +2 • Streak 3 +5 • Q7 ×2 • Q14 +10 • Writing Q15, Q19, Q23, Q31 +5</p><p className="ar mt-1" dir="rtl">التلميح −3 نقاط.</p></div>
              </aside>
            </div>
          </div>
        )}

        {screen === "result" && (
          <section className="bg-white rounded-3xl border border-[#cbd8ec] overflow-hidden">
            <div className="bg-[var(--fb)] text-white px-5 sm:px-8 py-8 text-center">
              <div className="text-6xl" aria-hidden>🏆</div>
              <h1 className="text-[clamp(28px,6vw,44px)] font-black mt-2">Your Result — You Reached the Viral Post!</h1>
              <p className="mt-2 text-blue-50 text-lg">Solo result card</p>
            </div>
            <div className="px-5 sm:px-8 py-6">
              <div className="max-w-2xl mx-auto rounded-2xl border border-[#cbd8ec] p-5 bg-[#f8fafc]">
                <p className="font-black text-2xl [overflow-wrap:anywhere]">👤 {player.name || "Player"}{player.className ? ` | ${player.className}` : ""}</p>
                <p className="text-[#64748b] mt-1">{player.className}</p>
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="bg-white rounded-xl border p-3"><p className="text-sm text-[#64748b] font-bold">Score</p><p className="text-2xl font-black">{player.score}</p></div>
                  <div className="bg-white rounded-xl border p-3"><p className="text-sm text-[#64748b] font-bold">Level</p><p className="text-2xl font-black">{levelOf(player.score)}</p></div>
                  <div className="bg-white rounded-xl border p-3"><p className="text-sm text-[#64748b] font-bold">Badges</p><p className="text-2xl font-black">{badgesOf(player.position)}</p></div>
                  <div className="bg-white rounded-xl border p-3"><p className="text-sm text-[#64748b] font-bold">Squares</p><p className="text-2xl font-black">{player.position}/{TOTAL}</p></div>
                </div>
                <p className="mt-4 text-center font-bold">Score: {percent}% • Writing Challenges: {player.writingChallengeScore} / 20</p>
                {resultSaving && <p className="mt-2 text-center text-sm text-[#5b6b82]">Saving your result…</p>}
                {resultSaveError && <p className="mt-2 text-center text-sm font-bold text-[#991b1b]">{resultSaveError}</p>}
                {passed && <p className="ar text-center mt-3 text-xl font-black text-[#166534]" dir="rtl">الأستاذ يهنئك على نتيجتك</p>}
                {!passed && player.position < TOTAL && <p className="text-center mt-3 text-[#334155]">Keep going — finish all {TOTAL} squares to complete your journey.</p>}
              </div>
              <p className="ar text-center mt-4 text-xl font-bold" dir="rtl">{CONFIG.teacherName}</p>
              <div className="mt-5 flex flex-wrap justify-center gap-2"><button onClick={playAgain} className="px-6 py-3 rounded-xl bg-[var(--fb)] text-white font-black">Play Again</button><button onClick={() => setScreen("board")} className="px-5 py-3 rounded-xl border font-bold">Back to Board</button><button onClick={() => setScreen("home")} className="px-5 py-3 rounded-xl border font-bold">Home</button></div>
            </div>
          </section>
        )}
      </main>

      {showInstructions && (
        <div className="fixed inset-0 overflow-y-auto bg-black/50 z-50 pt-[max(1rem,var(--safe-area-inset-top))] pb-6 px-3" role="dialog" aria-modal="true" aria-label="Instructions">
          <div className="min-h-full flex items-center justify-center"><div className="bg-white w-full max-w-2xl rounded-3xl p-5 sm:p-7">
            <div className="flex justify-between gap-3"><h2 className="text-2xl font-black">How to play</h2><button onClick={() => setShowInstructions(false)} className="px-3 py-1.5 rounded-lg border font-bold">Close</button></div>
            <ol className="mt-4 flex flex-col gap-3 text-[16px] leading-relaxed list-decimal pl-5"><li>Enter your name, choose your class, and press <strong>Start</strong>.</li><li>On your turn, tap your <strong>next square only</strong>.</li><li>Read the question and choose one of 3 answers.</li><li>Correct = +10, +2 without a hint. Hint costs −3 and hides one wrong option.</li><li>Special squares: Q7 ×2, Q14 +10, Q21 No Hint, Writing Challenges Q15, Q19, Q23, Q31 +5.</li><li>Finish all {TOTAL} squares to reach the Viral Post. Then see your result.</li></ol>
            <p className="ar mt-4 text-[16px]" dir="rtl">العب بالترتيب، اختر إجابة واحدة، واجمع النقاط حتى تصل إلى المنشور الأكثر انتشارًا.</p>
          </div></div>
        </div>
      )}

      {activeQ !== null && (() => { const q = boardQuestions[activeQ]; const meta = UNIT_META[q.unit]; return (
        <div className="fixed inset-0 overflow-y-auto bg-black/50 z-50 pt-[max(1rem,var(--safe-area-inset-top))] pb-6 px-3" role="dialog" aria-modal="true" aria-label={`Question ${activeQ + 1}`}>
          <div className="min-h-full flex items-center justify-center"><div className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl">
            <div className="bg-[var(--fb)] text-white px-5 py-4 flex items-start justify-between gap-3">
              <div className="flex gap-2 items-center"><span className="w-11 h-11 rounded-full bg-white text-[var(--fb)] grid place-items-center font-black text-xl shrink-0">{player.name?.[0] || "Y"}</span><div><p className="font-black [overflow-wrap:anywhere]">{player.name} • Square {activeQ + 1}</p><p className="text-xs text-blue-100">{meta.label} • {q.type} • {q.special === "double" ? "Double Points ×2" : q.special === "bonus" ? "Bonus +10" : q.special === "writing" ? "Writing Challenge +5" : q.special === "nohint" ? "No Hint" : ""}</p></div></div>
              <button onClick={() => setActiveQ(null)} className="px-3 py-1.5 rounded-lg bg-white/20 font-bold shrink-0">Close ✕</button>
            </div>
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap gap-2"><span className="chip bg-[#e8f0fb] text-[var(--fb-dark)]">{meta.icon} {meta.label}</span><span className="chip bg-[#dcfce7] text-[#166534]">{q.type}</span>{q.special && <span className="chip bg-amber-100 text-amber-800">{q.special === "double" ? "×2 Double Points" : q.special === "bonus" ? "+10 Bonus" : q.special === "writing" ? "✍️ Writing +5" : "No Hint"}</span>}</div>
              <h2 className="text-[clamp(20px,5vw,28px)] font-black leading-snug mt-4" dir="ltr">{renderQuestionText(q)}</h2>
              <div className="mt-5 flex flex-col gap-3">
                {q.options.map((opt, i) => {
                  if (hiddenOpt === i) return null;
                  let cls = "opt-btn";
                  if (answered && i === q.answer) cls += " correct";
                  if (answered && i === selected && i !== q.answer) cls += " wrong";
                  return <button key={i} disabled={answered} onClick={() => chooseOption(i)} className={cls}><span className="font-black mr-2">{["A", "B", "C"][i]}.</span> <span dir="ltr">{opt}</span> {answered && i === q.answer && "✓"}</button>;
                })}
              </div>
              {q.special === "writing" && !writingSubmitted && (
                <div className="mt-5 bg-[#f8fafc] border border-[#e2e8f0] rounded-2xl p-4">
                  <label className="font-bold block">Write a sentence using “{q.keyword}” <span className="ar font-normal" dir="rtl">(اكتب جملة باستخدام الكلمة)</span></label>
                  <p className="mt-2 text-[15px] text-[#475569]">💡 Hint: {q.hint}</p>
                  {q.hintAr && <p className="ar mt-1 text-[15px] text-[#475569]">{q.hintAr}</p>}
                  <textarea value={writingText} onChange={e => setWritingText(e.target.value)} rows={3} className="mt-3 w-full border-2 border-[#cbd8ec] rounded-xl p-3 text-[16px]" placeholder="Write your sentence here..." dir="ltr" />
                  <div className="mt-2 flex flex-wrap gap-2"><button onClick={submitWriting} className="px-4 py-2 rounded-lg bg-[var(--fb)] text-white font-bold">Check sentence (+5)</button><button onClick={skipWriting} className="px-4 py-2 rounded-lg border font-bold">Skip</button></div>
                  <p className="mt-2 text-sm text-[#64748b]">Your sentence needs at least 8 characters and the word “{q.keyword}”.</p>
                </div>
              )}
              {q.special === "writing" && writingSubmitted && (
                <div className="mt-5 rounded-2xl p-4 bg-[#e8f0fb]">
                  <p className="font-black text-lg">{writingValid ? "Great writing! +5 points" : "Writing Challenge: +0 points"}</p>
                  {writingMsg && <p className="mt-1 font-bold text-[#991b1b]">{writingMsg}</p>}
                  <p className="mt-2 text-[15px] text-[#334155]">💡 Hint: {q.hint}</p>
                  {q.hintAr && <p className="ar mt-1 text-[15px] text-[#334155]">{q.hintAr}</p>}
                </div>
              )}
              {!answered && q.special !== "writing" && <div className="mt-4 flex flex-wrap gap-2"><button onClick={useHint} disabled={q.special === "nohint"} className="px-4 py-2.5 rounded-xl bg-amber-400 font-black flex items-center gap-1"><Lightbulb size={18} /> Hint (−3)</button><span className="text-sm text-[#64748b] self-center">Hint hides one wrong option.</span></div>}
              {answered && (
                <div className={`mt-5 rounded-2xl p-4 ${wasCorrect ? "bg-[#dcfce7]" : "bg-[#fee2e2]"}`}>
                  <p className="font-black text-lg flex items-center gap-2">{wasCorrect ? <><CheckCircle2 className="text-green-700" /> Correct! +{earned} points</> : <><XCircle className="text-red-700" /> Not correct — 0 points</>}</p>
                  <p className="mt-2 text-[16px] leading-relaxed" dir="ltr">{q.explanation}</p>
                  <p className="ar mt-2 text-[16px]" dir="rtl">{q.explanationAr}</p>
                  {!wasCorrect && q.special !== "writing" && <p className="mt-2 font-bold">Correct answer: {q.options[q.answer]}</p>}
                  {wasCorrect && q.special === "comment" && !commentDone && (
                    <div className="mt-4 bg-white rounded-xl p-3 border"><label className="font-bold block">Comment Challenge: write a sentence using “{q.keyword}” <span className="ar font-normal" dir="rtl">(اكتب جملة باستخدام الكلمة)</span></label><textarea value={commentText} onChange={e => setCommentText(e.target.value)} rows={3} className="mt-2 w-full border-2 border-[#cbd8ec] rounded-xl p-3 text-[16px]" placeholder="Write your sentence here..." dir="ltr" /><div className="mt-2 flex flex-wrap gap-2"><button onClick={submitComment} className="px-4 py-2 rounded-lg bg-[var(--fb)] text-white font-bold">Check sentence (+5)</button><button onClick={skipComment} className="px-4 py-2 rounded-lg border font-bold">Skip comment</button></div>{commentMsg && <p className="mt-2 text-[#991b1b] font-bold">{commentMsg}</p>}</div>
                  )}
                  {wasCorrect && q.special === "comment" && commentDone && <p className="mt-3 font-bold text-green-800">✓ Comment Challenge complete.</p>}
                </div>
              )}
              {answered && <button onClick={continueGame} className="mt-4 w-full py-3.5 rounded-xl bg-[var(--fb)] text-white font-black text-lg flex items-center justify-center gap-2">Continue <ChevronRight /></button>}
              {!answered && q.special !== "writing" && <p className="mt-4 text-sm text-[#64748b] text-center">Choose one answer. You cannot change it after answering.</p>}
            </div>
          </div></div>
        </div>
      ); })()}
      <footer className="mx-auto max-w-6xl px-4 pb-8 text-center text-sm text-[#5b6b82]">Units 1–4 • Grammar &amp; Vocabulary Challenge{resultSaving ? " • Saving result…" : ""}</footer>
    </div>
  );
}
