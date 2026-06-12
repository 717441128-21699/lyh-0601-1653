import { useState, useRef, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import RoleSwitch from '@/components/RoleSwitch';
import { mockFAQs } from '@/data/mock';
import {
  Send,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Bell,
  HelpCircle,
  Image,
} from 'lucide-react';
import type { Message } from '@/types';

export default function Messages() {
  const { role, messages, addMessage, markMessageRead, markAllMessagesRead } = useStore();
  const [inputText, setInputText] = useState('');
  const [activeTab, setActiveTab] = useState<'chat' | 'faq' | 'notifications'>('chat');
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const unreadCount = messages.filter((m) => !m.read).length;
  const chatMessages = messages.filter((m) => m.senderRole !== 'system');
  const systemMessages = messages.filter((m) => m.senderRole === 'system');

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages.length]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      employeeId: 'emp-001',
      senderRole: role,
      senderName: role === 'employee' ? '张明' : '李芳',
      content: inputText.trim(),
      timestamp: new Date().toISOString(),
      read: true,
    };
    addMessage(newMsg);
    setInputText('');
  };

  const handleChatOpen = () => {
    chatMessages.filter((m) => !m.read).forEach((m) => markMessageRead(m.id));
  };

  const tabs = [
    { key: 'chat' as const, label: '对话', icon: MessageCircle, badge: chatMessages.filter((m) => !m.read).length },
    { key: 'notifications' as const, label: '通知', icon: Bell, badge: systemMessages.filter((m) => !m.read).length },
    { key: 'faq' as const, label: '常见问题', icon: HelpCircle, badge: 0 },
  ];

  const formatTime = (ts: string) => {
    const d = new Date(ts);
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <header className="bg-[#1E3A5F] text-white px-5 pt-12 pb-4 rounded-b-3xl">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-xl font-bold">答疑消息</h1>
          <RoleSwitch />
        </div>
        <div className="flex gap-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => {
                  setActiveTab(tab.key);
                  if (tab.key === 'chat') handleChatOpen();
                }}
                className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  activeTab === tab.key
                    ? 'bg-white/20 text-white'
                    : 'text-blue-200 hover:bg-white/10'
                }`}
              >
                <Icon size={12} />
                {tab.label}
                {tab.badge > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[8px] font-bold rounded-full flex items-center justify-center">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </header>

      <div className="px-4 -mt-2">
        {activeTab === 'chat' && (
          <div className="flex flex-col" style={{ height: 'calc(100vh - 200px)' }}>
            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {chatMessages.map((msg) => {
                const isSelf = msg.senderRole === role || (role === 'employee' && msg.senderRole === 'employee') || (role === 'hr' && msg.senderRole === 'hr');
                return (
                  <div key={msg.id} className={`flex ${isSelf ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[75%] ${isSelf ? 'order-2' : ''}`}>
                      {!isSelf && (
                        <span className="text-[10px] text-slate-400 ml-1">{msg.senderName}</span>
                      )}
                      <div
                        className={`rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                          isSelf
                            ? 'bg-[#1E3A5F] text-white rounded-br-md'
                            : 'bg-white text-slate-700 shadow-sm rounded-bl-md'
                        }`}
                      >
                        {msg.content}
                      </div>
                      <span className={`text-[10px] text-slate-300 mt-0.5 block ${isSelf ? 'text-right mr-1' : 'ml-1'}`}>
                        {formatTime(msg.timestamp)}
                      </span>
                    </div>
                  </div>
                );
              })}
              <div ref={chatEndRef} />
            </div>
            <div className="flex items-center gap-2 py-3 border-t border-slate-200 bg-slate-50">
              <button className="shrink-0 w-9 h-9 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors">
                <Image size={18} />
              </button>
              <input
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="输入消息..."
                className="flex-1 px-4 py-2 text-sm bg-white rounded-full border border-slate-200 focus:outline-none focus:border-[#1E3A5F]"
              />
              <button
                onClick={handleSend}
                disabled={!inputText.trim()}
                className="shrink-0 w-9 h-9 flex items-center justify-center bg-[#1E3A5F] text-white rounded-full hover:bg-[#162d4a] transition-colors disabled:opacity-40"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="py-4 space-y-3">
            <div className="flex justify-end">
              <button
                onClick={markAllMessagesRead}
                className="text-xs text-[#1E3A5F] font-medium"
              >
                全部已读
              </button>
            </div>
            {systemMessages.map((msg) => (
              <div
                key={msg.id}
                onClick={() => markMessageRead(msg.id)}
                className={`bg-white rounded-xl p-4 shadow-sm transition-all ${
                  !msg.read ? 'border-l-4 border-[#1E3A5F]' : 'border-l-4 border-transparent'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                    <Bell size={14} className="text-[#1E3A5F]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-700">系统通知</span>
                      <span className="text-[10px] text-slate-400">{formatTime(msg.timestamp)}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{msg.content}</p>
                  </div>
                  {!msg.read && (
                    <div className="w-2 h-2 rounded-full bg-[#1E3A5F] shrink-0 mt-2" />
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'faq' && (
          <div className="py-4 space-y-2">
            {mockFAQs.map((faq) => (
              <div key={faq.id} className="bg-white rounded-xl overflow-hidden shadow-sm">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                  className="w-full flex items-center gap-3 px-4 py-3 text-left"
                >
                  <HelpCircle size={16} className="text-[#1E3A5F] shrink-0" />
                  <span className="flex-1 text-sm text-slate-700">{faq.question}</span>
                  {expandedFaq === faq.id ? (
                    <ChevronUp size={16} className="text-slate-400" />
                  ) : (
                    <ChevronDown size={16} className="text-slate-400" />
                  )}
                </button>
                {expandedFaq === faq.id && (
                  <div className="px-4 pb-3 pl-11">
                    <p className="text-xs text-slate-500 leading-relaxed">{faq.answer}</p>
                    <span className="inline-block mt-1.5 text-[9px] px-1.5 py-0.5 bg-slate-100 text-slate-400 rounded">
                      {faq.category}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
