import { create } from 'zustand';
import type {
  UserRole,
  ChecklistItem,
  Document,
  EmergencyContact,
  Contract,
  OnboardingTask,
  Message,
  Employee,
} from '@/types';
import {
  mockEmployee,
  mockChecklistItems,
  mockDocuments,
  mockEmergencyContacts,
  mockContract,
  mockOnboardingTasks,
  mockMessages,
} from '@/data/mock';

interface AppState {
  role: UserRole;
  employee: Employee;
  checklistItems: ChecklistItem[];
  documents: Document[];
  emergencyContacts: EmergencyContact[];
  contract: Contract;
  onboardingTasks: OnboardingTask[];
  messages: Message[];

  setRole: (role: UserRole) => void;
  toggleChecklistItem: (id: string) => void;
  updateDocument: (id: string, updates: Partial<Document>) => void;
  addEmergencyContact: (contact: EmergencyContact) => void;
  updateEmergencyContact: (id: string, updates: Partial<EmergencyContact>) => void;
  removeEmergencyContact: (id: string) => void;
  acceptContractTerm: (termId: string) => void;
  setContractSignature: (dataUrl: string) => void;
  setContractStatus: (status: Contract['status']) => void;
  updateTask: (id: string, updates: Partial<OnboardingTask>) => void;
  addMessage: (message: Message) => void;
  markMessageRead: (id: string) => void;
  markAllMessagesRead: () => void;
  setOnboardDate: (date: string) => void;
}

export const useStore = create<AppState>((set) => ({
  role: 'employee',
  employee: mockEmployee,
  checklistItems: mockChecklistItems,
  documents: mockDocuments,
  emergencyContacts: mockEmergencyContacts,
  contract: mockContract,
  onboardingTasks: mockOnboardingTasks,
  messages: mockMessages,

  setRole: (role) => set({ role }),

  toggleChecklistItem: (id) =>
    set((state) => ({
      checklistItems: state.checklistItems.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      ),
    })),

  updateDocument: (id, updates) =>
    set((state) => ({
      documents: state.documents.map((doc) =>
        doc.id === id ? { ...doc, ...updates } : doc
      ),
    })),

  addEmergencyContact: (contact) =>
    set((state) => ({
      emergencyContacts: [...state.emergencyContacts, contact],
    })),

  updateEmergencyContact: (id, updates) =>
    set((state) => ({
      emergencyContacts: state.emergencyContacts.map((c) =>
        c.id === id ? { ...c, ...updates } : c
      ),
    })),

  removeEmergencyContact: (id) =>
    set((state) => ({
      emergencyContacts: state.emergencyContacts.filter((c) => c.id !== id),
    })),

  acceptContractTerm: (termId) =>
    set((state) => ({
      contract: {
        ...state.contract,
        terms: state.contract.terms.map((t) =>
          t.id === termId ? { ...t, accepted: !t.accepted } : t
        ),
      },
    })),

  setContractSignature: (dataUrl) =>
    set((state) => ({
      contract: { ...state.contract, signatureDataUrl: dataUrl },
    })),

  setContractStatus: (status) =>
    set((state) => ({
      contract: { ...state.contract, status, confirmedAt: status === 'confirmed' ? new Date().toISOString() : undefined },
    })),

  updateTask: (id, updates) =>
    set((state) => ({
      onboardingTasks: state.onboardingTasks.map((task) =>
        task.id === id ? { ...task, ...updates } : task
      ),
    })),

  addMessage: (message) =>
    set((state) => ({
      messages: [...state.messages, message],
    })),

  markMessageRead: (id) =>
    set((state) => ({
      messages: state.messages.map((msg) =>
        msg.id === id ? { ...msg, read: true } : msg
      ),
    })),

  markAllMessagesRead: () =>
    set((state) => ({
      messages: state.messages.map((msg) => ({ ...msg, read: true })),
    })),

  setOnboardDate: (date) =>
    set((state) => ({
      employee: { ...state.employee, onboardDate: date },
    })),
}));
