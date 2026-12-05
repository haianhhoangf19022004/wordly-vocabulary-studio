 "use client";
import { useEffect, useState } from "react";
import { BookOpen, ChevronLeft, ChevronRight, CheckCircle2, Circle, Volume2, RotateCcw, Home, Layers, ClipboardList, Link2, Menu, X, Trophy, LockKeyhole } from "lucide-react";
import { chapters } from "../data/course";

type Tab = "tu-vung" | "mau-cau" | "bai-tap";
const STORAGE = "sorella-spa-english-progress-v1";

export default function HomePage() {
  const [chapterId, setChapterId] = useState<number | null>(null);
  const [tab, setTab] = useState<Tab>("tu-vung");
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [remembered, setRemembered] = useState<Record<string, boolean>>({});
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [matching, setMatching] = useState<Record<string,string>>({});
  const [checked, setChecked] = useState<Record<string,boolean>>({});
  const [mobileMenu, setMobileMenu] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    try { const saved = localStorage.getItem(STORAGE); if (saved) setRemembered(JSON.parse(saved)); } catch {}
  }, []);
  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    const load = () => setVoices(window.speechSynthesis.getVoices());
    load(); window.speechSynthesis.addEventListener?.("voiceschanged", load);
    return () => window.speechSynthesis.removeEventListener?.("voiceschanged", load);
  }, []);
  useEffect(() => { try { localStorage.setItem(STORAGE, JSON.stringify(remembered)); } catch {} }, [remembered]);

  const chapter = chapters.find(c => c.id === chapterId) || null;
  const vocabulary = chapter?.vocabulary || [];
  const sentences = chapter?.sentences || [];
  const activeCards = tab === "mau-cau" ? sentences : vocabulary;
  const activeCurrent = activeCards[cardIndex] || {en:"",vi:"",pronunciation:"",note:""};
  const totalLearned = chapters.reduce((sum,c)=>sum+c.vocabulary.filter((_,i)=>remembered[`${c.id}-tu-vung-${i}`]).length+c.sentences.filter((_,i)=>remembered[`${c.id}-mau-cau-${i}`]).length,0);
  const totalCards = chapters.reduce((sum,c)=>sum+c.vocabulary.length+c.sentences.length,0);
  const progress = totalCards ? Math.round(totalLearned/totalCards*100) : 0;

  function openChapter(id:number) { setChapterId(id); setTab("tu-vung"); setCardIndex(0); setFlipped(false); setAnswers({}); setMatching({}); setChecked({}); setMobileMenu(false); }
  function nextCard() { setCardIndex(i=>Math.min(i+1,activeCards.length-1)); setFlipped(false); }
  function prevCard() { setCardIndex(i=>Math.max(i-1,0)); setFlipped(false); }
  function markRemembered(value:boolean) {
    if (!chapter) return;
    const key = `${chapter.id}-${tab}-${cardIndex}`;
    setRemembered(old=>({...old,[key]:value}));
    if (cardIndex < activeCards.length-1) { setCardIndex(i=>i+1); setFlipped(false); }
  }
  function speak(text:string) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const femaleVoice = voices.find(v => /(female|samantha|victoria|ava|jenny|aria|zira|susan|karen|moira|tessa|allison|google us english)/i.test(v.name) && /^en/i.test(v.lang))
      || voices.find(v => /^en-US/i.test(v.lang)) || voices.find(v => /^en/i.test(v.lang));
    if (femaleVoice) utterance.voice = femaleVoice;
    utterance.lang = femaleVoice?.lang || "en-US"; utterance.rate = 0.94; utterance.pitch = 1.08; utterance.volume = 1;
    window.speechSynthesis.speak(utterance);
  }

  useEffect(()=>{ setCardIndex(0); setFlipped(false); },[tab,chapterId]);

  return <div className="app">
    <header className="topbar">
      <button className="mobile-toggle" onClick={()=>setMobileMenu(!mobileMenu)} aria-label="Mở menu">{mobileMenu?<X/>:<Menu/>}</button>
      <button className="brand" onClick={()=>{setChapterId(null);setMobileMenu(false)}}><span className="brand-mark">S</span><span><b>SORELLA</b><small>ENGLISH FOR SPA</small></span></button>
      <div className="top-right"><span className="progress-label">Tiến độ học</span><div className="progress-track"><i style={{width:`${progress}%`}}/></div><b>{progress}%</b></div>
    </header>
    <div className="layout">
      <aside className={`sidebar ${mobileMenu?"show":""}`}>
        <button className={!chapterId?"side-link active":"side-link"} onClick={()=>{setChapterId(null);setMobileMenu(false)}}><Home size={18}/> Tổng quan</button>
        <div className="side-heading">NỘI DUNG HỌC</div>
        {chapters.map(c=><button key={c.id} className={chapterId===c.id?"side-link active":"side-link"} onClick={()=>openChapter(c.id)}><span className="chapter-number">{String(c.id).padStart(2,"0")}</span><span>{c.title}</span>{c.status==="partial"&&<span className="tiny-dot"/>}</button>)}
        <div className="sidebar-note"><b>Mẹo học mỗi ngày</b><p>Học 10–15 từ, ôn lại và luyện nói thành câu. Học ít nhưng đều đặn sẽ dễ nhớ hơn.</p></div>
      </aside>
      <main className="main">
        {!chapter ? <section className="overview">
          <div className="welcome"><div><span className="eyebrow">SORELLA BEAUTY SPA · ĐÀO TẠO NỘI BỘ</span><h1>Tiếng Anh giao tiếp<br/><em>dành cho KTV Spa</em></h1><p>Học theo từng bước: nhớ từ tiếng Anh, hiểu nghĩa tiếng Việt, luyện câu và xử lý tình huống với khách nước ngoài.</p></div><div className="welcome-badge"><BookOpen size={32}/><b>8</b><small>CHƯƠNG HỌC</small></div></div>
          <div className="stats"><div className="stat"><span>TỪ & MẪU CÂU</span><b>{totalCards}</b><small>nội dung học</small></div><div className="stat"><span>ĐÃ GHI NHỚ</span><b>{totalLearned}</b><small>thẻ đã đánh dấu nhớ</small></div><div className="stat"><span>TIẾN ĐỘ</span><b>{progress}%</b><small>toàn bộ chương trình</small></div></div>
          <div className="section-head"><div><span className="eyebrow">LỘ TRÌNH ĐÀO TẠO</span><h2>Chọn chương để bắt đầu</h2></div><span className="muted">8 chương</span></div>
          <div className="chapter-grid">{chapters.map(c=><button className="chapter-card" key={c.id} onClick={()=>openChapter(c.id)}><div className="card-top"><span className="chapter-pill">CHƯƠNG {String(c.id).padStart(2,"0")}</span>{c.status==="partial"?<span className="partial">Bản nội dung một phần</span>:<CheckCircle2 size={17}/>}</div><h3>{c.title}</h3><p>{c.subtitle}</p><div className="card-bottom"><span>{c.vocabulary.length + c.sentences.length} mục học</span><span className="open-label">Vào học <ChevronRight size={16}/></span></div></button>)}</div>
          <div className="safety"><b>Lưu ý khi giao tiếp với khách</b><p>Chỉ giải thích trong phạm vi được đào tạo và theo nội dung Sorella đã phê duyệt. Không tự chẩn đoán, tự kết luận khách đủ điều kiện treatment hoặc cam kết kết quả. Câu hỏi chuyên môn, phản ứng bất thường hay vấn đề vượt thẩm quyền cần chuyển người phụ trách.</p></div>
        </section> : <section className="lesson">
          <button className="back" onClick={()=>setChapterId(null)}><ChevronLeft size={17}/> Tất cả chương</button>
          <div className="lesson-head"><div><span className="eyebrow">CHƯƠNG {String(chapter.id).padStart(2,"0")}</span><h1>{chapter.title}</h1><p>{chapter.subtitle}</p></div><div className="lesson-count"><b>{chapter.vocabulary.length + chapter.sentences.length}</b><small>thẻ học</small></div></div>
          <div className="goal"><b>Mục tiêu chương</b><p>{chapter.goal}</p>{chapter.status==="partial"&&<small></small>}</div>
          <div className="tabs"><button className={tab==="tu-vung"?"selected":""} onClick={()=>setTab("tu-vung")}><Layers size={17}/> Từ vựng</button><button className={tab==="mau-cau"?"selected":""} onClick={()=>setTab("mau-cau")}><BookOpen size={17}/> Mẫu câu</button><button className={tab==="bai-tap"?"selected":""} onClick={()=>setTab("bai-tap")}><ClipboardList size={17}/> Bài tập cuối chương</button></div>
          {tab!=="bai-tap" ? <div className="study-area">
            <div className="study-meta"><span>{tab==="tu-vung"?"HỌC TỪ VỰNG":"LUYỆN MẪU CÂU"}</span><span>{activeCards.length?cardIndex+1:0} / {activeCards.length}</span></div>
            {activeCards.length ? <div className="flashcard-wrap">
              <button className={`flashcard ${flipped?"flipped":""}`} onClick={()=>setFlipped(!flipped)}>
                <span className="card-instruction">{flipped?"NGHĨA TIẾNG VIỆT":"TIẾNG ANH · CHẠM ĐỂ XEM NGHĨA"}</span>
                <strong>{flipped?activeCurrent.vi:activeCurrent.en}</strong>
                {flipped&&activeCurrent.pronunciation&&<small>Gợi ý đọc: {activeCurrent.pronunciation}</small>}
                {flipped&&activeCurrent.note&&<p>{activeCurrent.note}</p>}
                {!flipped&&<span className="tap-hint">Chạm vào thẻ để xem nghĩa</span>}
              </button>
              <div className="flash-actions"><button className="sound" onClick={()=>speak(activeCurrent.en)}><Volume2 size={18}/> Nghe giọng nữ</button><button className="flip" onClick={()=>setFlipped(!flipped)}>Lật thẻ</button></div>
              <div className="memory-actions"><button className="not-known" onClick={()=>markRemembered(false)}><RotateCcw size={17}/> Chưa nhớ · học lại</button><button className="known" onClick={()=>markRemembered(true)}><CheckCircle2 size={17}/> Đã nhớ · thẻ tiếp</button></div>
              <div className="card-navigation"><button onClick={prevCard} disabled={cardIndex===0}><ChevronLeft/> Trước</button><button onClick={nextCard} disabled={cardIndex===activeCards.length-1}>Tiếp <ChevronRight/></button></div>
            </div> : <div className="empty">Chương này chưa có mục nội dung ở phần đang chọn.</div>}
            <div className="tip"><b>Cách học hiệu quả</b><p>Nhìn tiếng Anh và tự nhớ nghĩa trước khi lật thẻ. Nghe phát âm, đọc to 2–3 lần. Chưa nhớ thì chọn “Chưa nhớ” để ôn lại sau.</p><small>Giọng đọc ưu tiên giọng nữ tiếng Anh có sẵn trên thiết bị/trình duyệt. Nếu thiết bị không có giọng nữ tiếng Anh, trình duyệt sẽ dùng giọng tiếng Anh mặc định.</small></div>
            <div className="summary-tables">
              <div className="summary-head"><div><span className="eyebrow">ÔN TẬP SAU FLASHCARD</span><h2>Bảng tổng hợp nội dung chương {String(chapter.id).padStart(2,"0")}</h2></div><span>{vocabulary.length} từ · {sentences.length} câu</span></div>
              <div className="summary-block"><h3>Từ vựng Anh – Việt</h3><div className="summary-scroll"><table><thead><tr><th>English</th><th>Nghĩa tiếng Việt</th><th>Ghi chú</th></tr></thead><tbody>{vocabulary.map((item,i)=><tr key={`v-${i}`}><td>{item.en}</td><td>{item.vi}</td><td>{item.note||"—"}</td></tr>)}</tbody></table></div></div>
              <div className="summary-block"><h3>Mẫu câu giao tiếp Anh – Việt</h3><div className="summary-scroll"><table><thead><tr><th>English</th><th>Nghĩa tiếng Việt</th></tr></thead><tbody>{sentences.map((item,i)=><tr key={`s-${i}`}><td>{item.en}</td><td>{item.vi}</td></tr>)}</tbody></table></div></div>
              <p className="source-note">Nguồn nội dung: {chapter.sourceNote}. Các câu thực hành được biên soạn bám theo tình huống và thuật ngữ trong tài liệu nội bộ.</p>
            </div>
          </div> : <div className="exercises">
            <div className="exercise-intro"><h2>Kiểm tra cuối chương</h2><p>Mỗi chương có 20 câu nối từ với nghĩa và 20 câu chọn phản hồi tiếng Anh theo tình huống thực tế tại spa.</p></div>
            <div className="exercise-block"><div className="exercise-title"><span className="exercise-icon"><Link2/></span><div><b>Bài 1 · Nối từ với nghĩa</b><small>20 câu · Ghép từ/cụm từ tiếng Anh với nghĩa tiếng Việt tương ứng.</small></div></div>
              {chapter.matching.map((pair,i)=>{const key=`m-${chapter.id}-${i}`;return <div className="match-row" key={key}><b>{pair.en}</b><select value={matching[key]||""} onChange={e=>{setMatching(old=>({...old,[key]:e.target.value}));setChecked(old=>({...old,[key]:false}))}}><option value="">Chọn nghĩa tiếng Việt</option>{[...chapter.matching].sort((a,b)=>a.vi.localeCompare(b.vi,"vi")).map((p,j)=><option key={j} value={p.vi}>{p.vi}</option>)}</select><button className="check-one" onClick={()=>setChecked(old=>({...old,[key]:true}))}>Kiểm tra</button>{checked[key]&&<span className={matching[key]===pair.vi?"right":"wrong"}>{matching[key]===pair.vi?"Đúng":"Chưa đúng"}</span>}</div>})}
            </div>
            <div className="exercise-block"><div className="exercise-title"><span className="exercise-icon"><ClipboardList/></span><div><b>Bài 2 · Chọn câu trả lời phù hợp</b><small>20 câu · Đọc tình huống hoặc ý khách, chọn câu tiếng Anh phù hợp để phản hồi.</small></div></div>
              {chapter.scenarios.map((q,i)=>{const key=`q-${chapter.id}-${i}`;const selected=answers[key];return <div className="question" key={key}><b className="question-number">Tình huống {i+1}</b><p>{q.q}</p><div className="options">{q.options.map((o,j)=><button key={j} className={`option ${selected===j?"chosen":""} ${checked[key]&&j===q.a?"correct":""} ${checked[key]&&selected===j&&selected!==q.a?"incorrect":""}`} onClick={()=>{setAnswers(old=>({...old,[key]:j}));setChecked(old=>({...old,[key]:false}))}}><span>{String.fromCharCode(65+j)}</span>{o}</button>)}</div><div className="answer-row"><button className="check-answer" disabled={selected===undefined} onClick={()=>setChecked(old=>({...old,[key]:true}))}>Kiểm tra đáp án</button>{checked[key]&&<span className={selected===q.a?"right":"wrong"}>{selected===q.a?"Chính xác!":"Chưa chính xác."} {q.why}</span>}</div></div>})}
            </div>
            <div className="exercise-footer"><button onClick={()=>{setAnswers({});setMatching({});setChecked({})}}><RotateCcw size={16}/> Làm lại bài tập</button></div>
          </div>}
        </section>}
      </main>
    </div>
  </div>;
}
