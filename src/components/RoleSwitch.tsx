import { useStore } from '@/store/useStore';
import { User, Briefcase } from 'lucide-react';
import type { UserRole } from '@/types';

export default function RoleSwitch() {
  const role = useStore((s) => s.role);
  const setRole = useStore((s) => s.setRole);

  return (
    <div className="flex items-center bg-slate-100 rounded-full p-0.5">
      {([
        { value: 'employee' as UserRole, label: '新员工', icon: User },
        { value: 'hr' as UserRole, label: 'HR', icon: Briefcase },
      ]).map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          onClick={() => setRole(value)}
          className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
            role === value
              ? 'bg-[#1E3A5F] text-white shadow-sm'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <Icon size={12} />
          {label}
        </button>
      ))}
    </div>
  );
}
