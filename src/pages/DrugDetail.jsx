import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { DRUGS, UI_ICONS } from '../mock/data.js';
import { useToast } from '../components/Toast.jsx';
import SmartImg from '../components/SmartImg.jsx';

export default function DrugDetail() {
  const nav = useNavigate();
  const toast = useToast();
  const [params] = useSearchParams();
  const drugId = params.get('id') || 'fluoxetine';
  const d = DRUGS[drugId] || DRUGS.fluoxetine;
  const r = d.reviews[0];
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="page page-drug active">
      <header className="app-header sub">
        <div className="back" onClick={() => nav(-1)}>
          <SmartImg src={UI_ICONS.back.img} fallback={UI_ICONS.back.fallback} className="ico-inline" />
        </div>
        <div className="hd-name">药品详情</div>
        <div className="hd-actions">
          <div className="ico-btn"><SmartImg src={UI_ICONS.more.img} fallback={UI_ICONS.more.fallback} className="ico-img" /></div>
        </div>
      </header>

      <div className="scroll">
        <div className="drug-banner">
          {!imgFailed && d.img ? (
            <img src={d.img} alt="" className="drug-img" onError={() => setImgFailed(true)} draggable={false} />
          ) : (
            <div className="drug-emoji">{d.imgEmoji}</div>
          )}
          <div className="drug-price-tag">¥{d.price}</div>
        </div>

        <div className="card-block">
          <div className="drug-name"><span className="tag-red">{d.tag}</span> {d.name}</div>
          <div className="drug-spec">规格:{d.spec} · 处方药</div>
          <div className="drug-row"><span className="rl">选择</span><span className="rv">已选:{d.tag} {d.name},1件 ›</span></div>
          <div className="drug-row"><span className="rl">物流</span><span className="rv"><span className="hi">现货</span> {d.shipping} ›</span></div>
          <div className="drug-row"><span className="rl">服务</span><span className="rv">{d.service}</span></div>
          <div className="drug-row"><span className="rl">保障</span><span className="rv">{d.refund}</span></div>
        </div>

        <div className="card-block">
          <div className="review-title">评价 ({d.reviewCount})</div>
          <div className="review-tags">
            {r.tags.map(t => <span key={t} className="review-tag">{t}</span>)}
          </div>
          <div className="review-user">{r.user}</div>
          <div className="review-content">{r.content}</div>
        </div>

        <div style={{ height: 120 }} />
      </div>

      <div className="buy-bar">
        <div className="buy-icon"><SmartImg src={UI_ICONS.cart.img} fallback={UI_ICONS.cart.fallback} className="ico-img" /></div>
        <div className="buy-icon"><SmartImg src={UI_ICONS.star.img} fallback={UI_ICONS.star.fallback} className="ico-img" /></div>
        <button className="btn-cart" onClick={() => toast('已加入购物车')}>加入购物车</button>
        <button className="btn-buy" onClick={() => toast('下单流程待接入')}>立即购买</button>
      </div>
    </section>
  );
}
