import { useNavigate } from 'react-router-dom';
import SmartImg from '../components/SmartImg.jsx';
import { MASCOT } from '../mock/data.js';

export default function Welcome() {
  const nav = useNavigate();
  return (
    <section className="page page-welcome active">
      <div className="welcome-inner">
        <div className="mascot">
          <SmartImg src={MASCOT.img} fallback={MASCOT.emoji} className="mascot-img" />
        </div>
        <div className="w-title">Welcome to</div>
        <div className="w-brand">Joyhappy</div>
        <div className="w-slogan">
          心芽帮你慢慢长出力量<br />找回内心的平静与希望
        </div>
        <button className="cta" onClick={() => nav('/chat')}>
          来和心芽聊聊天吧~
        </button>
      </div>
    </section>
  );
}
