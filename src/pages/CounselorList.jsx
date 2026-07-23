import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { COUNSELOR_TABS, COUNSELORS, UI_ICONS } from '../mock/data.js';
import { useToast } from '../components/Toast.jsx';
import SmartImg from '../components/SmartImg.jsx';

export default function CounselorList() {
  const nav = useNavigate();
  const toast = useToast();
  const [tab, setTab] = useState(0);

  return (
    <section className="page page-counselor active">
      <header className="app-header sub">
        <div className="back" onClick={() => nav(-1)}>
          <SmartImg src={UI_ICONS.back.img} fallback={UI_ICONS.back.fallback} className="ico-inline" />
        </div>
        <div className="hd-name">选择咨询师</div>
        <div className="hd-actions">
          <div className="ico-btn"><SmartImg src={UI_ICONS.search.img} fallback={UI_ICONS.search.fallback} className="ico-img" /></div>
        </div>
      </header>

      <div className="filter-bar">
        {COUNSELOR_TABS.map((t, i) => (
          <div
            key={t}
            className={'filter-item' + (i === tab ? ' active' : '')}
            onClick={() => setTab(i)}
          >{t}</div>
        ))}
      </div>

      <div className="scroll">
        {COUNSELORS.map(c => (
          <div key={c.id} className="c-item" onClick={() => toast('沟通页面待接入')}>
            <div className="c-avatar">
              <SmartImg src={c.img} fallback={c.imgEmoji} className="c-avatar-img" />
            </div>
            <div className="c-body">
              <div className="c-head">
                <div className="c-name">{c.name}</div>
                <div className="c-price">¥{c.price}/次</div>
              </div>
              <div className="c-intro">{c.intro}</div>
              <div className="c-tags">
                {c.tags.map(t => <span key={t} className="c-tag">{t}</span>)}
              </div>
            </div>
            <div className="c-chat">
              <SmartImg src={UI_ICONS.comment.img} fallback={UI_ICONS.comment.fallback} className="ico-img" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
