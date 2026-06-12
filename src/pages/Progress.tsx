import { useStore } from '@/store/useStore';
import RoleSwitch from '@/components/RoleSwitch';
import type { LucideIcon } from 'lucide-react';
import {
  Monitor,
  KeyRound,
  GraduationCap,
  Stethoscope,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Bell,
  ChevronRight,
  User,
} from 'lucide-react';
import type { TaskType, TaskStatus } from '@/types';

const taskIcons: Record<TaskType, LucideIcon> = {
  workspace: Monitor,
  account: KeyRound,
  training: GraduationCap,
  medical: Stethoscope,
};

const taskColors: Record<TaskType, { bg: string; border: string; icon: string }> = {
  workspace: { bg: 'bg-blue-50', border: 'border-blue-200', icon: 'text-blue-600' },
  account: { bg: 'bg-purple-50', border: 'border-purple-200', icon: 'text-purple-600' },
  training: { bg: 'bg-amber-50', border: 'border-amber-200', icon: 'text-amber-600' },
  medical: { bg: 'bg-rose-50', border: 'border-rose-200', icon: 'text-rose-600' },
};

const statusConfig: Record<TaskStatus, { label: string; color: string; icon: LucideIcon }> = {
  completed: { label: '已完成', color: 'text-emerald-600 bg-emerald-50', icon: CheckCircle2 },
  in_progress: { label: '进行中', color: 'text-blue-600 bg-blue-50', icon: Clock },
  pending: { label: '待处理', color: 'text-slate-500 bg-slate-100', icon: Clock },
  overdue: { label: '已超期', color: 'text-red-600 bg-red-50', icon: AlertTriangle },
};

const taskLabels: Record<TaskType, string> = {
  workspace: '工位安排',
  account: '账号开通',
  training: '入职培训',
  medical: '体检预约',
};

export default function Progress() {
  const { role, onboardingTasks, updateTask } = useStore();

  const completedCount = onboardingTasks.filter((t) => t.status === 'completed').length;
  const percentage = Math.round((completedCount / onboardingTasks.length) * 100);

  const handleMarkComplete = (taskId: string) => {
    updateTask(taskId, {
      status: 'completed',
      completedAt: new Date().toISOString().split('T')[0],
    });
  };

  const handleSendReminder = (taskId: string) => {
    const task = onboardingTasks.find((t) => t.id === taskId);
    if (task) {
      updateTask(taskId, { status: 'in_progress' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <header className="bg-[#1E3A5F] text-white px-5 pt-12 pb-6 rounded-b-3xl">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-xl font-bold">办理进度</h1>
          <RoleSwitch />
        </div>
        <div className="flex items-center gap-4 mt-3">
          <div className="flex-1">
            <div className="flex justify-between text-sm mb-1.5">
              <span className="text-blue-200">总体进度</span>
              <span className="font-semibold">{percentage}%</span>
            </div>
            <div className="w-full bg-blue-900/40 rounded-full h-2.5">
              <div
                className="bg-[#10B981] h-2.5 rounded-full transition-all duration-500"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
          <div className="text-center">
            <span className="text-2xl font-bold">{completedCount}</span>
            <span className="text-blue-200 text-xs">/{onboardingTasks.length}</span>
          </div>
        </div>
      </header>

      <div className="px-4 -mt-4 space-y-4">
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm p-4">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-4 rounded-full bg-[#1E3A5F]" />
            <h2 className="text-sm font-semibold text-[#1E3A5F]">任务看板</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {onboardingTasks.map((task) => {
              const colors = taskColors[task.type];
              const config = statusConfig[task.status];
              const Icon = taskIcons[task.type];
              const StatusIcon = config.icon;
              const isOverdue = task.status === 'overdue';

              return (
                <div
                  key={task.id}
                  className={`relative rounded-xl border p-3 transition-all ${
                    colors.bg
                  } ${colors.border} ${
                    isOverdue ? 'animate-pulse border-red-300' : ''
                  }`}
                >
                  {isOverdue && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-[8px] font-bold">!</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center bg-white/60`}>
                      <Icon size={16} className={colors.icon} />
                    </div>
                    <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-medium ${config.color}`}>
                      <StatusIcon size={9} />
                      {config.label}
                    </span>
                  </div>
                  <h3 className="text-xs font-semibold text-slate-700 mb-0.5">{task.title}</h3>
                  <p className="text-[10px] text-slate-500 line-clamp-2">{task.description}</p>
                  <div className="flex items-center gap-1 mt-2 text-[10px] text-slate-400">
                    <User size={10} />
                    {task.assignee}
                  </div>
                  <div className="flex items-center gap-1 mt-1 text-[10px] text-slate-400">
                    <Clock size={10} />
                    截止：{task.dueDate}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl overflow-hidden shadow-sm p-4">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-4 rounded-full bg-amber-500" />
            <h2 className="text-sm font-semibold text-[#1E3A5F]">进度时间线</h2>
          </div>
          <div className="space-y-0">
            {onboardingTasks.map((task, index) => {
              const config = statusConfig[task.status];
              const Icon = taskIcons[task.type];
              const isLast = index === onboardingTasks.length - 1;

              return (
                <div key={task.id} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                        task.status === 'completed'
                          ? 'bg-emerald-100'
                          : task.status === 'overdue'
                          ? 'bg-red-100'
                          : 'bg-slate-100'
                      }`}
                    >
                      <Icon
                        size={14}
                        className={
                          task.status === 'completed'
                            ? 'text-emerald-600'
                            : task.status === 'overdue'
                            ? 'text-red-500'
                            : 'text-slate-400'
                        }
                      />
                    </div>
                    {!isLast && (
                      <div
                        className={`w-0.5 h-10 ${
                          task.status === 'completed' ? 'bg-emerald-200' : 'bg-slate-200'
                        }`}
                      />
                    )}
                  </div>
                  <div className="flex-1 pb-6">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-slate-700 font-medium">{task.title}</span>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded font-medium ${config.color}`}>
                        {config.label}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">{task.assignee} · 截止 {task.dueDate}</p>
                    {task.completedAt && (
                      <p className="text-[10px] text-emerald-500 mt-0.5">完成于 {task.completedAt}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {role === 'hr' && (
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100">
              <div className="w-1 h-4 rounded-full bg-purple-500" />
              <h2 className="text-sm font-semibold text-[#1E3A5F]">HR 操作面板</h2>
            </div>
            {onboardingTasks
              .filter((t) => t.status !== 'completed')
              .map((task) => (
                <div
                  key={task.id}
                  className="flex items-center gap-3 px-4 py-3 border-b border-slate-50 last:border-b-0"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slate-700 font-medium">{task.title}</p>
                    <p className="text-[10px] text-slate-400">
                      {taskLabels[task.type]} · {task.assignee}
                    </p>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <button
                      onClick={() => handleSendReminder(task.id)}
                      className="flex items-center gap-1 px-2.5 py-1.5 text-[10px] font-medium text-amber-700 bg-amber-50 rounded-lg hover:bg-amber-100 transition-colors"
                    >
                      <Bell size={10} />
                      提醒
                    </button>
                    <button
                      onClick={() => handleMarkComplete(task.id)}
                      className="flex items-center gap-1 px-2.5 py-1.5 text-[10px] font-medium text-emerald-700 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-colors"
                    >
                      <CheckCircle2 size={10} />
                      完成
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}

        {role === 'employee' && (
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <ChevronRight size={16} className="text-[#1E3A5F]" />
              <span className="text-sm text-slate-500">如有疑问，请前往消息页面联系 HR</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
