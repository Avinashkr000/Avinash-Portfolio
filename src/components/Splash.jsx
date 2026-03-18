import { useState, useEffect } from 'react';

const WORDS = [
  'Welcome','Namaste','नमस्ते','Bonjour','Hola','Hallo','Ciao','Olá',
  'Привет','مرحبا','שלום','ਸਤ ਸ੍ਰੀ ਅਕਾਲ','வணக்கம்','こんにちは','안녕하세요','你好',
  'Merhaba','Hej','Aloha','Sawubona','Salam','Ahoj','Tere','Mabuhay'
];

export default function Splash({ onDone }) {
  const [idx, setIdx] = useState(0);
  const [out, setOut] = useState(false);

  useEffect(() => {
    const iv = setInterval(() => setIdx(i => (i + 1) % WORDS.length), 130);
    const t1 = setTimeout(() => { setOut(true); setTimeout(onDone, 700); }, 3400);
    return () => { clearInterval(iv); clearTimeout(t1); };
  }, [onDone]);

  return (
    <div className={`splash${out ? ' out' : ''}`}>
      <div className="splash-word" key={idx}>{WORDS[idx]}</div>
      <div className="splash-sub">Avinash Kumar · Backend & DevOps Engineer</div>
      <div className="splash-track"><div className="splash-fill" /></div>
    </div>
  );
}
