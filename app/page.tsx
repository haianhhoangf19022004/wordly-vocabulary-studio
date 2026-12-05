 "use client";
import { useEffect, useMemo, useState } from "react";
import { BookOpen, ChevronLeft, ChevronRight, CheckCircle2, Circle, Volume2, RotateCcw, Home, Layers, ClipboardList, Link2, Menu, X, Trophy, LockKeyhole } from "lucide-react";
import { chapters } from "../data/course";
import { services, buildServiceChapter } from "../data/services";

type Tab = "tu-vung" | "mau-cau" | "bai-tap";
const STORAGE = "sorella-spa-english-progress-v1";

export default function HomePage() {
  const [chapterId, setChapterId] = useState<number | null>(null);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("tu-vung");
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [remembered, setRemembered] = useState<Record<string, boolean>>({});
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [matching, setMatching] = useState<Record<string,string>>({});
  const [checked, setChecked] = useState<Record<string,boolean>>({});
  const [mobileMenu, setMobileMenu] = useState(false);
  const [ipaInfo, setIpaInfo] = useState<string>("");
  const [ipaLoading, setIpaLoading] = useState(false);
  const [ipaAudioUrl, setIpaAudioUrl] = useState<string>("");
  const [ipaForCurrent, setIpaForCurrent] = useState<string>("");
  const [pronunciationStatus, setPronunciationStatus] = useState<string>("");

  useEffect(() => {
    try { const saved = localStorage.getItem(STORAGE); if (saved) setRemembered(JSON.parse(saved)); } catch {}
  }, []);
  useEffect(() => { try { localStorage.setItem(STORAGE, JSON.stringify(remembered)); } catch {} }, [remembered]);

  const selectedService = services.find(s=>s.id===selectedServiceId) || null;
  const chapter = chapterId===9 && selectedService ? buildServiceChapter(selectedService) : chapters.find(c => c.id === chapterId) || null;
  const navChapters = [...chapters, {id:9,title:"Dịch vụ cốt lõi",subtitle:"Học từ vựng và tư vấn 6 dịch vụ phổ biến",status:"ready",goal:"Nắm vững tên dịch vụ, từ chuyên môn và cách giới thiệu dịch vụ cốt lõi của Sorella.",cards:[],scenarios:[],matching:[]}];
  const cards = chapter?.cards || [];
  const vocab = cards.filter(c => !c[0].includes(" ") || c[0].split(" ").length <= 5);
  const current = cards[cardIndex] || [];
  const learnedCount = chapter ? cards.filter((c,i)=>remembered[`${chapter.id}-${i}`]).length : 0;
  const totalLearned = chapters.reduce((sum,c)=>sum+c.cards.filter((_,i)=>remembered[`${c.id}-${i}`]).length,0) + services.reduce((sum,s,idx)=>sum+s.cards.filter((_,i)=>remembered[`${90+idx}-${i}`]).length,0);
  const totalCards = chapters.reduce((sum,c)=>sum+c.cards.length,0) + services.reduce((sum,s)=>sum+s.cards.length,0);
  const progress = totalCards ? Math.round(totalLearned/totalCards*100) : 0;

  function openChapter(id:number) { setChapterId(id); setSelectedServiceId(null); setTab("tu-vung"); setCardIndex(0); setFlipped(false); setAnswers({}); setMatching({}); setChecked({}); setMobileMenu(false); }
  function nextCard() { setCardIndex(i=>Math.min(i+1,cards.length-1)); setFlipped(false); }
  function prevCard() { setCardIndex(i=>Math.max(i-1,0)); setFlipped(false); }
  function markRemembered(value:boolean) {
    if (!chapter) return;
    setRemembered(old=>({...old,[`${chapter.id}-${cardIndex}`]:value}));
    if (cardIndex < cards.length-1) { setCardIndex(i=>i+1); setFlipped(false); }
  }
  async function speak(text:string) {
    if (typeof window === "undefined") return;
    setPronunciationStatus("Đang tìm audio từ điển…");
    // Ưu tiên audio từ điển miễn phí khi mục từ có bản ghi phát âm US.
    // Nếu không có audio phù hợp, chuyển sang giọng English (US) của trình duyệt.
    if (/^[A-Za-z][A-Za-z'-]*$/.test(text.trim()) && ipaAudioUrl) {
      const audio = new Audio(ipaAudioUrl);
      audio.onended = () => setPronunciationStatus("Đã phát audio từ điển (US).");
      audio.onerror = () => speakWithDeviceVoice(text);
      try {
        await audio.play();
        setPronunciationStatus("Đang phát audio từ điển (US)…");
      } catch {
        speakWithDeviceVoice(text);
      }
      return;
    }
    speakWithDeviceVoice(text);
  }
  function speakWithDeviceVoice(text:string) {
    if (!("speechSynthesis" in window)) {
      setPronunciationStatus("Thiết bị/trình duyệt này không hỗ trợ đọc văn bản.");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.88;
    utterance.pitch = 1;
    utterance.volume = 1;
    const chooseVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      const usVoices = voices.filter(v => /^en-US$/i.test(v.lang));
      const preferred = usVoices.find(v => /samantha|ava|aria|jenny|zira|susan/i.test(v.name)) || usVoices.find(v => /natural|neural|premium/i.test(v.name)) || usVoices[0];
      if (preferred) utterance.voice = preferred;
    };
    chooseVoice();
    utterance.onstart = () => setPronunciationStatus("Đang đọc bằng giọng English (US) trên thiết bị…");
    utterance.onend = () => setPronunciationStatus("Đã đọc xong.");
    utterance.onerror = () => setPronunciationStatus("Không phát được âm thanh. Hãy kiểm tra âm lượng và cài đặt giọng đọc English (US) trên thiết bị.");
    window.speechSynthesis.onvoiceschanged = chooseVoice;
    window.speechSynthesis.speak(utterance);
  }
  const isPhrase = (s:string) => s.trim().split(/\s+/).length > 5 || /[?.!]/.test(s);
  const vocabCards = chapter ? (selectedService ? chapter.cards.filter(c=>c[3]==="Từ vựng dịch vụ") : chapter.cards.filter(c=>!isPhrase(c[0]))) : [];
  const phraseCards = chapter ? (selectedService ? chapter.cards.filter(c=>c[3]==="Mẫu câu tư vấn") : chapter.cards.filter(c=>isPhrase(c[0]))) : [];
  const activeCards = tab === "mau-cau" ? phraseCards : vocabCards;
  const activeCurrent = activeCards[cardIndex] || [];
  const activeKey = chapter ? `${chapter.id}-${tab}-${cardIndex}` : "";

  useEffect(() => {
    let cancelled = false;
    async function loadIPA() {
      setIpaInfo("");
      setIpaAudioUrl("");
      setIpaForCurrent("");
      if (!activeCurrent[0] || tab !== "tu-vung") return;
      const tokens = activeCurrent[0].match(/[A-Za-z][A-Za-z'-]*/g) || [];
      const uniqueTokens = [...new Set(tokens)].slice(0, 4);
      if (!uniqueTokens.length) return;
      setIpaLoading(true);
      try {
        const results = await Promise.all(uniqueTokens.map(async token => {
          const cacheKey = `sorella-ipa-${token.toLowerCase()}`;
          try {
            const cached = sessionStorage.getItem(cacheKey);
            if (cached) return JSON.parse(cached);
          } catch {}
          const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(token.toLowerCase())}`);
          if (!response.ok) return {word:token, ipa:""};
          const entries = await response.json();
          const phonetics = entries.flatMap((entry:any) => entry.phonetics || []);
          const us = phonetics.find((item:any) => item.text && item.audio && /(?:-us|_us|en-us)/i.test(item.audio));
          const any = phonetics.find((item:any) => item.text);
          const result = {word:token, ipa:(us || any)?.text || "", audio:us?.audio || "", accent:us ? "US" : "dictionary"};
          try { sessionStorage.setItem(cacheKey, JSON.stringify(result)); } catch {}
          return result;
        }));
        if (!cancelled) {
          const found = results.filter((r:any) => r.ipa);
          setIpaInfo(found.map((r:any) => `${r.word}: ${r.ipa}${r.accent === "US" ? " (US)" : " (biến thể từ điển; chưa xác nhận US)"}`).join(" · ") || "Chưa tìm thấy phiên âm IPA đáng tin cậy cho mục này.");
          const exactSingleWord = /^[A-Za-z][A-Za-z'-]*$/.test(activeCurrent[0].trim());
          if (exactSingleWord) {
            const exact = results.find((r:any)=>r.word.toLowerCase()===activeCurrent[0].trim().toLowerCase());
            setIpaAudioUrl(exact?.audio || "");
            setIpaForCurrent(exact?.accent === "US" ? exact.ipa : "");
          }
        }
      } catch {
        if (!cancelled) setIpaInfo("Không kết nối được từ điển IPA. Bạn vẫn có thể nghe bằng giọng English (US) trên thiết bị.");
      } finally { if (!cancelled) setIpaLoading(false); }
    }
    loadIPA();
    return () => { cancelled = true; };
  }, [activeCurrent[0], tab]);

  useEffect(()=>{ setCardIndex(0); setFlipped(false); setIpaInfo(""); setIpaAudioUrl(""); setIpaForCurrent(""); setPronunciationStatus(""); },[tab,chapterId,selectedServiceId]);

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
        {navChapters.map(c=><button key={c.id} className={chapterId===c.id?"side-link active":"side-link"} onClick={()=>openChapter(c.id)}><span className="chapter-number">{String(c.id).padStart(2,"0")}</span><span>{c.title}</span>{c.status==="partial"&&<span className="tiny-dot"/>}</button>)}
        <div className="sidebar-note"><b>Mẹo học mỗi ngày</b><p>Học 10–15 từ, ôn lại và luyện nói thành câu. Học ít nhưng đều đặn sẽ dễ nhớ hơn.</p></div>
      </aside>
      <main className="main">
        {chapterId===9 && !selectedService ? <section className="lesson service-hub">
          <button className="back" onClick={()=>setChapterId(null)}><ChevronLeft size={17}/> Tổng quan</button>
          <div className="lesson-head"><div><span className="eyebrow">CHƯƠNG 09</span><h1>Dịch vụ cốt lõi</h1><p>Chọn một dịch vụ phổ biến để học từ vựng, mẫu câu tư vấn và luyện tập.</p></div><div className="lesson-count"><b>06</b><small>dịch vụ</small></div></div>
          <div className="goal"><b>Mục tiêu chương</b><p>Nắm được cách giới thiệu 6 dịch vụ cốt lõi, hiểu từ vựng chuyên môn và sử dụng câu tiếng Anh phù hợp khi tư vấn khách.</p></div>
          <div className="service-grid">{services.map((s,i)=><button className="service-card" key={s.id} onClick={()=>{setSelectedServiceId(s.id);setTab("tu-vung");setCardIndex(0);setFlipped(false);setAnswers({});setMatching({});setChecked({});}}><span className="service-index">DỊCH VỤ 0{i+1}</span><h3>{s.title}</h3><p>{s.subtitle}</p><span className="service-open">Bắt đầu học <ChevronRight size={16}/></span></button>)}</div>
        </section> : !chapter ? <section className="overview">
          <div className="welcome"><div><span className="eyebrow">SORELLA BEAUTY SPA · ĐÀO TẠO NỘI BỘ</span><h1>Tiếng Anh giao tiếp<br/><em>dành cho KTV Spa</em></h1><p>Học theo từng bước: nhớ từ tiếng Anh, hiểu nghĩa tiếng Việt, luyện câu và xử lý tình huống với khách nước ngoài.</p></div><div className="welcome-badge"><BookOpen size={32}/><b>9</b><small>CHƯƠNG HỌC</small></div></div>
          <div className="stats"><div className="stat"><span>TỪ & MẪU CÂU</span><b>{totalCards}</b><small>nội dung học</small></div><div className="stat"><span>ĐÃ GHI NHỚ</span><b>{totalLearned}</b><small>thẻ đã đánh dấu nhớ</small></div><div className="stat"><span>TIẾN ĐỘ</span><b>{progress}%</b><small>toàn bộ chương trình</small></div></div>
          <div className="section-head"><div><span className="eyebrow">LỘ TRÌNH ĐÀO TẠO</span><h2>Chọn chương để bắt đầu</h2></div><span className="muted">9 chương</span></div>
          <div className="chapter-grid">{navChapters.map(c=><button className="chapter-card" key={c.id} onClick={()=>openChapter(c.id)}><div className="card-top"><span className="chapter-pill">CHƯƠNG {String(c.id).padStart(2,"0")}</span>{c.status==="partial"?<span className="partial">Bản nội dung một phần</span>:<CheckCircle2 size={17}/>}</div><h3>{c.title}</h3><p>{c.subtitle}</p><div className="card-bottom"><span>{c.id===9?"6 dịch vụ":`${c.cards.length} thẻ học`}</span><span className="open-label">Vào học <ChevronRight size={16}/></span></div></button>)}</div>
          <div className="safety"><b>Lưu ý khi giao tiếp với khách</b><p>Chỉ giải thích trong phạm vi được đào tạo và theo nội dung Sorella đã phê duyệt. Không tự chẩn đoán, tự kết luận khách đủ điều kiện treatment hoặc cam kết kết quả. Câu hỏi chuyên môn, phản ứng bất thường hay vấn đề vượt thẩm quyền cần chuyển người phụ trách.</p></div>
        </section> : <section className="lesson">
          <button className="back" onClick={()=>selectedService?setSelectedServiceId(null):setChapterId(null)}><ChevronLeft size={17}/> {selectedService?"Danh sách dịch vụ":"Tất cả chương"}</button>
          <div className="lesson-head"><div><span className="eyebrow">CHƯƠNG {String(chapterId).padStart(2,"0")}</span><h1>{chapter.title}</h1><p>{chapter.subtitle}</p></div><div className="lesson-count"><b>{chapter.cards.length}</b><small>thẻ học</small></div></div>
          <div className="goal"><b>Mục tiêu chương</b><p>{chapter.goal}</p>{chapter.status==="partial"&&<small></small>}</div>
          <div className="tabs"><button className={tab==="tu-vung"?"selected":""} onClick={()=>setTab("tu-vung")}><Layers size={17}/> Từ vựng</button><button className={tab==="mau-cau"?"selected":""} onClick={()=>setTab("mau-cau")}><BookOpen size={17}/> Mẫu câu</button><button className={tab==="bai-tap"?"selected":""} onClick={()=>setTab("bai-tap")}><ClipboardList size={17}/> Bài tập cuối chương</button></div>
          {tab!=="bai-tap" ? <div className="study-area">
            <div className="study-meta"><span>{tab==="tu-vung"?"HỌC TỪ VỰNG":"LUYỆN MẪU CÂU"}</span><span>{activeCards.length?cardIndex+1:0} / {activeCards.length}</span></div>
            {activeCards.length ? <div className="flashcard-wrap">
              <button className={`flashcard ${flipped?"flipped":""}`} onClick={()=>setFlipped(!flipped)}>
                <span className="card-instruction">{flipped?"NGHĨA TIẾNG VIỆT":"TIẾNG ANH · CHẠM ĐỂ XEM NGHĨA"}</span>
                <strong>{flipped?activeCurrent[1]:activeCurrent[0]}</strong>
                {flipped&&activeCurrent[2]&&<small>Gợi ý đọc: {activeCurrent[2]}</small>}
                {flipped&&activeCurrent[3]&&<p>{activeCurrent[3]}</p>}
                {!flipped&&<span className="tap-hint">Chạm vào thẻ để xem nghĩa</span>}
              </button>
              <div className="flash-actions"><button className="sound" onClick={()=>speak(activeCurrent[0])}><Volume2 size={18}/> Nghe phát âm (US)</button><button className="flip" onClick={()=>setFlipped(!flipped)}>Lật thẻ</button></div>
              {tab === "tu-vung" && flipped && <div className="ipa-panel"><b>Phiên âm IPA</b><p>{ipaLoading ? "Đang tra từ điển…" : (ipaInfo || "Chưa có dữ liệu IPA cho mục này.")}</p><small>Nguồn IPA: Free Dictionary API (dữ liệu Wiktionary). Không tự suy đoán phiên âm. Audio từ điển chỉ dùng khi nguồn ghi rõ US; các trường hợp còn lại dùng giọng English (US) có sẵn trên thiết bị.</small></div>}
              {pronunciationStatus && <div className="pronunciation-status" aria-live="polite">{pronunciationStatus}</div>}
              <div className="memory-actions"><button className="not-known" onClick={()=>markRemembered(false)}><RotateCcw size={17}/> Chưa nhớ · học lại</button><button className="known" onClick={()=>markRemembered(true)}><CheckCircle2 size={17}/> Đã nhớ · thẻ tiếp</button></div>
              <div className="card-navigation"><button onClick={prevCard} disabled={cardIndex===0}><ChevronLeft/> Trước</button><button onClick={nextCard} disabled={cardIndex===activeCards.length-1}>Tiếp <ChevronRight/></button></div>
            </div> : <div className="empty">Chương này chưa có mục nội dung ở phần đang chọn.</div>}
            {activeCards.length>0 && <div className="summary-table-wrap"><div className="summary-heading"><b>{tab==="tu-vung"?"Bảng tổng hợp từ vựng":"Bảng tổng hợp mẫu câu"}</b><span>{activeCards.length} nội dung</span></div><div className="summary-scroll"><table className="summary-table"><thead><tr><th>Tiếng Anh</th><th>Tiếng Việt</th></tr></thead><tbody>{activeCards.map((item,i)=><tr key={`${chapter.id}-${tab}-summary-${i}`}><td><button className="table-speak" onClick={()=>speak(item[0])}>{item[0]} <Volume2 size={14}/></button></td><td>{item[1]}</td></tr>)}</tbody></table></div></div>}
            <div className="tip"><b>Cách học hiệu quả</b><p>Nhìn tiếng Anh và tự nhớ nghĩa trước khi lật thẻ. Nghe phát âm, đọc to 2–3 lần. Chưa nhớ thì chọn “Chưa nhớ” để ôn lại sau.</p></div>
          </div> : <div className="exercises">
            <div className="exercise-intro"><h2>Kiểm tra cuối chương</h2><p>{chapter.scenarios.length} câu hỏi tiếng Anh · Từ vựng và mẫu câu đều lấy từ nội dung dịch vụ này.</p></div>
            <div className="exercise-block"><div className="exercise-title"><span className="exercise-icon"><Link2/></span><div><b>Bài 1 · Nối từ với nghĩa</b><small>Chọn nghĩa tiếng Việt tương ứng với từng cụm tiếng Anh.</small></div></div>
              {chapter.matching.map((pair,i)=>{const key=`m-${chapter.id}-${i}`;return <div className="match-row" key={key}><b>{pair[0]}</b><select value={matching[key]||""} onChange={e=>{setMatching(old=>({...old,[key]:e.target.value}));setChecked(old=>({...old,[key]:false}))}}><option value="">Chọn nghĩa tiếng Việt</option>{[...chapter.matching].sort((a,b)=>a[1].localeCompare(b[1],"vi")).map((p,j)=><option key={j} value={p[1]}>{p[1]}</option>)}</select><button className="check-one" onClick={()=>setChecked(old=>({...old,[key]:true}))}>Kiểm tra</button>{checked[key]&&<span className={matching[key]===pair[1]?"right":"wrong"}>{matching[key]===pair[1]?"Đúng":"Chưa đúng"}</span>}</div>})}
            </div>
            <div className="exercise-block"><div className="exercise-title"><span className="exercise-icon"><ClipboardList/></span><div><b>Bài 2 · Chọn câu trả lời phù hợp</b><small>Đọc tình huống và chọn câu nhân viên nên nói.</small></div></div>
              {chapter.scenarios.map((q,i)=>{const key=`q-${chapter.id}-${i}`;const selected=answers[key];return <div className="question" key={key}><b className="question-number">Tình huống {i+1}</b><p>{q.q}</p><div className="options">{q.options.map((o,j)=><button key={j} className={`option ${selected===j?"chosen":""} ${checked[key]&&j===q.a?"correct":""} ${checked[key]&&selected===j&&selected!==q.a?"incorrect":""}`} onClick={()=>{setAnswers(old=>({...old,[key]:j}));setChecked(old=>({...old,[key]:false}))}}><span>{String.fromCharCode(65+j)}</span>{o}</button>)}</div><div className="answer-row"><button className="check-answer" disabled={selected===undefined} onClick={()=>setChecked(old=>({...old,[key]:true}))}>Kiểm tra đáp án</button>{checked[key]&&<span className={selected===q.a?"right":"wrong"}>{selected===q.a?"Chính xác!":"Chưa chính xác."} {q.why}</span>}</div></div>})}
            </div>
            <div className="exercise-footer"><button onClick={()=>{setAnswers({});setMatching({});setChecked({})}}><RotateCcw size={16}/> Làm lại bài tập</button></div>
          </div>}
        </section>}
      </main>
    </div>
  </div>;
}
