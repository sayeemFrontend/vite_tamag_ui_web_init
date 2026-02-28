export type ComplaintStatus = 
  | 'submitted' 
  | 'assigned' 
  | 'in_progress' 
  | 'resolved' 
  | 'closed';

export type ComplaintPriority = 'low' | 'medium' | 'high' | 'urgent';

export type ComplaintCategory = 
  | 'infrastructure'
  | 'healthcare'
  | 'education'
  | 'sanitation'
  | 'water_supply'
  | 'electricity'
  | 'law_order'
  | 'other';

export interface ComplaintAttachment {
  id: string;
  filename: string;
  url: string;
  type: string;
  size: number;
}

export interface ComplaintAuditLog {
  id: string;
  timestamp: Date;
  action: string;
  performedBy: string;
  details: string;
}

export interface AIInsights {
  summary: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  urgency: 'low' | 'medium' | 'high';
  suggestedCategory: ComplaintCategory;
  suggestedPriority: ComplaintPriority;
  keywords: string[];
}

export interface Complaint {
  id: string;
  citizenName?: string;
  citizenPhone?: string;
  citizenEmail?: string;
  category: ComplaintCategory;
  priority: ComplaintPriority;
  status: ComplaintStatus;
  subject: string;
  description: string;
  location: string;
  area: string;
  attachments: ComplaintAttachment[];
  assignedTo?: string;
  assignedToName?: string;
  createdAt: Date;
  updatedAt: Date;
  slaDeadline: Date;
  resolvedAt?: Date;
  closedAt?: Date;
  auditLog: ComplaintAuditLog[];
  aiInsights?: AIInsights;
  isOverdue: boolean;
}

export interface ComplaintFilters {
  status?: ComplaintStatus[];
  priority?: ComplaintPriority[];
  category?: ComplaintCategory[];
  assignedTo?: string;
  area?: string;
  dateFrom?: Date;
  dateTo?: Date;
  isOverdue?: boolean;
}

export interface ComplaintStats {
  total: number;
  submitted: number;
  assigned: number;
  inProgress: number;
  resolved: number;
  closed: number;
  overdue: number;
  avgResolutionTime: number;
}
