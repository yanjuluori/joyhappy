import { PROFILE_MENU, ME, UI_ICONS } from '../mock/data.js';
import { useToast } from '../components/Toast.jsx';
import SmartImg from '../components/SmartImg.jsx';

export default function Profile() {
  const toast = useToast();
  return (
    <section className="page page-me active">
      <div className="scroll">
        <div className="me-head">
          <div className="me-avatar">
            <SmartImg src={ME.img} fallback={ME.emoji} className="me-avatar-img" />
          </div>
          <div className="me-name">{ME.name}</div>
        </div>
        <div className="me-menu">
          {PROFILE_MENU.map(m => (
            <div key={m.text} className="me-item" onClick={() => toast(m.text + ' · 待接入')}>
              <span className="icon">
                <SmartImg src={m.icon} fallback={m.fallback} className="ico-img" />
              </span>
              <span className="text">{m.text}</span>
              <span className="arrow">
                <SmartImg src={UI_ICONS.arrow.img} fallback={UI_ICONS.arrow.fallback} className="ico-inline" />
              </span>
            </div>
          ))}
        </div>
        <div className="me-logout" onClick={() => toast('已退出登录(mock)')}>退出登录</div>
      </div>
    </section>
  );
}
