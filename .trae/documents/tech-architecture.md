## 1. 架构设计

```mermaid
flowchart TB
    subgraph "前端层"
        A["React 移动端 SPA"]
        B["Zustand 状态管理"]
        C["React Router 路由"]
    end
    subgraph "数据层"
        D["Mock 数据服务"]
        E["LocalStorage 持久化"]
    end
    A --> B
    A --> C
    B --> D
    B --> E
```

## 2. 技术说明

- 前端：React@18 + TypeScript + Tailwind CSS@3 + Vite
- 初始化工具：vite-init（react-ts 模板）
- 后端：无（纯前端项目，使用 Mock 数据）
- 数据库：无（使用 LocalStorage 持久化 + 内存 Mock 数据）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 入职清单页面（默认页） |
| /profile | 资料填写页面 |
| /contract | 合同确认页面 |
| /progress | 办理进度页面 |
| /messages | 答疑消息页面 |

## 4. 数据模型

### 4.1 数据模型定义

```mermaid
erDiagram
    "Employee" ||--o{ "ChecklistItem" : "has"
    "Employee" ||--o{ "Document" : "uploads"
    "Employee" ||--o{ "EmergencyContact" : "has"
    "Employee" ||--|| "Contract" : "signs"
    "Employee" ||--o{ "OnboardingTask" : "tracks"
    "Employee" ||--o{ "Message" : "sends"
    "Position" ||--o{ "ChecklistTemplate" : "defines"
    "HR" ||--o{ "OnboardingTask" : "assigns"

    "Employee" {
        string id PK
        string name
        string position
        string phone
        date onboardDate
        string status
    }
    "ChecklistItem" {
        string id PK
        string employeeId FK
        string title
        boolean completed
        string category
    }
    "Document" {
        string id PK
        string employeeId FK
        string type
        string url
        string status
        string rejectReason
    }
    "EmergencyContact" {
        string id PK
        string employeeId FK
        string name
        string relation
        string phone
    }
    "Contract" {
        string id PK
        string employeeId FK
        string content
        boolean termsAccepted
        string signatureUrl
        string status
    }
    "OnboardingTask" {
        string id PK
        string employeeId FK
        string type
        string title
        string assignee
        string status
        date dueDate
    }
    "Message" {
        string id PK
        string employeeId FK
        string senderRole
        string content
        datetime timestamp
        boolean read
    }
    "Position" {
        string id PK
        string name
        string department
    }
    "ChecklistTemplate" {
        string id PK
        string positionId FK
        string title
        string category
        boolean required
    }
    "HR" {
        string id PK
        string name
        string department
    }
```

### 4.2 类型定义

```typescript
type UserRole = 'employee' | 'hr';

type OnboardingStatus = 'pending' | 'in_progress' | 'completed';

type DocumentType = 'id_card' | 'diploma' | 'bank_card' | 'photo' | 'other';

type DocumentStatus = 'pending' | 'submitted' | 'approved' | 'rejected';

type ContractStatus = 'pending' | 'confirmed' | 'rejected';

type TaskType = 'workspace' | 'account' | 'training' | 'medical';

type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'overdue';

interface Employee {
  id: string;
  name: string;
  position: string;
  department: string;
  phone: string;
  onboardDate: string;
  status: OnboardingStatus;
  avatarUrl?: string;
}

interface ChecklistItem {
  id: string;
  employeeId: string;
  title: string;
  description: string;
  category: string;
  completed: boolean;
  required: boolean;
}

interface Document {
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

interface EmergencyContact {
  id: string;
  employeeId: string;
  name: string;
  relation: string;
  phone: string;
}

interface Contract {
  id: string;
  employeeId: string;
  terms: { id: string; content: string; accepted: boolean }[];
  signatureDataUrl?: string;
  status: ContractStatus;
  confirmedAt?: string;
}

interface OnboardingTask {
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

interface Message {
  id: string;
  employeeId: string;
  senderRole: UserRole;
  senderName: string;
  content: string;
  timestamp: string;
  read: boolean;
}

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}
```
