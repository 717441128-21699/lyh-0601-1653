import { useStore } from '@/store/useStore';
import RoleSwitch from '@/components/RoleSwitch';
import SignaturePad from '@/components/SignaturePad';
import { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  FileText,
  PenTool,
  AlertTriangle,
  ShieldCheck,
} from 'lucide-react';

const statusLabels: Record<string, { label: string; color: string }> = {
  pending: { label: '待确认', color: 'bg-amber-50 text-amber-600' },
  confirmed: { label: '已确认', color: 'bg-emerald-50 text-emerald-600' },
  rejected: { label: '已退回', color: 'bg-red-50 text-red-600' },
};

export default function Contract() {
  const { role, contract, acceptContractTerm, setContractSignature, setContractStatus } = useStore();
  const [showSignature, setShowSignature] = useState(false);
  const [expandedTerm, setExpandedTerm] = useState<string | null>(null);

  const allTermsAccepted = contract.terms.every((t) => t.accepted);
  const statusConfig = statusLabels[contract.status];

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <header className="bg-[#1E3A5F] text-white px-5 pt-12 pb-6 rounded-b-3xl">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-xl font-bold">合同确认</h1>
          <RoleSwitch />
        </div>
        <div className="flex items-center gap-2 mt-2">
          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-medium ${statusConfig.color}`}>
            {contract.status === 'confirmed' ? <ShieldCheck size={12} /> : <FileText size={12} />}
            {statusConfig.label}
          </span>
          {contract.confirmedAt && (
            <span className="text-[10px] text-blue-200">
              确认时间：{new Date(contract.confirmedAt).toLocaleDateString()}
            </span>
          )}
        </div>
      </header>

      <div className="px-4 -mt-4 space-y-4">
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100">
            <div className="w-1 h-4 rounded-full bg-[#1E3A5F]" />
            <h2 className="text-sm font-semibold text-[#1E3A5F]">劳动合同</h2>
          </div>
          <div className="px-4 py-4">
            <div className="bg-slate-50 rounded-xl p-4 max-h-48 overflow-y-auto">
              <p className="text-xs text-slate-600 leading-relaxed">
                根据《中华人民共和国劳动法》《中华人民共和国劳动合同法》及相关法律法规，甲乙双方在平等自愿、协商一致的基础上，就建立劳动关系相关事项达成如下协议。本合同一式两份，甲乙双方各执一份，具有同等法律效力。乙方确认已充分阅读并理解本合同全部条款，自愿签署本合同。
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100">
            <div className="w-1 h-4 rounded-full bg-amber-500" />
            <h2 className="text-sm font-semibold text-[#1E3A5F]">条款确认</h2>
            <span className="ml-auto text-xs text-slate-400">
              {contract.terms.filter((t) => t.accepted).length}/{contract.terms.length}
            </span>
          </div>
          {contract.terms.map((term, index) => (
            <div key={term.id} className="border-b border-slate-50 last:border-b-0">
              <div className="flex items-start gap-3 px-4 py-3">
                {role === 'employee' && contract.status !== 'confirmed' ? (
                  <button
                    onClick={() => acceptContractTerm(term.id)}
                    className="shrink-0 mt-0.5"
                  >
                    {term.accepted ? (
                      <CheckCircle2 size={20} className="text-[#10B981]" />
                    ) : (
                      <Circle size={20} className="text-slate-300" />
                    )}
                  </button>
                ) : (
                  <div className="shrink-0 mt-0.5">
                    {term.accepted ? (
                      <CheckCircle2 size={20} className="text-[#10B981]" />
                    ) : (
                      <Circle size={20} className="text-slate-300" />
                    )}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <button
                    onClick={() => setExpandedTerm(expandedTerm === term.id ? null : term.id)}
                    className="w-full text-left"
                  >
                    <p className={`text-sm ${term.accepted ? 'text-slate-500' : 'text-slate-700'}`}>
                      条款 {index + 1}
                      <span className="text-[10px] text-slate-400 ml-2">
                        {expandedTerm === term.id ? '收起' : '展开'}
                      </span>
                    </p>
                  </button>
                  {(expandedTerm === term.id) && (
                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{term.content}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {role === 'employee' && contract.status !== 'confirmed' && (
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100">
              <div className="w-1 h-4 rounded-full bg-emerald-500" />
              <h2 className="text-sm font-semibold text-[#1E3A5F]">电子签名</h2>
              <PenTool size={14} className="text-slate-400 ml-auto" />
            </div>
            <div className="px-4 py-4">
              {!allTermsAccepted && (
                <div className="flex items-center gap-2 bg-amber-50 rounded-xl p-3 mb-4">
                  <AlertTriangle size={16} className="text-amber-500 shrink-0" />
                  <span className="text-xs text-amber-700">请先确认所有条款后才能签名</span>
                </div>
              )}
              {contract.signatureDataUrl ? (
                <div className="space-y-3">
                  <div className="border border-slate-200 rounded-xl p-3">
                    <img src={contract.signatureDataUrl} alt="签名" className="w-full h-20 object-contain" />
                  </div>
                  <button
                    onClick={() => {
                      setShowSignature(true);
                      setContractSignature('');
                    }}
                    className="text-xs text-slate-500 underline"
                  >
                    重新签名
                  </button>
                </div>
              ) : showSignature ? (
                <SignaturePad
                  onSignature={(dataUrl) => setContractSignature(dataUrl)}
                  onClear={() => setContractSignature('')}
                />
              ) : (
                <button
                  onClick={() => allTermsAccepted && setShowSignature(true)}
                  disabled={!allTermsAccepted}
                  className="w-full py-3 text-sm font-medium text-white bg-[#1E3A5F] rounded-xl hover:bg-[#162d4a] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  点击签名
                </button>
              )}
              {contract.signatureDataUrl && (
                <button
                  onClick={() => setContractStatus('confirmed')}
                  className="w-full mt-3 py-3 text-sm font-medium text-white bg-[#10B981] rounded-xl hover:bg-emerald-600 transition-colors"
                >
                  提交合同确认
                </button>
              )}
            </div>
          </div>
        )}

        {role === 'hr' && contract.status === 'pending' && (
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 bg-amber-50 rounded-xl p-3 mb-3">
              <AlertTriangle size={16} className="text-amber-500 shrink-0" />
              <span className="text-xs text-amber-700">等待员工签署合同</span>
            </div>
          </div>
        )}

        {role === 'hr' && contract.status === 'confirmed' && (
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 bg-emerald-50 rounded-xl p-3 mb-3">
              <ShieldCheck size={16} className="text-emerald-500 shrink-0" />
              <span className="text-xs text-emerald-700">员工已签署合同</span>
            </div>
            <button
              onClick={() => setContractStatus('rejected')}
              className="w-full py-3 text-sm font-medium text-red-600 bg-red-50 rounded-xl hover:bg-red-100 transition-colors"
            >
              退回重新签署
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
