import { useNavigate } from 'react-router-dom';

// AI 分诊卡片 —— 按 card.type 跳对应落地页
// drug 类附带 drugId,详情页据此加载对应药品
export default function SuggestCard({ card }) {
  const nav = useNavigate();

  const target = (() => {
    switch (card.type) {
      case 'drug':        return `/drug?id=${card.drugId || 'fluoxetine'}`;
      case 'counselor':   return '/counselor';
      case 'appointment': return '/appt';
      default:            return '/chat';
    }
  })();

  return (
    <div className="suggest-card" onClick={() => nav(target)}>
      <div className="sg-title">{card.title}</div>
      <div className="sg-sub">{card.subtitle}</div>
      <div className="sg-cta">{card.cta} ›</div>
    </div>
  );
}
