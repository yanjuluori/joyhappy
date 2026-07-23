import { useState } from 'react';

/**
 * 手机外壳 —— 状态栏采用 iOS 风格:
 *   1) 如果 public/images/status-bar.png 存在 → 用真图
 *   2) 否则 → 用内嵌 SVG 拼出 9:41 + 信号 + WiFi + 电池
 */
export default function PhoneFrame({ children }) {
  const [barFailed, setBarFailed] = useState(false);

  return (
    <div className="phone-frame">
      <div className="phone-screen">
        <div className="status-bar">
          {barFailed ? (
            <StatusBarFallback />
          ) : (
            <img
              src={import.meta.env.BASE_URL + 'images/status-bar.png'}
              alt=""
              className="status-bar-img"
              onError={() => setBarFailed(true)}
              draggable={false}
            />
          )}
        </div>
        {children}
      </div>
    </div>
  );
}

function StatusBarFallback() {
  return (
    <div className="sb-fallback">
      <span className="sb-time">9:41</span>
      <span className="sb-icons">
        <SignalIcon />
        <WifiIcon />
        <BatteryIcon />
      </span>
    </div>
  );
}

// ============ 3 个 iOS 风格 SVG 图标 ============

function SignalIcon() {
  // 4 根圆角柱 —— 稍窄些减少视觉重量
  return (
    <svg width="16" height="10" viewBox="0 0 16 10" fill="currentColor" className="sb-svg">
      <rect x="0"    y="6.5" width="2.5" height="3.5" rx="0.6" />
      <rect x="4"    y="4.5" width="2.5" height="5.5" rx="0.6" />
      <rect x="8"    y="2.5" width="2.5" height="7.5" rx="0.6" />
      <rect x="12"   y="0"   width="2.5" height="10"  rx="0.6" />
    </svg>
  );
}

function WifiIcon() {
  // 描边式两道弧 + 底部小实心点(不再是三团堆一起的实心色块)
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" className="sb-svg">
      <path d="M0.7 3.2 A 7 7 0 0 1 13.3 3.2" />
      <path d="M3.3 5.6 A 4 4 0 0 1 10.7 5.6" />
      <circle cx="7" cy="8.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function BatteryIcon() {
  // 外框淡描边 + 内填收窄到约 75%(留出白边)+ 右侧小凸头
  return (
    <svg width="24" height="11" viewBox="0 0 24 11" fill="none" className="sb-svg">
      <rect x="0.5" y="0.5" width="20" height="10" rx="2.5" stroke="currentColor" strokeOpacity="0.35" />
      <rect x="2"   y="2"   width="15" height="7"  rx="1"   fill="currentColor" />
      <rect x="21.5" y="4" width="1.5" height="3" rx="0.5" fill="currentColor" fillOpacity="0.35" />
    </svg>
  );
}
