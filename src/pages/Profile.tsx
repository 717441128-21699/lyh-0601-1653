import { useState } from 'react';
import { useStore } from '@/store/useStore';
import RoleSwitch from '@/components/RoleSwitch';
import type { LucideIcon } from 'lucide-react';
import {
  Upload,
  X,
  Plus,
  Trash2,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  XCircle,
  ChevronDown,
  Camera,
} from 'lucide-react';

const statusConfig: Record<string, { label: string; color: string; icon: LucideIcon }> = {
  pending: { label: '待上传', color: 'bg-slate-100 text-slate-500', icon: Clock },
  submitted: { label: '已提交', color: 'bg-blue-50 text-blue-600', icon: CheckCircle2 },
  approved: { label: '已通过', color: 'bg-emerald-50 text-emerald-600', icon: CheckCircle2 },
  rejected: { label: '已退回', color: 'bg-red-50 text-red-600', icon: XCircle },
};

export default function Profile() {
  const {
    role,
    employee,
    documents,
    emergencyContacts,
    updateDocument,
    addEmergencyContact,
    updateEmergencyContact,
    removeEmergencyContact,
    setOnboardDate,
  } = useStore();

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [newContact, setNewContact] = useState({ name: '', relation: '', phone: '' });
  const [showAddContact, setShowAddContact] = useState(false);

  const handleUpload = (docId: string) => {
    updateDocument(docId, {
      status: 'submitted',
      fileName: 'uploaded_file.jpg',
      uploadedAt: new Date().toISOString().split('T')[0],
    });
  };

  const handleApprove = (docId: string) => {
    updateDocument(docId, { status: 'approved' });
  };

  const handleReject = (docId: string) => {
    updateDocument(docId, { status: 'rejected', rejectReason: '材料不清晰，请重新上传' });
  };

  const handleAddContact = () => {
    if (!newContact.name || !newContact.relation || !newContact.phone) return;
    addEmergencyContact({
      id: `ec-${Date.now()}`,
      employeeId: employee.id,
      ...newContact,
    });
    setNewContact({ name: '', relation: '', phone: '' });
    setShowAddContact(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <header className="bg-[#1E3A5F] text-white px-5 pt-12 pb-6 rounded-b-3xl">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-xl font-bold">资料填写</h1>
          <RoleSwitch />
        </div>
        <p className="text-blue-200 text-xs">请确保所有资料真实有效</p>
      </header>

      <div className="px-4 -mt-4 space-y-4">
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100">
            <div className="w-1 h-4 rounded-full bg-blue-500" />
            <h2 className="text-sm font-semibold text-[#1E3A5F]">证件上传</h2>
          </div>
          {documents.map((doc) => {
            const config = statusConfig[doc.status];
            const StatusIcon = config.icon;
            return (
              <div key={doc.id} className="px-4 py-3 border-b border-slate-50 last:border-b-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-700 font-medium">{doc.label}</span>
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${config.color}`}>
                    <StatusIcon size={10} />
                    {config.label}
                  </span>
                </div>
                {doc.status === 'pending' && (
                  <button
                    onClick={() => role === 'employee' && handleUpload(doc.id)}
                    className="w-full border-2 border-dashed border-slate-300 rounded-xl p-4 flex flex-col items-center gap-2 text-slate-400 hover:border-[#1E3A5F] hover:text-[#1E3A5F] transition-colors"
                  >
                    {role === 'employee' ? (
                      <>
                        <Camera size={24} />
                        <span className="text-xs">点击上传</span>
                      </>
                    ) : (
                      <span className="text-xs">等待员工上传</span>
                    )}
                  </button>
                )}
                {doc.status !== 'pending' && (
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                      <Upload size={16} className="text-slate-400" />
                    </div>
                    <span className="text-xs text-slate-500 flex-1 truncate">{doc.fileName}</span>
                    {doc.uploadedAt && (
                      <span className="text-[10px] text-slate-400">{doc.uploadedAt}</span>
                    )}
                  </div>
                )}
                {doc.status === 'rejected' && doc.rejectReason && (
                  <div className="mt-2 flex items-start gap-1.5 bg-red-50 rounded-lg p-2">
                    <AlertCircle size={14} className="text-red-500 shrink-0 mt-0.5" />
                    <span className="text-xs text-red-600">{doc.rejectReason}</span>
                  </div>
                )}
                {role === 'hr' && doc.status === 'submitted' && (
                  <div className="mt-2 flex gap-2">
                    <button
                      onClick={() => handleApprove(doc.id)}
                      className="flex-1 py-2 text-xs font-medium text-white bg-[#10B981] rounded-lg hover:bg-emerald-600 transition-colors"
                    >
                      通过
                    </button>
                    <button
                      onClick={() => handleReject(doc.id)}
                      className="flex-1 py-2 text-xs font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
                    >
                      退回修改
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100">
            <div className="w-1 h-4 rounded-full bg-amber-500" />
            <h2 className="text-sm font-semibold text-[#1E3A5F]">紧急联系人</h2>
          </div>
          {emergencyContacts.map((contact) => (
            <div key={contact.id} className="flex items-center gap-3 px-4 py-3 border-b border-slate-50 last:border-b-0">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-700 font-medium">{contact.name}</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded">{contact.relation}</span>
                </div>
                <span className="text-xs text-slate-400">{contact.phone}</span>
              </div>
              {role === 'employee' && (
                <button onClick={() => removeEmergencyContact(contact.id)} className="text-slate-300 hover:text-red-400 transition-colors">
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          ))}
          {role === 'employee' && (
            <div className="px-4 py-3">
              {showAddContact ? (
                <div className="space-y-2 bg-slate-50 rounded-xl p-3">
                  <input
                    placeholder="姓名"
                    value={newContact.name}
                    onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-white rounded-lg border border-slate-200 focus:outline-none focus:border-[#1E3A5F]"
                  />
                  <input
                    placeholder="关系"
                    value={newContact.relation}
                    onChange={(e) => setNewContact({ ...newContact, relation: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-white rounded-lg border border-slate-200 focus:outline-none focus:border-[#1E3A5F]"
                  />
                  <input
                    placeholder="电话"
                    value={newContact.phone}
                    onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-white rounded-lg border border-slate-200 focus:outline-none focus:border-[#1E3A5F]"
                  />
                  <div className="flex gap-2">
                    <button onClick={() => setShowAddContact(false)} className="flex-1 py-2 text-xs text-slate-500 bg-white rounded-lg">
                      取消
                    </button>
                    <button onClick={handleAddContact} className="flex-1 py-2 text-xs text-white bg-[#1E3A5F] rounded-lg">
                      保存
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowAddContact(true)}
                  className="w-full py-2 text-xs text-[#1E3A5F] font-medium border border-dashed border-[#1E3A5F]/30 rounded-xl flex items-center justify-center gap-1 hover:bg-blue-50 transition-colors"
                >
                  <Plus size={14} />
                  添加紧急联系人
                </button>
              )}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100">
            <div className="w-1 h-4 rounded-full bg-emerald-500" />
            <h2 className="text-sm font-semibold text-[#1E3A5F]">到岗时间确认</h2>
          </div>
          <div className="px-4 py-3">
            <button
              onClick={() => role === 'employee' && setShowDatePicker(!showDatePicker)}
              className="w-full flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl"
            >
              <Calendar size={18} className="text-[#1E3A5F]" />
              <span className="text-sm text-slate-700 flex-1 text-left">{employee.onboardDate || '请选择到岗日期'}</span>
              {role === 'employee' && <ChevronDown size={16} className="text-slate-400" />}
            </button>
            {showDatePicker && role === 'employee' && (
              <div className="mt-3 bg-slate-50 rounded-xl p-3">
                <input
                  type="date"
                  value={employee.onboardDate}
                  onChange={(e) => {
                    setOnboardDate(e.target.value);
                    setShowDatePicker(false);
                  }}
                  className="w-full px-3 py-2 text-sm bg-white rounded-lg border border-slate-200 focus:outline-none focus:border-[#1E3A5F]"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
