export type EventType = 
  | 'meeting'
  | 'rally'
  | 'public_visit'
  | 'office_hours'
  | 'campaign'
  | 'other';

export type EventStatus = 'scheduled' | 'in_progress' | 'completed' | 'cancelled';

export interface EventAttendee {
  id: string;
  name: string;
  role: string;
  status: 'invited' | 'confirmed' | 'declined';
}

export interface ScheduleEvent {
  id: string;
  title: string;
  description: string;
  type: EventType;
  status: EventStatus;
  startTime: Date;
  endTime: Date;
  location: string;
  organizer: string;
  attendees: EventAttendee[];
  notes?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  assignedTo: string;
  assignedToName: string;
  assignedBy: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  deadline: Date;
  dependencies?: string[];
  relatedEvent?: string;
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
}
