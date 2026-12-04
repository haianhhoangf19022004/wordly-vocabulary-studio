"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDownToLine, ArrowUpFromLine, BookOpen, Bookmark, Check, ChevronLeft,
  ChevronRight, CircleHelp, Clock3, Flame, Headphones, LayoutDashboard,
  ListFilter, Menu, Plus, Search, Sparkles, Target, Trash2, Volume2, X,
  GraduationCap, RotateCcw, TrendingUp, Layers3
} from "lucide-react";
import * as XLSX from "xlsx";

type Word = {
  id: string; word: string; meaning: string; example: string; pronunciation: string;
  category: string; partOfSpeech: string; notes: string; dueAt: number;
  interval: number; ease: number; repetitions: number; lastReviewed?: number;
  createdAt: number; status?: "new" | "learning" | "mastered";
};
type View = "overview" | "library" | "flashcards" | "review" | "quiz";

const STORAGE_KEY = "wordly-vocabulary-v1";

const starterWords: Omit<Word, "id" | "createdAt" | "dueAt" | "interval" | "ease" | "repetitions">[] = [
  { word:"articulate", meaning:"diễn đạt rõ ràng, mạch lạc", example:"She can articulate complex ideas in a simple way.", pronunciation:"ar-TIK-yuh-luht", category:"Communication", partOfSpeech:"verb", notes:"Often used in professional contexts.", status:"learning" },
  { word:"nuance", meaning:"sắc thái tinh tế; sự khác biệt nhỏ", example:"Good writing captures the nuance of human emotion.", pronunciation:"NOO-ahns", category:"Communication", partOfSpeech:"noun", notes:"A subtle distinction.", status:"new" },
  { word:"compelling", meaning:"đầy sức thuyết phục, hấp dẫn", example:"The campaign tells a compelling brand story.", pronunciation:"kuhm-PEL-ing", category:"Marketing", partOfSpeech:"adjective", notes:"Strong enough to hold attention.", status:"learning" },
  { word:"leverage", meaning:"tận dụng để tạo lợi thế", example:"We can leverage customer insights to improve the product.", pronunciation:"LEV-er-ij", category:"Business", partOfSpeech:"verb", notes:"Also a noun in finance.", status:"new" },
  { word:"insightful", meaning:"sâu sắc, có nhiều hiểu biết", example:"Her feedback was thoughtful and insightful.", pronunciation:"IN-sाइट-ful", category:"Communication", partOfSpeech:"adjective", notes:"Shows a deep understanding.", status:"new" },
  { word:"sustainable", meaning:"bền vững, có thể duy trì lâu dài", example:"The team needs a sustainable growth strategy.", pronunciation:"suh-STAY-nuh-bul", category:"Business", partOfSpeech:"adjective", notes:"Can refer to environment or long-term viability.", status:"learning" },
  { word:"perception", meaning:"nhận thức; cách nhìn nhận", example:"Brand perception can change over time.", pronunciation:"per-SEP-shun", category:"Marketing", partOfSpeech:"noun", notes:"How something is understood or regarded.", status:"new" },
  { word:"resilient", meaning:"kiên cường; có khả năng phục hồi", example:"A resilient team adapts quickly to change.", pronunciation:"ri-ZIL-yuhnt", category:"Lifestyle", partOfSpeech:"adjective", notes:"Able to recover after difficulty.", status:"new" },
  { word:"ambiguous", meaning:"mơ hồ, có nhiều cách hiểu", example:"The brief was too ambiguous to act on.", pronunciation:"am-BIG-yoo-us", category:"Communication", partOfSpeech:"adjective", notes:"Not having one clear meaning.", status:"new" },
  { word:"align", meaning:"đồng bộ; thống nhất", example:"Let's align our priorities before the meeting.", pronunciation:"uh-LINE", category:"Business", partOfSpeech:"verb", notes:"Common in workplace communication.", status:"learning" },
  { word:"authentic", meaning:"chân thực, xác thực", example:"Audiences respond to authentic storytelling.", pronunciation:"aw-THEN-tik", category:"Marketing", partOfSpeech:"adjective", notes:"Genuine rather than artificial.", status:"new" },
  { word:"mitigate", meaning:"giảm thiểu, làm dịu bớt", example:"The new process helps mitigate potential risks.", pronunciation:"MIT-i-gayt", category:"Business", partOfSpeech:"verb", notes:"Often used with risk, impact, or damage.", status:"new" },
  { word:"concise", meaning:"ngắn gọn nhưng đủ ý", example:"Keep the presentation concise and focused.", pronunciation:"kuhn-SICE", category:"Communication", partOfSpeech:"adjective", notes:"Not the same as incomplete.", status:"new" },
  { word:"retention", meaning:"sự duy trì, giữ chân", example:"Customer retention is a key growth metric.", pronunciation:"ri-TEN-shun", category:"Marketing", partOfSpeech:"noun", notes:"Often used in customer or employee contexts.", status:"new" },
  { word:"proactive", meaning:"chủ động, đi trước một bước", example:"A proactive approach prevents small issues from growing.", pronunciation:"proh-AK-tiv", category:"Business", partOfSpeech:"adjective", notes:"Acting before a problem occurs.", status:"new" },
  { word:"subtle", meaning:"tinh tế, khó nhận ra ngay", example:"There is a subtle difference between the two tones.", pronunciation:"SUT-ul", category:"Lifestyle", partOfSpeech:"adjective", notes:"Small but meaningful.", status:"new" },
  { word:"coherent", meaning:"mạch lạc, logic, nhất quán", example:"The proposal presents a coherent strategy.", pronunciation:"koh-HEER-uhnt", category:"Communication", partOfSpeech:"adjective", notes:"Ideas fit together logically.", status:"new" },
  { word:"engagement", meaning:"sự tương tác; mức độ gắn kết", example:"The post generated strong audience engagement.", pronunciation:"en-GAYJ-muhnt", category:"Marketing", partOfSpeech:"noun", notes:"A key social media metric.", status:"new" },
  { word:"feasible", meaning:"khả thi, có thể thực hiện", example:"Let's find a feasible solution within the budget.", pronunciation:"FEE-zuh-bul", category:"Business", partOfSpeech:"adjective", notes:"Possible and practical.", status:"new" },
  { word:"intuitive", meaning:"trực quan, dễ hiểu hoặc dễ sử dụng", example:"The website has an intuitive interface.", pronunciation:"in-TOO-i-tiv", category:"Technology", partOfSpeech:"adjective", notes:"Easy to understand without instructions.", status:"new" },
];

function makeWord(w: Partial<Word> & { word: string; meaning: string }): Word {
  const now = Date.now();
  return {
    id: w.id || (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(now + Math.random())),
    word: w.word.trim(), meaning: w.meaning.trim(), example: w.example || "", pronunciation: w.pronunciation || "",
    category: w.category || "General", partOfSpeech: w.partOfSpeech || "", notes: w.notes || "",
    dueAt: w.dueAt ?? now, interval: w.interval ?? 0, ease: w.ease ?? 2.5, repetitions: w.repetitions ?? 0,
    lastReviewed: w.lastReviewed, createdAt: w.createdAt ?? now, status: w.status || "new"
  };
}

export default function Home() {
  const [words, setWords] = useState<Word[]>([]);
  const [view, setView] = useState<View>("overview");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All topics");
  const [hydrated, setHydrated] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizChoice, setQuizChoice] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [toast, setToast] = useState("");
  const [form, setForm] = useState({ word:"", meaning:"", example:"", category:"Business", partOfSpeech:"", pronunciation:"", notes:"" });
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setWords(JSON.parse(saved));
      else setWords(starterWords.map(w => makeWord(w)));
    } catch {
      setWords(starterWords.map(w => makeWord(w)));
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(words));
  }, [words, hydrated]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const topics = useMemo(() => ["All topics", ...Array.from(new Set(words.map(w => w.category))).sort()], [words]);
  const dueWords = useMemo(() => words.filter(w => w.dueAt <= Date.now()), [words]);
  const filtered = useMemo(() => words.filter(w => {
    const q = search.toLowerCase();
    return (w.word.toLowerCase().includes(q) || w.meaning.toLowerCase().includes(q) || w.example.toLowerCase().includes(q))
      && (category === "All topics" || w.category === category);
  }), [words, search, category]);
  const learned = words.filter(w => (w.repetitions || 0) > 0).length;
  const mastered = words.filter(w => (w.repetitions || 0) >= 4).length;
  const accuracy = words.length ? Math.round((words.filter(w => w.repetitions > 0).length / words.length) * 100) : 0;
  const today = new Date().toLocaleDateString("en-US", { weekday:"long", month:"long", day:"numeric" });

  const notify = (message: string) => setToast(message);
  const navigate = (v: View) => { setView(v); setMobileNav(false); setCardIndex(0); setRevealed(false); setQuizIndex(0); setQuizChoice(null); setQuizScore(0); setQuizDone(false); };

  function rateWord(word: Word, quality: number) {
    let interval = word.interval || 0;
    let ease = word.ease || 2.5;
    let repetitions = word.repetitions || 0;
    if (quality < 3) { repetitions = 0; interval = 1; }
    else {
      if (repetitions === 0) interval = 1;
      else if (repetitions === 1) interval = 3;
      else interval = Math.max(1, Math.round(interval * ease));
      repetitions += 1;
      ease = Math.max(1.3, ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
    }
    const updated = { ...word, interval, ease, repetitions, dueAt: Date.now() + interval * 86400000, lastReviewed: Date.now(), status: repetitions >= 4 ? "mastered" as const : "learning" as const };
    setWords(prev => prev.map(w => w.id === word.id ? updated : w));
  }

  function speak(word: string) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) { notify("Pronunciation is not supported in this browser."); return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "en-US"; utterance.rate = 0.88;
    window.speechSynthesis.speak(utterance);
  }

  function addWord(e: React.FormEvent) {
    e.preventDefault();
    if (!form.word.trim() || !form.meaning.trim()) return;
    setWords(prev => [makeWord(form), ...prev]);
    setForm({ word:"", meaning:"", example:"", category:"Business", partOfSpeech:"", pronunciation:"", notes:"" });
    setShowAdd(false); notify("Word added to your library.");
  }

  function deleteWord(id: string) {
    setWords(prev => prev.filter(w => w.id !== id));
    notify("Word removed.");
  }

  function exportCSV() {
    const headers = ["word","meaning","example","pronunciation","category","partOfSpeech","notes"];
    const rows = words.map(w => headers.map(h => `"${String((w as any)[h] || "").replace(/"/g, '""')}"`).join(","));
    const blob = new Blob([[headers.join(","), ...rows].join("\n")], { type:"text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob); const a = document.createElement("a");
    a.href = url; a.download = "wordly-vocabulary.csv"; a.click(); URL.revokeObjectURL(url);
    notify("Your vocabulary has been exported.");
  }

  async function importFile(file?: File) {
    if (!file) return;
    try {
      const buffer = await file.arrayBuffer();
      const workbook = XLSX.read(buffer, { type:"array" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval:"" });
      const normalize = (s: string) => s.toLowerCase().trim().replace(/[\s_-]+/g, "");
      const pick = (row: Record<string, unknown>, keys: string[]) => {
        const entry = Object.entries(row).find(([k]) => keys.includes(normalize(k)));
        return entry ? String(entry[1] ?? "").trim() : "";
      };
      const imported = rows.map(r => {
        const word = pick(r, ["word","vocabulary","tuvung","english","term"]);
        const meaning = pick(r, ["meaning","definition","nghia","nghiatiengviet","translation","vietnamese"]);
        if (!word || !meaning) return null;
        return makeWord({
          word, meaning,
          example: pick(r, ["example","examplesentence","vidu","sentence"]),
          pronunciation: pick(r, ["pronunciation","phonetic","ipa","phienam"]),
          category: pick(r, ["category","topic","chude","chủđề"]) || "Imported",
          partOfSpeech: pick(r, ["partofspeech","type","loaitu"]),
          notes: pick(r, ["notes","note","ghichu"])
        });
      }).filter(Boolean) as Word[];
      if (!imported.length) { notify("No valid rows found. Check the word and meaning columns."); return; }
      setWords(prev => [...imported, ...prev]); notify(`Imported ${imported.length} words successfully.`);
    } catch { notify("Could not read this file. Please try a CSV or Excel file."); }
    finally { if (fileRef.current) fileRef.current.value = ""; }
  }

  const navItems: { id: View; label: string; icon: any }[] = [
    { id:"overview", label:"Overview", icon:LayoutDashboard },
    { id:"library", label:"My vocabulary", icon:BookOpen },
    { id:"flashcards", label:"Flashcards", icon:Layers3 },
    { id:"review", label:"Daily review", icon:RotateCcw },
    { id:"quiz", label:"Quick quiz", icon:Target },
  ];

  const reviewQueue = view === "review" ? (dueWords.length ? dueWords : words.slice(0, 10)) : words;
  const activeCard = reviewQueue[cardIndex];
  const quizWords = useMemo(() => {
    return [...words].sort(() => Math.random() - 0.5).slice(0, Math.min(10, words.length));
  }, [view, words]);
  const quizOptions = useMemo(() => {
    if (!quizWords[quizIndex]) return [];
    return [quizWords[quizIndex].meaning, ...words
      .filter(w => w.id !== quizWords[quizIndex].id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map(w => w.meaning)
    ].sort((a, b) => a.localeCompare(b));
  }, [quizWords, quizIndex, words]);

  function answerQuiz(choice: string) {
    if (quizChoice || !quizWords[quizIndex]) return;
    setQuizChoice(choice);
    if (choice === quizWords[quizIndex].meaning) setQuizScore(s => s + 1);
  }
  function nextQuiz() {
    if (quizIndex + 1 >= quizWords.length) setQuizDone(true);
    else { setQuizIndex(i => i + 1); setQuizChoice(null); }
  }

  if (!hydrated) return <div className="loading-screen"><div className="brand-mark">W.</div><span>Preparing your word space</span></div>;

  return (
    <main className="app-shell">
      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
        <div className="brand"><div className="brand-mark">W.</div><div><div className="brand-name">wordly<span>.</span></div><div className="brand-caption">VOCABULARY STUDIO</div></div></div>
        <div className="side-label">YOUR SPACE</div>
        <nav>{navItems.map(item => { const Icon = item.icon; return <button key={item.id} className={`nav-link ${view === item.id ? "active" : ""}`} onClick={() => navigate(item.id)}><Icon size={18}/><span>{item.label}</span>{item.id === "review" && dueWords.length > 0 && <b className="nav-count">{dueWords.length}</b>}</button>; })}</nav>
        <div className="sidebar-bottom">
          <div className="daily-note"><Sparkles size={17}/><p>A little progress each day adds up to remarkable results.</p><span>— WORDLY NOTE</span></div>
          <div className="profile-row"><div className="avatar">Y</div><div><strong>Your learning space</strong><small>Personal edition</small></div><span className="online-dot"/></div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <button className="mobile-menu icon-button" onClick={() => setMobileNav(!mobileNav)}><Menu size={20}/></button>
          <div className="breadcrumb">YOUR SPACE <span>/</span> <b>{navItems.find(n => n.id === view)?.label.toUpperCase()}</b></div>
          <div className="top-actions"><span className="date-label">{today}</span><button className="top-add" onClick={() => setShowAdd(true)}><Plus size={16}/> Add a word</button></div>
        </header>

        <div className="content-wrap">
          {view === "overview" && <>
            <div className="page-intro"><div><div className="eyebrow">A SPACE TO GROW, ONE WORD AT A TIME</div><h1>Your words,<br/><em>your world.</em></h1><p className="intro-copy">Build a richer vocabulary through small, meaningful learning moments.</p></div><div className="intro-art"><div className="art-circle"><span>言</span></div><div className="art-caption">LEARN · REFLECT · REMEMBER</div></div></div>
            <div className="stats-grid">
              <Stat icon={<BookOpen size={18}/>} label="WORDS COLLECTED" value={words.length} note="In your personal library"/>
              <Stat icon={<Flame size={18}/>} label="WORDS IN PROGRESS" value={learned} note="You have started reviewing"/>
              <Stat icon={<Bookmark size={18}/>} label="MASTERED WORDS" value={mastered} note="Four or more successful reviews"/>
              <Stat icon={<Target size={18}/>} label="READY TO REVIEW" value={dueWords.length} note="Words due for practice"/>
            </div>
            <div className="dashboard-grid">
              <section className="panel focus-panel"><div className="panel-head"><div><div className="eyebrow">YOUR NEXT STEP</div><h2>Make today count.</h2></div><span className="soft-icon"><Target size={19}/></span></div><p className="panel-copy">A short review session is a lovely way to keep new words close.</p><div className="focus-progress"><div><span>Learning momentum</span><b>{accuracy}%</b></div><div className="progress-track"><span style={{width:`${accuracy}%`}}/></div></div><button className="primary-button" onClick={() => navigate("review")}>Start daily review <ChevronRight size={17}/></button><div className="focus-foot"><Clock3 size={14}/> Around 5 minutes a day</div></section>
              <section className="panel topic-panel"><div className="panel-head"><div><div className="eyebrow">EXPLORE YOUR COLLECTION</div><h2>Topics & themes</h2></div><button className="text-button" onClick={() => navigate("library")}>View all <ChevronRight size={15}/></button></div><div className="topic-list">{topics.filter(t => t !== "All topics").slice(0,5).map((t,i) => { const count = words.filter(w => w.category === t).length; return <button key={t} className="topic-row" onClick={() => {setCategory(t);navigate("library");}}><span className={`topic-dot dot-${i%5}`}/><span>{t}</span><small>{count} words</small><ChevronRight size={15}/></button>; })}{topics.length <= 1 && <p className="empty-note">Your topics will appear here as you add words.</p>}</div></section>
            </div>
            <section className="panel recent-panel"><div className="panel-head"><div><div className="eyebrow">FRESH FROM YOUR LIBRARY</div><h2>Recently added</h2></div><button className="text-button" onClick={() => navigate("library")}>Explore library <ChevronRight size={15}/></button></div><div className="recent-grid">{words.slice(0,4).map(w => <button className="word-preview" key={w.id} onClick={() => {setSearch(w.word);navigate("library");}}><span className="word-type">{w.partOfSpeech || "WORD"}</span><strong>{w.word}</strong><span>{w.meaning}</span><small>{w.category}</small></button>)}</div></section>
          </>}

          {view === "library" && <><div className="section-heading"><div><div className="eyebrow">A GROWING COLLECTION</div><h1>My vocabulary<span>.</span></h1><p>Every new word is a new way to express yourself.</p></div><div className="heading-actions"><button className="outline-button" onClick={() => fileRef.current?.click()}><ArrowUpFromLine size={16}/> Import</button><button className="outline-button" onClick={exportCSV}><ArrowDownToLine size={16}/> Export</button><button className="primary-button compact" onClick={() => setShowAdd(true)}><Plus size={16}/> Add word</button></div></div><div className="library-toolbar"><div className="search-box"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search words, meanings, examples..."/></div><div className="filter-select"><ListFilter size={16}/><select value={category} onChange={e=>setCategory(e.target.value)}>{topics.map(t=><option key={t}>{t}</option>)}</select></div><span className="result-count">{filtered.length} WORDS</span></div><div className="word-table-wrap"><table className="word-table"><thead><tr><th>WORD</th><th>MEANING</th><th>TOPIC</th><th>STATUS</th><th/></tr></thead><tbody>{filtered.map(w=><tr key={w.id}><td><strong className="table-word">{w.word}</strong><small>{w.partOfSpeech}</small></td><td><span>{w.meaning}</span>{w.example && <small className="example-line">{w.example}</small>}</td><td><span className="category-pill">{w.category}</span></td><td><span className={`status-pill ${w.status || "new"}`}>{w.status || "new"}</span></td><td><div className="row-actions"><button title="Pronounce" onClick={()=>speak(w.word)}><Volume2 size={16}/></button><button title="Delete" onClick={()=>deleteWord(w.id)}><Trash2 size={16}/></button></div></td></tr>)}</tbody></table>{filtered.length===0 && <div className="empty-state"><BookOpen size={26}/><h3>No words found</h3><p>Try another search or add a new word to your collection.</p></div>}</div></>}

          {(view === "flashcards" || view === "review") && <><div className="section-heading centered-heading"><div><div className="eyebrow">{view === "review" ? "SPACED REPETITION" : "ACTIVE RECALL PRACTICE"}</div><h1>{view === "review" ? "A moment to remember." : "Flip your perspective."}</h1><p>{view === "review" ? `${dueWords.length} words are ready for a little attention.` : "Take your time. Let each word find its place."}</p></div></div>{reviewQueue.length === 0 ? <div className="empty-state big-empty"><Sparkles size={30}/><h3>Your word journey starts here.</h3><p>Add a few words to begin your first flashcard session.</p><button className="primary-button" onClick={()=>setShowAdd(true)}>Add your first word <Plus size={16}/></button></div> : <div className="study-layout"><div className="study-meta"><span>{String(cardIndex+1).padStart(2,"0")} <i>/</i> {String(reviewQueue.length).padStart(2,"0")}</span><span>{view === "review" ? "TODAY'S REVIEW" : "YOUR FLASHCARD DECK"}</span></div><button className={`flashcard ${revealed ? "is-revealed" : ""}`} onClick={()=>setRevealed(!revealed)}><span className="card-topline">{activeCard?.category} <span>WORDLY STUDY CARD</span></span>{!revealed ? <><span className="card-word">{activeCard?.word}</span><span className="card-pos">{activeCard?.partOfSpeech || "VOCABULARY"}</span><span className="card-hint">TAP TO REVEAL MEANING</span></> : <><span className="card-meaning">{activeCard?.meaning}</span>{activeCard?.example && <span className="card-example">“{activeCard.example}”</span>}<span className="card-hint">TAP TO SEE THE WORD</span></>}<span className="card-decoration">W.</span></button><div className="study-controls"><button className="icon-button large" onClick={()=>speak(activeCard?.word || "")}><Volume2 size={19}/></button><button className="outline-button" onClick={()=>{setCardIndex(i=>(i-1+reviewQueue.length)%reviewQueue.length);setRevealed(false);}}><ChevronLeft size={17}/> Previous</button><button className="primary-button" onClick={()=>{if(view==="review" && activeCard) rateWord(activeCard, revealed?4:2);setCardIndex(i=>(i+1)%reviewQueue.length);setRevealed(false);}}>{view==="review" ? "Review next" : "Next card"} <ChevronRight size={17}/></button></div>{view==="review" && revealed && <div className="rating-row"><span>How well did you remember?</span><button onClick={()=>{rateWord(activeCard!,1);setCardIndex(i=>(i+1)%reviewQueue.length);setRevealed(false);}}>Again</button><button onClick={()=>{rateWord(activeCard!,3);setCardIndex(i=>(i+1)%reviewQueue.length);setRevealed(false);}}>Hard</button><button onClick={()=>{rateWord(activeCard!,4);setCardIndex(i=>(i+1)%reviewQueue.length);setRevealed(false);}}>Good</button><button onClick={()=>{rateWord(activeCard!,5);setCardIndex(i=>(i+1)%reviewQueue.length);setRevealed(false);}}>Easy</button></div>}<p className="study-caption">A word remembered is a word made your own.</p></div>}</>}

          {view === "quiz" && <><div className="section-heading centered-heading"><div><div className="eyebrow">A LITTLE CHECK-IN</div><h1>See what stays with you.</h1><p>Choose the meaning that feels right. Learn as you go.</p></div></div>{words.length < 4 ? <div className="empty-state big-empty"><CircleHelp size={30}/><h3>Add a few more words first.</h3><p>A quiz needs at least four words in your library.</p><button className="primary-button" onClick={()=>setShowAdd(true)}>Add a word <Plus size={16}/></button></div> : quizDone ? <div className="quiz-result"><div className="result-seal"><GraduationCap size={30}/></div><div className="eyebrow">SESSION COMPLETE</div><h2>Lovely work.</h2><div className="score-number">{quizScore}<span>/{quizWords.length}</span></div><p>You got {Math.round(quizScore/quizWords.length*100)}% of the answers right.</p><button className="primary-button" onClick={()=>navigate("quiz")}>Try another round <RotateCcw size={16}/></button></div> : quizWords.length > 0 && <div className="quiz-card"><div className="quiz-progress"><span>QUESTION {quizIndex+1} OF {quizWords.length}</span><div className="progress-track"><span style={{width:`${(quizIndex+1)/quizWords.length*100}%`}}/></div></div><div className="quiz-prompt"><span className="word-type">{quizWords[quizIndex].category}</span><h2>{quizWords[quizIndex].word}</h2><p>Choose the best Vietnamese meaning.</p><button className="pronounce-link" onClick={()=>speak(quizWords[quizIndex].word)}><Volume2 size={15}/> Listen to pronunciation</button></div><div className="quiz-options">{quizOptions.map((option,i)=>{const correct=option===quizWords[quizIndex].meaning;return <button key={`${quizIndex}-${i}`} disabled={!!quizChoice} className={`quiz-option ${quizChoice && correct ? "correct" : ""} ${quizChoice===option && !correct ? "wrong" : ""}`} onClick={()=>answerQuiz(option)}><span>{String.fromCharCode(65+i)}</span>{option}{quizChoice && correct && <Check size={17}/>}</button>;})}</div>{quizChoice && <div className="quiz-feedback"><span>{quizChoice===quizWords[quizIndex].meaning ? "Well done — that's right." : `Not quite. The meaning is: ${quizWords[quizIndex].meaning}`}</span><button className="primary-button compact" onClick={nextQuiz}>{quizIndex+1===quizWords.length?"See results":"Next question"} <ChevronRight size={16}/></button></div>}</div>}</>}
        </div>
      </section>

      <input ref={fileRef} type="file" accept=".csv,.xlsx,.xls" hidden onChange={e=>importFile(e.target.files?.[0])}/>
      {showAdd && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowAdd(false);}}><div className="add-modal"><div className="modal-head"><div><div className="eyebrow">GROW YOUR VOCABULARY</div><h2>Add a new word</h2></div><button className="icon-button" onClick={()=>setShowAdd(false)}><X size={19}/></button></div><form onSubmit={addWord}><label>Word <span>*</span><input required value={form.word} onChange={e=>setForm({...form,word:e.target.value})} placeholder="e.g. meaningful"/></label><label>Vietnamese meaning <span>*</span><input required value={form.meaning} onChange={e=>setForm({...form,meaning:e.target.value})} placeholder="e.g. có ý nghĩa, đáng kể"/></label><label>Example sentence<input value={form.example} onChange={e=>setForm({...form,example:e.target.value})} placeholder="A meaningful conversation..."/></label><div className="form-row"><label>Topic<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{["Business","Marketing","Communication","Lifestyle","Technology","Academic","General"].map(x=><option key={x}>{x}</option>)}</select></label><label>Part of speech<input value={form.partOfSpeech} onChange={e=>setForm({...form,partOfSpeech:e.target.value})} placeholder="noun, verb..."/></label></div><label>Pronunciation guide<input value={form.pronunciation} onChange={e=>setForm({...form,pronunciation:e.target.value})} placeholder="Optional phonetic note"/></label><div className="modal-actions"><button type="button" className="outline-button" onClick={()=>setShowAdd(false)}>Cancel</button><button type="submit" className="primary-button">Save word <Check size={16}/></button></div></form></div></div>}
      {toast && <div className="toast"><Check size={16}/>{toast}</div>}
    </main>
  );
}

function Stat({icon,label,value,note}:{icon:React.ReactNode;label:string;value:number;note:string}) {
  return <div className="stat-card"><div className="stat-top"><span className="stat-icon">{icon}</span><span className="stat-label">{label}</span></div><div className="stat-value">{value.toString().padStart(2,"0")}</div><div className="stat-note">{note}</div></div>;
}
