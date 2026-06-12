import { useLocation, useNavigate } from 'react-router-dom';
import { ClipboardList, FileText, FileCheck, BarChart3, MessageCircle } from 'lucide-react';

const tabs = [
  { path: '/', label: '清单', icon: ClipboardList },
  { path: '/profile', label: '资料', icon: FileText },
  { path: '/contract', label: '合同', icon: FileCheck },
  { path: '/progress', label: '进度', icon: BarChart3 },
  { path: '/messages', label: '消息', icon: MessageCircle },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-50 safe-area-bottom">
      <div className="max-w-md mx-auto flex items-center justify-around h-14">
        {tabs.map((tab) => {
          const isActive = location.pathname === tab.path;
          const Icon = tab.icon;
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className={`flex flex-col items-center justify-center gap-0.5 w-16 h-full transition-colors ${
                isActive ? 'text-[#1E3A5F]' : 'text-slate-400'
              }`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 1.8} />
              <span className={`text-[10px] ${isActive ? 'font-semibold' : 'font-normal'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
