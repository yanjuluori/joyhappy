import { MESSAGE_CATEGORIES, MESSAGES, UI_ICONS } from '../mock/data.js';
import { useToast } from '../components/Toast.jsx';
import SmartImg from '../components/SmartImg.jsx';

export default function Messages() {
  const toast = useToast();

  return (
    <section className="page page-messages active">
      <header className="msg-header">
        <div className="msg-title">消息</div>
        <div className="msg-search">
          <SmartImg src={UI_ICONS.search.img} fallback={UI_ICONS.search.fallback} className="ico-img" />
        </div>
      </header>

      <div className="msg-cats">
        {MESSAGE_CATEGORIES.map(c => (
          <div key={c.key} className="msg-cat" onClick={() => toast(c.label + ' · 详情待接入')}>
            <div className="msg-cat-icon" style={{ background: c.color }}>
              <SmartImg src={c.img} fallback={c.fallback} className="msg-cat-icon-img" />
              {c.unread && <span className="msg-cat-dot" />}
            </div>
            <div className="msg-cat-label">{c.label}</div>
          </div>
        ))}
      </div>

      <div className="scroll msg-list">
        {MESSAGES.map(m => (
          <div key={m.id} className="msg-row" onClick={() => toast('会话页待接入')}>
            <div className="msg-avatar" style={{ background: m.avatarBg }}>
              <SmartImg src={m.img} fallback={m.fallback} className="msg-avatar-img" />
            </div>
            <div className="msg-body">
              <div className="msg-line-1">
                <span className="msg-name">{m.author}</span>
                <span className="msg-time">{m.time}</span>
              </div>
              <div className="msg-preview">{m.content}</div>
            </div>
            {m.unread && <span className="msg-unread" />}
          </div>
        ))}
      </div>
    </section>
  );
}
