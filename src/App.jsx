import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import PhoneFrame from './components/PhoneFrame.jsx';
import TabBar from './components/TabBar.jsx';
import Toast, { ToastProvider } from './components/Toast.jsx';

import Welcome from './pages/Welcome.jsx';
import Chat from './pages/Chat.jsx';
import DrugDetail from './pages/DrugDetail.jsx';
import CounselorList from './pages/CounselorList.jsx';
import Appointment from './pages/Appointment.jsx';
import Community from './pages/Community.jsx';
import Messages from './pages/Messages.jsx';
import Profile from './pages/Profile.jsx';

const TAB_ROUTES = ['/chat', '/community', '/messages', '/me'];

export default function App() {
  const location = useLocation();
  const showTabBar = TAB_ROUTES.includes(location.pathname);

  return (
    <ToastProvider>
      <PhoneFrame>
        <div className="stage">
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/community" element={<Community />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/me" element={<Profile />} />
            <Route path="/drug" element={<DrugDetail />} />
            <Route path="/counselor" element={<CounselorList />} />
            <Route path="/appt" element={<Appointment />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        {showTabBar && <TabBar current={location.pathname} />}
        <Toast />
      </PhoneFrame>
    </ToastProvider>
  );
}
