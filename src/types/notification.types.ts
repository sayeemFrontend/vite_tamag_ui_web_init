export type NotificationType = 
  | 'complaint_assigned'
  | 'sla_breach'
  | 'task_deadline'
  | 'event_update'
  | 'system'
  | 'info';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  link?: string;
  read: boolean;
  createdAt: Date;
  userId: string;
  metadata?: Record<string, any>;
}
