import { NavLink } from 'react-router-dom';
import { TABBAR_ITEMS } from '../mock/data.js';
import SmartImg from './SmartImg.jsx';

export default function TabBar() {
  return (
    <nav className="tabbar">
      {TABBAR_ITEMS.map(t => (
        <NavLink
          key={t.to}
          to={t.to}
          className={({ isActive }) => 'tab' + (isActive ? ' active' : '')}
        >
          {({ isActive }) => (
            <>
              <span className="ti">
                <SmartImg
                  src={isActive ? t.imgActive : t.img}
                  fallback={t.fallback}
                  className="tab-icon-img"
                />
              </span>
              <span>{t.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
