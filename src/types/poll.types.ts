import type { UserRole } from './auth.types';

export type PollType = 
  | 'single_choice' 
  | 'multi_select' 
  | 'weighted' 
  | 'yes_no';

export type PollStatus = 
  | 'draft' 
  | 'scheduled' 
  | 'active' 
  | 'closed' 
  | 'archived';

export type VotingVisibility = 'anonymous' | 'visible';

export type DecisionThreshold = 
  | 'simple_majority' // >50%
  | 'supermajority' // >66%
  | 'unanimous' // 100%
  | 'custom'; // custom percentage

export interface PollOption {
  id: string;
  text: string;
  order: number;
  votes?: number; // Only visible after voting or in results
}

export interface VoterEligibility {
  roles?: UserRole[];
  departments?: string[];
  areas?: string[];
  wards?: string[];
  customUserIds?: string[];
  partyMemberIds?: string[];
}

export interface PollSettings {
  isAnonymous: boolean;
  allowVoteChange: boolean;
  showLiveResults: boolean;
  requireQuorum: boolean;
  quorumPercentage?: number; // Minimum % of eligible voters
  decisionThreshold: DecisionThreshold;
  customThresholdPercentage?: number;
  isWeighted: boolean;
  weightByRole?: boolean;
}

export interface DecisionAction {
  type: 'create_task' | 'update_status' | 'send_notification' | 'custom';
  config: {
    taskTitle?: string;
    taskDescription?: string;
    assignTo?: string[];
    statusUpdate?: string;
    notificationMessage?: string;
    customAction?: string;
  };
}

export interface Poll {
  id: string;
  title: string;
  description: string;
  type: PollType;
  status: PollStatus;
  createdBy: string;
  createdByName: string;
  createdAt: string;
  startTime: string;
  endTime: string;
  options: PollOption[];
  eligibility: VoterEligibility;
  settings: PollSettings;
  isDecisionPoll: boolean;
  decisionActions?: DecisionAction[];
  
  // Statistics
  totalEligibleVoters: number;
  totalVotes: number;
  participationRate: number;
  
  // Results
  results?: PollResults;
  winningOption?: string;
  isQuorumMet?: boolean;
  isThresholdMet?: boolean;
  
  // Audit
  closedAt?: string;
  closedBy?: string;
  archivedAt?: string;
}

export interface Vote {
  id: string;
  pollId: string;
  userId: string;
  userName?: string; // Only if not anonymous
  selectedOptions: string[]; // Option IDs
  weight?: number; // For weighted voting
  votedAt: string;
  ipAddress?: string;
}

export interface PollResults {
  pollId: string;
  totalVotes: number;
  participationRate: number;
  optionResults: {
    optionId: string;
    optionText: string;
    votes: number;
    percentage: number;
    weightedVotes?: number;
  }[];
  voterBreakdown?: {
    byRole: Record<string, number>;
    byArea: Record<string, number>;
    byDepartment: Record<string, number>;
  };
  timeline: {
    timestamp: string;
    votes: number;
  }[];
  voters?: {
    userId: string;
    userName: string;
    votedAt: string;
    choice?: string; // Only if visible voting
  }[];
}

export interface PollFilters {
  status?: PollStatus;
  type?: PollType;
  createdBy?: string;
  isDecisionPoll?: boolean;
  startDate?: string;
  endDate?: string;
}

export interface CreatePollRequest {
  title: string;
  description: string;
  type: PollType;
  options: Omit<PollOption, 'id' | 'votes'>[];
  eligibility: VoterEligibility;
  settings: PollSettings;
  startTime: string;
  endTime: string;
  isDecisionPoll: boolean;
  decisionActions?: DecisionAction[];
}

export interface VoteRequest {
  pollId: string;
  selectedOptions: string[];
}

export interface PollStats {
  totalPolls: number;
  activePolls: number;
  scheduledPolls: number;
  closedPolls: number;
  averageParticipation: number;
  totalVotesCast: number;
  decisionsImplemented: number;
}
