import { useStore } from '@/store/useStore';
import RoleSwitch from '@/components/RoleSwitch';
import ProgressRing from '@/components/ProgressRing';
import { mockCompanyGuides } from '@/data/mock';
import type { LucideIcon } from 'lucide-react';
import {
  CheckCircle2,
  Circle,
  ChevronRight,
  ClipboardList,
  BookOpen,
  MapPin,
  Gift,
  Monitor,
  Users,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  ClipboardList,
  BookOpen,
  MapPin,
  Gift,
  Monitor,
  Users,
};

const categoryColors: Record<string, string> = {
  '证件材料': 'bg-blue-500',
  '个人信息': 'bg-amber-500',
  '合同签署': 'bg-emerald-500',
};

export default function Checklist() {
  const { role, employee, checklistItems, toggleChecklistItem } = useStore();
  const completedCount = checklistItems.filter((i) => i.completed).length;
  const percentage = Math.round((completedCount / checklistItems.length) * 100);
  const grouped = checklistItems.reduce<Record<string, typeof checklistItems>>((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <header className="bg-[#1E3A5F] text-white px-5 pt-12 pb-8 rounded-b-3xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold">入职清单</h1>
            <p className="text-blue-200 text-xs mt-0.5">{employee.name} · {employee.position}</p>
          </div>
          <RoleSwitch />
        </div>
        <div className="flex items-center gap-6 mt-4">
          <ProgressRing percentage={percentage} size={90} strokeWidth={8} />
          <div className="flex-1 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-blue-200">完成进度</span>
              <span className="font-semibold">{completedCount}/{checklistItems.length}</span>
            </div>
            <div className="w-full bg-blue-900/40 rounded-full h-2">
              <div
                className="bg-[#10B981] h-2 rounded-full transition-all duration-500"
                style={{ width: `${percentage}%` }}
              />
            </div>
            <p className="text-blue-200 text-xs">
              预计到岗日期：{employee.onboardDate}
            </p>
          </div>
        </div>
      </header>

      <div className="px-4 -mt-4 space-y-4">
        {Object.entries(grouped).map(([category, items]) => (
          <div key={category} className="bg-white rounded-2xl overflow-hidden shadow-sm">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100">
              <div className={`w-1 h-4 rounded-full ${categoryColors[category] || 'bg-slate-400'}`} />
              <h2 className="text-sm font-semibold text-[#1E3A5F]">{category}</h2>
              <span className="ml-auto text-xs text-slate-400">
                {items.filter((i) => i.completed).length}/{items.length}
              </span>
            </div>
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 px-4 py-3 border-b border-slate-50 last:border-b-0 active:bg-slate-50 transition-colors"
              >
                <button
                  onClick={() => role === 'employee' && toggleChecklistItem(item.id)}
                  className="shrink-0"
                >
                  {item.completed ? (
                    <CheckCircle2 size={22} className="text-[#10B981]" />
                  ) : (
                    <Circle size={22} className="text-slate-300" />
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm ${item.completed ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                    {item.title}
                    {item.required && <span className="text-red-400 ml-0.5">*</span>}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5 truncate">{item.description}</p>
                </div>
                <ChevronRight size={16} className="text-slate-300 shrink-0" />
              </div>
            ))}
          </div>
        ))}

        <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100">
            <div className="w-1 h-4 rounded-full bg-purple-500" />
            <h2 className="text-sm font-semibold text-[#1E3A5F]">公司指引</h2>
          </div>
          <div className="grid grid-cols-3 gap-0">
            {mockCompanyGuides.map((guide) => {
              const Icon = iconMap[guide.icon] || ClipboardList;
              return (
                <button
                  key={guide.id}
                  className="flex flex-col items-center gap-1.5 py-4 px-2 hover:bg-slate-50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
                    <Icon size={18} className="text-[#1E3A5F]" />
                  </div>
                  <span className="text-xs text-slate-600 font-medium">{guide.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
