import type {
  Employee,
  ChecklistItem,
  Document,
  EmergencyContact,
  Contract,
  OnboardingTask,
  Message,
  FAQ,
  CompanyGuide,
} from '@/types';

export const mockEmployee: Employee = {
  id: 'emp-001',
  name: '张明',
  position: '前端开发工程师',
  department: '技术部',
  phone: '13800138000',
  onboardDate: '2026-07-01',
  status: 'in_progress',
  avatarUrl: '',
};

export const mockChecklistItems: ChecklistItem[] = [
  { id: 'cl-1', employeeId: 'emp-001', title: '身份证正反面', description: '请上传身份证正反面照片', category: '证件材料', completed: true, required: true },
  { id: 'cl-2', employeeId: 'emp-001', title: '学历证书', description: '请上传最高学历毕业证书', category: '证件材料', completed: true, required: true },
  { id: 'cl-3', employeeId: 'emp-001', title: '银行卡信息', description: '请上传工资卡照片', category: '证件材料', completed: false, required: true },
  { id: 'cl-4', employeeId: 'emp-001', title: '近期免冠照片', description: '一寸白底证件照', category: '证件材料', completed: false, required: true },
  { id: 'cl-5', employeeId: 'emp-001', title: '紧急联系人信息', description: '填写至少一位紧急联系人', category: '个人信息', completed: true, required: true },
  { id: 'cl-6', employeeId: 'emp-001', title: '到岗时间确认', description: '确认您的预计到岗日期', category: '个人信息', completed: false, required: true },
  { id: 'cl-7', employeeId: 'emp-001', title: '劳动合同签署', description: '阅读并签署劳动合同', category: '合同签署', completed: false, required: true },
  { id: 'cl-8', employeeId: 'emp-001', title: '体检报告', description: '提交近期体检报告', category: '证件材料', completed: false, required: false },
];

export const mockDocuments: Document[] = [
  { id: 'doc-1', employeeId: 'emp-001', type: 'id_card', label: '身份证正反面', fileName: 'id_card_front.jpg', url: '', status: 'approved', uploadedAt: '2026-06-10' },
  { id: 'doc-2', employeeId: 'emp-001', type: 'diploma', label: '学历证书', fileName: 'diploma.jpg', url: '', status: 'submitted', uploadedAt: '2026-06-10' },
  { id: 'doc-3', employeeId: 'emp-001', type: 'bank_card', label: '银行卡', fileName: '', url: '', status: 'pending' },
  { id: 'doc-4', employeeId: 'emp-001', type: 'photo', label: '近期免冠照片', fileName: '', url: '', status: 'pending' },
  { id: 'doc-5', employeeId: 'emp-001', type: 'other', label: '体检报告', fileName: 'medical_report.pdf', url: '', status: 'rejected', rejectReason: '体检报告超过三个月有效期，请重新体检', uploadedAt: '2026-06-08' },
];

export const mockEmergencyContacts: EmergencyContact[] = [
  { id: 'ec-1', employeeId: 'emp-001', name: '张伟', relation: '父亲', phone: '13900139000' },
];

export const mockContract: Contract = {
  id: 'ctr-001',
  employeeId: 'emp-001',
  terms: [
    { id: 't-1', content: '甲方为公司，乙方为员工，双方本着平等自愿、协商一致的原则签订本合同。', accepted: false },
    { id: 't-2', content: '合同期限：自入职之日起为期三年，其中试用期为六个月。', accepted: false },
    { id: 't-3', content: '工作内容：乙方同意在甲方安排的岗位工作，服从甲方的合理工作安排和调动。', accepted: false },
    { id: 't-4', content: '工作时间和休息休假：实行标准工时制，每日工作8小时，每周工作40小时。', accepted: false },
    { id: 't-5', content: '劳动报酬：乙方税前月薪为人民币25000元，试用期按80%发放。', accepted: false },
    { id: 't-6', content: '社会保险和福利：甲方依法为乙方缴纳五险一金，并提供补充商业保险。', accepted: false },
    { id: 't-7', content: '保密义务：乙方在职期间及离职后两年内对甲方商业秘密负有保密义务。', accepted: false },
    { id: 't-8', content: '违约责任：任何一方违约，应按法律规定承担相应责任。', accepted: false },
  ],
  signatureDataUrl: undefined,
  status: 'pending',
};

export const mockOnboardingTasks: OnboardingTask[] = [
  { id: 'task-1', employeeId: 'emp-001', type: 'workspace', title: '工位安排', description: '分配办公工位和设备', assignee: '李芳', status: 'completed', dueDate: '2026-06-28', completedAt: '2026-06-25' },
  { id: 'task-2', employeeId: 'emp-001', type: 'account', title: '账号开通', description: '开通邮箱、VPN、代码仓库等系统账号', assignee: '王磊', status: 'in_progress', dueDate: '2026-06-29' },
  { id: 'task-3', employeeId: 'emp-001', type: 'training', title: '入职培训', description: '安排新员工入职培训课程', assignee: '陈静', status: 'pending', dueDate: '2026-07-02' },
  { id: 'task-4', employeeId: 'emp-001', type: 'medical', title: '体检预约', description: '预约入职体检', assignee: '赵敏', status: 'overdue', dueDate: '2026-06-20' },
];

export const mockMessages: Message[] = [
  { id: 'msg-1', employeeId: 'emp-001', senderRole: 'hr', senderName: '李芳', content: '张明你好，欢迎加入公司！请尽快完成入职资料填写。', timestamp: '2026-06-12T09:00:00', read: true },
  { id: 'msg-2', employeeId: 'emp-001', senderRole: 'employee', senderName: '张明', content: '好的，请问身份证正反面需要分开上传吗？', timestamp: '2026-06-12T09:05:00', read: true },
  { id: 'msg-3', employeeId: 'emp-001', senderRole: 'hr', senderName: '李芳', content: '是的，请分别上传正面和反面。照片要清晰完整。', timestamp: '2026-06-12T09:08:00', read: true },
  { id: 'msg-4', employeeId: 'emp-001', senderRole: 'hr', senderName: '李芳', content: '您的体检报告已退回，请查看退回原因并重新提交。', timestamp: '2026-06-12T14:30:00', read: false },
  { id: 'msg-5', employeeId: 'emp-001', senderRole: 'system', senderName: '系统通知', content: '您的工位已分配：A栋3楼302工位，请到岗后找行政领取门禁卡。', timestamp: '2026-06-12T16:00:00', read: false },
];

export const mockFAQs: FAQ[] = [
  { id: 'faq-1', question: '入职当天需要携带什么？', answer: '请携带身份证原件、学历证书原件、银行卡，以及入职体检报告（如有）。', category: '入职准备' },
  { id: 'faq-2', question: '试用期多长时间？', answer: '试用期一般为六个月，具体以劳动合同约定为准。', category: '合同相关' },
  { id: 'faq-3', question: '工资卡有什么要求？', answer: '需提供本人名下银行卡，推荐使用工商银行或建设银行。', category: '薪酬福利' },
  { id: 'faq-4', question: '五险一金什么时候开始缴纳？', answer: '入职当月即开始缴纳五险一金。', category: '薪酬福利' },
  { id: 'faq-5', question: '如何申请年假？', answer: '入职满一年后可在OA系统申请年假，具体天数根据工龄确定。', category: '假期制度' },
  { id: 'faq-6', question: '公司有食堂吗？', answer: '公司A栋1楼有员工食堂，提供午餐和晚餐。每月有餐补300元。', category: '生活服务' },
];

export const mockCompanyGuides: CompanyGuide[] = [
  { id: 'guide-1', title: '入职须知', icon: 'ClipboardList', description: '入职流程与注意事项' },
  { id: 'guide-2', title: '公司制度', icon: 'BookOpen', description: '规章制度与行为准则' },
  { id: 'guide-3', title: '通勤指南', icon: 'MapPin', description: '交通路线与停车信息' },
  { id: 'guide-4', title: '福利待遇', icon: 'Gift', description: '薪酬福利与补贴说明' },
  { id: 'guide-5', title: 'IT 指南', icon: 'Monitor', description: '系统账号与设备使用' },
  { id: 'guide-6', title: '部门介绍', icon: 'Users', description: '组织架构与部门职责' },
];
