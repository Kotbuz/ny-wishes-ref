import React, { useEffect, useState, useRef, type MouseEventHandler } from "react";
import type { WishItem } from "./types/wishes";

const GARLAND_COLORS = ['#e11d48', '#ba1de1', '#1de137', '#e1de1d'];

export function App() {
  const [wishes, setWishes] = useState<WishItem[]>([
    { id: 1, text: 'Поспать', tag: 'Путешествия' }
  ]);
  const [draftText, setDraftText] = useState<string>('');
  const [tag, setTag] = useState<WishItem['tag']>('Учеба');


  //РЕФЫ ДЛЯ ДОСТУПА 
  const wishInput = useRef<HTMLInputElement | null>(null);
  const listEndRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  const timerRef = useRef<number | null>(null);
  const [colorIndex, setColorIndex] = useState<number>(0);
  const [intervalMs, setInterval] = useState<number | null>(800);

  const modeSwitchRef = useRef<number>(0)




  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Escape') {
      setDraftText('');
      wishInput.current?.focus();
    }
  };



  const handleFocusInput = (): void => {
    wishInput.current?.focus();

  }
  const changeInterval = (ms: number | null): void => {
    setInterval(ms)
    modeSwitchRef.current++;
    console.log(modeSwitchRef.current)

  }

  const goUp = (): void => {
    headerRef.current?.scrollIntoView({ behavior: 'smooth' })
  }
  const handleAddWish = (e: React.SubmitEvent<HTMLFormElement>):
    void => {
    e.preventDefault();
    const trimmed = draftText.trim();
    if (!trimmed) {
      wishInput.current?.focus();
      return;
    }
    const newWish: WishItem = {
      id: Date.now(),
      text: trimmed,
      tag
    };
    setWishes((prev) => [...prev, newWish]);
    setDraftText('');
    listEndRef.current?.scrollIntoView({ behavior: 'smooth' })

  };

  useEffect(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null
    }
    if (intervalMs === null) {
      return;
    }
    timerRef.current = window.setInterval(() => {
      setColorIndex((prev) => (prev + 1) % GARLAND_COLORS.length);
    }, intervalMs);

    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null
      }
    }
  }, [intervalMs])
  const activeColor = GARLAND_COLORS[colorIndex]
  return (
    <main style={{
      maxWidth: '640px', margin: '40px auto', padding: '0 16px'
    }}>
      <header ref={headerRef} style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <h1>Новогодний список желаний</h1>
        <span style={{
          width: 24, height: 24, borderRadius: '50%', backgroundColor: activeColor, display: "inline-block", transition: '200ms ease'
        }} />



      </header>

      <section style={{ marginTop: 20 }}>
        <button onClick={handleFocusInput}>Написать желание</button>
        <button onClick={() => changeInterval(800)}>
          Гирлянда: нормально
        </button>
        <button onClick={() => changeInterval(250)}>
          Гирлянда: быстро
        </button>
        <button onClick={() => changeInterval(null)}>
          Гирлянда: выключить
        </button>
      </section>
      <form onSubmit={handleAddWish} style={{
        display: 'flex', gap: 10, marginTop: 20
      }}>
        <input ref={wishInput} type='text' value={draftText} onChange={(e) => setDraftText(e.target.value)} onKeyDown={handleKeyDown} />
        <select value={tag} onChange={(e) => setTag(e.target.value as WishItem['tag'])}>
          <option value='Учеба'>Учеба</option>
          <option value='Путешествия'>Путешествия</option>
          <option value='Семья'>Семья</option>
        </select>
        <button type='submit'>Добавить</button>
      </form>
      <ul style={{ marginTop: 24, paddingLeft: 10 }}>
        {wishes.map((item) => (
          <li key={item.id} style={{
            marginBottom: 10
          }}>
            <strong>[{item.tag}]</strong>{item.text}
          </li>
        ))}
      </ul>
      <div ref={listEndRef}></div>
      <button onClick={goUp}>К гирлянде</button>

    </main>
  )
}

export default App