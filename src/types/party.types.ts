export type MembershipStatus = 'active' | 'inactive' | 'suspended';

export type PoliticalRole = 
  | 'mp' 
  | 'secretary' 
  | 'joint_secretary' 
  | 'treasurer' 
  | 'vice_president'
  | 'president'
  | 'coordinator'
  | 'volunteer'
  | 'booth_agent'
  | 'ward_incharge'
  | 'social_media_head'
  | 'youth_wing_leader'
  | 'women_wing_leader'
  | 'general_member';

export interface PartyMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  area: string;
  ward?: string;
  booth?: string;
  membershipId: string;
  joinedDate: string;
  status: MembershipStatus;
  role: PoliticalRole;
  designation?: string;
  photo?: string;
  voterId?: string;
  aadharNumber?: string;
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other';
  occupation?: string;
  education?: string;
  socialMedia?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
  };
  participationScore: number;
  activities: ActivityLog[];
  kpis: MemberKPIs;
}

export interface ActivityLog {
  id: string;
  memberId: string;
  type: 'event' | 'campaign' | 'outreach' | 'meeting' | 'rally' | 'door_to_door' | 'social_media';
  title: string;
  description: string;
  date: string;
  location?: string;
  duration?: number; // in minutes
  attendees?: number;
  points: number;
  status: 'completed' | 'scheduled' | 'cancelled';
  notes?: string;
}

export interface MemberKPIs {
  totalActivities: number;
  eventsAttended: number;
  campaignsParticipated: number;
  outreachConducted: number;
  meetingsAttended: number;
  ralliesParticipated: number;
  doorToDoorVisits: number;
  socialMediaPosts: number;
  votersContacted: number;
  complaintsResolved: number;
  participationScore: number;
  attendanceRate: number; // percentage
  lastActivityDate: string;
  monthlyAverage: number;
  rank?: number;
  totalPoints: number;
}

export interface PerformanceMetrics {
  memberId: string;
  memberName: string;
  role: PoliticalRole;
  kpis: MemberKPIs;
  trend: 'up' | 'down' | 'stable';
  achievements: string[];
}

export interface PartyMemberFilters {
  status?: MembershipStatus;
  role?: PoliticalRole;
  area?: string;
  ward?: string;
  minScore?: number;
  maxScore?: number;
  joinedAfter?: string;
  joinedBefore?: string;
}
