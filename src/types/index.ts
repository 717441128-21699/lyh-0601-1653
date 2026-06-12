export type UserRole = 'employee' | 'hr' | 'system';

export type OnboardingStatus = 'pending' | 'in_progress' | 'completed';

export type DocumentType = 'id_card' | 'diploma' | 'bank_card' | 'photo' | 'other';

export type DocumentStatus = 'pending' | 'submitted' | 'approved' | 'rejected';

export type ContractStatus = 'pending' | 'confirmed' | 'rejected';

export type TaskType = 'workspace' | 'account' | 'training' | 'medical';

export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'overdue';

export interface Employee {
  id: string;
  name: string;
  position: string;
  department: string;
  phone: string;
  onboardDate: string;
  status: OnboardingStatus;
  avatarUrl?: string;
}

export interface ChecklistItem {
  id: string;
  employeeId: string;
  title: string;
  description: string;
  category: string;
  completed: boolean;
  required: boolean;
}

export interface Document {
  id: string;
  employeeId: string;
  type: DocumentType;
  label: string;
  fileName: string;
  url: string;
  status: DocumentStatus;
  rejectReason?: string;
  uploadedAt?: string;
}

export interface EmergencyContact {
  id: string;
  employeeId: string;
  name: string;
  relation: string;
  phone: string;
}

export interface ContractTerm {
  id: string;
  content: string;
  accepted: boolean;
}

export interface Contract {
  id: string;
  employeeId: string;
  terms: ContractTerm[];
  signatureDataUrl?: string;
  status: ContractStatus;
  confirmedAt?: string;
}

export interface OnboardingTask {
  id: string;
  employeeId: string;
  type: TaskType;
  title: string;
  description: string;
  assignee: string;
  status: TaskStatus;
  dueDate: string;
  completedAt?: string;
}

export interface Message {
  id: string;
  employeeId: string;
  senderRole: UserRole;
  senderName: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface CompanyGuide {
  id: string;
  title: string;
  icon: string;
  description: string;
}
