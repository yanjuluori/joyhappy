import { useState } from 'react';

/**
 * 通用图片 + Fallback 组件
 *
 * <SmartImg src="/images/avatars/xinya.png" fallback="🐰" />
 *
 * 逻辑:
 *   PNG 加载成功 → 显示 PNG
 *   PNG 缺失/加载失败 → 显示 fallback(emoji/字符)
 *
 * 用途:让代码提前引用「设计师还没导出」的资源路径,不阻塞开发。
 */
export default function SmartImg({ src, fallback, alt = '', className = '', style }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <span className={className} style={style}>{fallback}</span>;
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      onError={() => setFailed(true)}
      draggable={false}
    />
  );
}
