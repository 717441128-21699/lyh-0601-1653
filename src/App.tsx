import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import BottomNav from '@/components/BottomNav';
import Checklist from '@/pages/Checklist';
import Profile from '@/pages/Profile';
import Contract from '@/pages/Contract';
import Progress from '@/pages/Progress';
import Messages from '@/pages/Messages';

export default function App() {
  return (
    <Router>
      <div className="max-w-md mx-auto min-h-screen bg-slate-50 relative">
        <Routes>
          <Route path="/" element={<Checklist />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/contract" element={<Contract />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/messages" element={<Messages />} />
        </Routes>
        <BottomNav />
      </div>
    </Router>
  );
}
