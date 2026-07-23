import { useEffect, useRef, useState } from 'react';
import { route } from '../mock/ai.js';
import { MASCOT, UI_ICONS } from '../mock/data.js';
import SmartImg from '../components/SmartImg.jsx';
import SuggestCard from '../components/SuggestCard.jsx';

// 会话状态提到模块级 —— 页面切走再回来也不重置
const session = { turn: 0, lastTriage: null, softHits: {} };

const OPENING = {
  id: 'ai-open',
  role: 'ai',
  text: '你好呀,我是心芽~今天怎么样,愿意跟我聊聊最近的心情吗?',
  card: null
};

let msgCounter = 0;
const uid = (p) => `${p}-${++msgCounter}-${Date.now()}`;

export default function Chat() {
  const [messages, setMessages] = useState([OPENING]);
  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing]);

  const onSend = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages(prev => [...prev, { id: uid('u'), role: 'user', text }]);
    setDraft('');
    setTyping(true);
    setTimeout(() => {
      const reply = route(text, session);
      setTyping(false);
      setMessages(prev => [...prev, { id: uid('ai'), role: 'ai', text: reply.text, card: reply.card }]);
    }, 600);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter') { e.preventDefault(); onSend(); }
  };

  return (
    <section className="page page-chat active">
      <header className="app-header">
        <div className="hd-left">
          <div className="hd-avatar">
            <SmartImg src={MASCOT.img} fallback={MASCOT.emoji} className="hd-avatar-img" />
          </div>
          <div>
            <div className="hd-name">心芽</div>
            <div className="hd-status">在线...</div>
          </div>
        </div>
        <div className="hd-actions">
          <div className="ico-btn"><SmartImg src={UI_ICONS.phone.img} fallback={UI_ICONS.phone.fallback} className="ico-img" /></div>
          <div className="ico-btn"><SmartImg src={UI_ICONS.video.img} fallback={UI_ICONS.video.fallback} className="ico-img" /></div>
        </div>
      </header>

      <div className="chat-list" ref={listRef}>
        {messages.map(m => (
          <div key={m.id} className={'msg-row ' + m.role}>
            <div className={'bubble ' + m.role + '-bubble'}>{m.text}</div>
            {m.card && <SuggestCard card={m.card} />}
          </div>
        ))}
        {typing && (
          <div className="msg-row ai">
            <div className="bubble ai-bubble typing">
              <span className="dot" /><span className="dot" /><span className="dot" />
            </div>
          </div>
        )}
      </div>

      <div className="input-bar">
        <input
          className="input-field"
          placeholder="请输入..."
          value={draft}
          onChange={e => setDraft(e.target.value)}
          onKeyDown={onKeyDown}
        />
        <div className="input-icon"><SmartImg src={UI_ICONS.mic.img} fallback={UI_ICONS.mic.fallback} className="ico-img" /></div>
        <button
          className={'send-btn' + (draft.trim() ? ' active' : '')}
          onClick={onSend}
        >
          <SmartImg src={UI_ICONS.send.img} fallback={UI_ICONS.send.fallback} className="ico-img" />
        </button>
      </div>
    </section>
  );
}
