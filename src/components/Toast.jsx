import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

// 简易 Toast:全局单例,函数式调用 showToast('文案')
const ToastContext = createContext({ showToast: () => {} });

export function ToastProvider({ children }) {
  const [msg, setMsg] = useState('');
  const [visible, setVisible] = useState(false);
  const timerRef = useRef(null);

  const showToast = useCallback((text) => {
    setMsg(text);
    setVisible(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setVisible(false), 1600);
  }, []);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return (
    <ToastContext.Provider value={{ showToast, msg, visible }}>
      {children}
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext).showToast;
}

// 渲染层:读 Context 拿到当前 msg + visible
export default function Toast() {
  const { msg, visible } = useContext(ToastContext);
  return (
    <div className={'toast' + (visible ? ' show' : '')}>{msg}</div>
  );
}
