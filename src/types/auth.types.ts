export type UserRole = 
  | 'mp' 
  | 'office_manager' 
  | 'staff_member' 
  | 'party_coordinator' 
  | 'auditor'
  | 'secretary'
  | 'joint_secretary'
  | 'treasurer'
  | 'ward_incharge'
  | 'booth_agent'
  | 'volunteer'
  | 'youth_wing_leader'
  | 'women_wing_leader'
  | 'social_media_head';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department?: string;
  phone?: string;
  partyMemberId?: string;
  area?: string;
  ward?: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  hasPermission: (requiredRoles: UserRole[]) => boolean;
  canCreate: (resource: string) => boolean;
  canEdit: (resource: string, ownerId?: string) => boolean;
  canDelete: (resource: string, ownerId?: string) => boolean;
  canView: (resource: string) => boolean;
}

export type Permission = 'create' | 'read' | 'update' | 'delete' | 'approve' | 'assign';

export interface RolePermissions {
  complaints: Permission[];
  party_members: Permission[];
  activities: Permission[];
  events: Permission[];
  reports: Permission[];
  tasks: Permission[];
  schedule: Permission[];
  analytics: Permission[];
  settings: Permission[];
  polls: Permission[];
}

export const ROLE_PERMISSIONS: Record<UserRole, Partial<RolePermissions>> = {
  // Full access
  mp: {
    complaints: ['create', 'read', 'update', 'delete', 'approve', 'assign'],
    party_members: ['create', 'read', 'update', 'delete', 'approve', 'assign'],
    activities: ['create', 'read', 'update', 'delete', 'approve'],
    events: ['create', 'read', 'update', 'delete', 'approve'],
    reports: ['create', 'read', 'update', 'delete'],
    tasks: ['create', 'read', 'update', 'delete', 'assign'],
    schedule: ['create', 'read', 'update', 'delete'],
    analytics: ['read'],
    settings: ['create', 'read', 'update', 'delete'],
    polls: ['create', 'read', 'update', 'delete', 'approve'],
  },
  
  // Office operations
  office_manager: {
    complaints: ['create', 'read', 'update', 'assign'],
    party_members: ['read', 'update'],
    activities: ['create', 'read', 'update'],
    events: ['create', 'read', 'update', 'delete'],
    reports: ['create', 'read'],
    tasks: ['create', 'read', 'update', 'assign'],
    schedule: ['create', 'read', 'update', 'delete'],
    analytics: ['read'],
    polls: ['create', 'read', 'update'],
  },
  
  // Staff operations
  staff_member: {
    complaints: ['create', 'read', 'update'],
    activities: ['read'],
    events: ['read'],
    reports: ['read'],
    tasks: ['read', 'update'],
    schedule: ['read'],
  },
  
  // Party coordination
  party_coordinator: {
    complaints: ['read'],
    party_members: ['create', 'read', 'update', 'delete'],
    activities: ['create', 'read', 'update', 'delete'],
    events: ['create', 'read', 'update'],
    reports: ['create', 'read'],
    tasks: ['create', 'read', 'update', 'assign'],
    schedule: ['create', 'read', 'update'],
    polls: ['create', 'read', 'update'],
  },
  
  // Secretary - high-level party operations
  secretary: {
    complaints: ['read', 'update'],
    party_members: ['create', 'read', 'update'],
    activities: ['create', 'read', 'update', 'delete'],
    events: ['create', 'read', 'update', 'delete'],
    reports: ['create', 'read'],
    tasks: ['create', 'read', 'update', 'assign'],
    schedule: ['create', 'read', 'update'],
    polls: ['create', 'read', 'update'],
  },
  
  // Joint Secretary
  joint_secretary: {
    complaints: ['read', 'update'],
    party_members: ['create', 'read', 'update'],
    activities: ['create', 'read', 'update'],
    events: ['create', 'read', 'update'],
    reports: ['create', 'read'],
    tasks: ['create', 'read', 'update'],
    schedule: ['create', 'read', 'update'],
    polls: ['read', 'update'],
  },
  
  // Treasurer - financial focus
  treasurer: {
    complaints: ['read'],
    party_members: ['read'],
    activities: ['read'],
    events: ['read'],
    reports: ['create', 'read'],
    tasks: ['read', 'update'],
    schedule: ['read'],
    polls: ['read'],
  },
  
  // Ward Incharge - area-specific
  ward_incharge: {
    complaints: ['create', 'read', 'update'],
    party_members: ['read', 'update'],
    activities: ['create', 'read', 'update'],
    events: ['create', 'read', 'update'],
    reports: ['read'],
    tasks: ['create', 'read', 'update'],
    schedule: ['read', 'update'],
    polls: ['read'],
  },
  
  // Booth Agent - ground level
  booth_agent: {
    complaints: ['create', 'read'],
    party_members: ['read'],
    activities: ['create', 'read'],
    events: ['read'],
    reports: ['read'],
    tasks: ['read', 'update'],
    schedule: ['read'],
    polls: ['read'],
  },
  
  // Volunteer - basic access
  volunteer: {
    complaints: ['create', 'read'],
    party_members: ['read'],
    activities: ['create', 'read'],
    events: ['read'],
    tasks: ['read', 'update'],
    schedule: ['read'],
    polls: ['read'],
  },
  
  // Youth Wing Leader
  youth_wing_leader: {
    complaints: ['create', 'read', 'update'],
    party_members: ['read', 'update'],
    activities: ['create', 'read', 'update', 'delete'],
    events: ['create', 'read', 'update'],
    reports: ['create', 'read'],
    tasks: ['create', 'read', 'update'],
    schedule: ['create', 'read', 'update'],
    polls: ['read'],
  },
  
  // Women Wing Leader
  women_wing_leader: {
    complaints: ['create', 'read', 'update'],
    party_members: ['read', 'update'],
    activities: ['create', 'read', 'update', 'delete'],
    events: ['create', 'read', 'update'],
    reports: ['create', 'read'],
    tasks: ['create', 'read', 'update'],
    schedule: ['create', 'read', 'update'],
    polls: ['read'],
  },
  
  // Social Media Head
  social_media_head: {
    complaints: ['read'],
    party_members: ['read'],
    activities: ['create', 'read', 'update'],
    events: ['read', 'update'],
    reports: ['create', 'read'],
    tasks: ['read', 'update'],
    schedule: ['read'],
    polls: ['read'],
  },
  
  // Auditor - read-only
  auditor: {
    complaints: ['read'],
    party_members: ['read'],
    activities: ['read'],
    events: ['read'],
    reports: ['read'],
    tasks: ['read'],
    schedule: ['read'],
    analytics: ['read'],
    polls: ['read'],
  },
};
