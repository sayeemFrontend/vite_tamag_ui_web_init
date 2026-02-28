import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Layout } from '@/components/Layout';
import { Login } from '@/pages/Login';
import { Dashboard } from '@/pages/Dashboard';
import { Profile } from '@/pages/Profile';
import { EditProfile } from '@/pages/EditProfile';
import { ChangePassword } from '@/pages/ChangePassword';
import { Unauthorized } from '@/pages/Unauthorized';
import { NotFound } from '@/pages/NotFound';

// Complaints
import { ComplaintList } from '@/pages/complaints/ComplaintList';
import { ComplaintDetail } from '@/pages/complaints/ComplaintDetail';
import { CreateComplaint } from '@/pages/complaints/CreateComplaint';

// Schedule
import { ScheduleCalendar } from '@/pages/schedule/ScheduleCalendar';

// Party
import { PartyMembers } from '@/pages/party/PartyMembers';
import { PartyActivities } from '@/pages/party/PartyActivities';
import { PartyMemberDetail } from '@/pages/party/PartyMemberDetail';

// Analytics
import { AIAnalytics } from '@/pages/analytics/AIAnalytics';

// User
import { UserTasks } from '@/pages/user/UserTasks';
import { UserReports } from '@/pages/user/UserReports';

// Audit
import { AuditLogs } from '@/pages/audit/AuditLogs';

// Reports
import { Reports } from '@/pages/Reports';

// Polls
import { PollsDashboard } from '@/pages/polls/PollsDashboard';
import { PollDetail } from '@/pages/polls/PollDetail';
import { VotePoll } from '@/pages/polls/VotePoll';
import { CreatePoll } from '@/pages/polls/CreatePoll';

// Admin & Manager
import { AdminPanel } from '@/pages/AdminPanel';
import { ManagerPanel } from '@/pages/ManagerPanel';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/unauthorized" element={<Unauthorized />} />
      
      {/* Dashboard */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRoles={['mp', 'office_manager', 'staff_member', 'party_coordinator', 'auditor', 'secretary', 'joint_secretary', 'treasurer', 'ward_incharge', 'booth_agent', 'volunteer', 'youth_wing_leader', 'women_wing_leader', 'social_media_head']}>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      {/* Profile */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute allowedRoles={['mp', 'office_manager', 'staff_member', 'party_coordinator', 'auditor', 'secretary', 'joint_secretary', 'treasurer', 'ward_incharge', 'booth_agent', 'volunteer', 'youth_wing_leader', 'women_wing_leader', 'social_media_head']}>
            <Layout>
              <Profile />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/edit-profile"
        element={
          <ProtectedRoute allowedRoles={['mp', 'office_manager', 'staff_member', 'party_coordinator', 'auditor', 'secretary', 'joint_secretary', 'treasurer', 'ward_incharge', 'booth_agent', 'volunteer', 'youth_wing_leader', 'women_wing_leader', 'social_media_head']}>
            <Layout>
              <EditProfile />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/change-password"
        element={
          <ProtectedRoute allowedRoles={['mp', 'office_manager', 'staff_member', 'party_coordinator', 'auditor', 'secretary', 'joint_secretary', 'treasurer', 'ward_incharge', 'booth_agent', 'volunteer', 'youth_wing_leader', 'women_wing_leader', 'social_media_head']}>
            <Layout>
              <ChangePassword />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      {/* Complaints */}
      <Route
        path="/complaints"
        element={
          <ProtectedRoute allowedRoles={['mp', 'office_manager', 'staff_member', 'auditor', 'secretary', 'joint_secretary', 'ward_incharge', 'booth_agent', 'volunteer', 'youth_wing_leader', 'women_wing_leader']}>
            <Layout>
              <ComplaintList />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/complaints/new"
        element={
          <ProtectedRoute allowedRoles={['mp', 'office_manager', 'staff_member', 'secretary', 'joint_secretary', 'ward_incharge', 'booth_agent', 'volunteer', 'youth_wing_leader', 'women_wing_leader']}>
            <Layout>
              <CreateComplaint />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/complaints/:id"
        element={
          <ProtectedRoute allowedRoles={['mp', 'office_manager', 'staff_member', 'auditor', 'secretary', 'joint_secretary', 'ward_incharge', 'booth_agent', 'volunteer', 'youth_wing_leader', 'women_wing_leader']}>
            <Layout>
              <ComplaintDetail />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      {/* Schedule */}
      <Route
        path="/schedule"
        element={
          <ProtectedRoute allowedRoles={['mp', 'office_manager', 'staff_member', 'party_coordinator', 'secretary', 'joint_secretary', 'ward_incharge', 'youth_wing_leader', 'women_wing_leader']}>
            <Layout>
              <ScheduleCalendar />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      {/* Party Management */}
      <Route
        path="/party-members"
        element={
          <ProtectedRoute allowedRoles={['mp', 'party_coordinator', 'secretary', 'joint_secretary', 'ward_incharge', 'youth_wing_leader', 'women_wing_leader']}>
            <Layout>
              <PartyMembers />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/party-members/:id"
        element={
          <ProtectedRoute allowedRoles={['mp', 'party_coordinator', 'secretary', 'joint_secretary', 'ward_incharge', 'youth_wing_leader', 'women_wing_leader']}>
            <Layout>
              <PartyMemberDetail />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/party-activities"
        element={
          <ProtectedRoute allowedRoles={['mp', 'party_coordinator', 'secretary', 'joint_secretary', 'ward_incharge', 'booth_agent', 'volunteer', 'youth_wing_leader', 'women_wing_leader', 'social_media_head']}>
            <Layout>
              <PartyActivities />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      {/* Tasks */}
      <Route
        path="/tasks"
        element={
          <ProtectedRoute allowedRoles={['mp', 'office_manager', 'staff_member', 'party_coordinator', 'secretary', 'joint_secretary', 'treasurer', 'ward_incharge', 'booth_agent', 'volunteer', 'youth_wing_leader', 'women_wing_leader', 'social_media_head']}>
            <Layout>
              <UserTasks />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      {/* Analytics */}
      <Route
        path="/analytics"
        element={
          <ProtectedRoute allowedRoles={['mp', 'office_manager']}>
            <Layout>
              <AIAnalytics />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      {/* Reports */}
      <Route
        path="/reports"
        element={
          <ProtectedRoute allowedRoles={['mp', 'office_manager', 'auditor']}>
            <Layout>
              <Reports />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/user-reports"
        element={
          <ProtectedRoute allowedRoles={['mp', 'office_manager', 'staff_member', 'party_coordinator']}>
            <Layout>
              <UserReports />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      {/* Polls & Voting */}
      <Route
        path="/polls"
        element={
          <ProtectedRoute allowedRoles={['mp', 'office_manager', 'staff_member', 'party_coordinator', 'auditor', 'secretary', 'joint_secretary', 'treasurer', 'ward_incharge', 'booth_agent', 'volunteer', 'youth_wing_leader', 'women_wing_leader', 'social_media_head']}>
            <Layout>
              <PollsDashboard />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/polls/create"
        element={
          <ProtectedRoute allowedRoles={['mp', 'office_manager', 'party_coordinator', 'secretary']}>
            <Layout>
              <CreatePoll />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/polls/:id"
        element={
          <ProtectedRoute allowedRoles={['mp', 'office_manager', 'staff_member', 'party_coordinator', 'auditor', 'secretary', 'joint_secretary', 'treasurer', 'ward_incharge', 'booth_agent', 'volunteer', 'youth_wing_leader', 'women_wing_leader', 'social_media_head']}>
            <Layout>
              <PollDetail />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/polls/:id/vote"
        element={
          <ProtectedRoute allowedRoles={['mp', 'office_manager', 'staff_member', 'party_coordinator', 'secretary', 'joint_secretary', 'treasurer', 'ward_incharge', 'booth_agent', 'volunteer', 'youth_wing_leader', 'women_wing_leader', 'social_media_head']}>
            <Layout>
              <VotePoll />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      {/* Audit Logs */}
      <Route
        path="/audit-logs"
        element={
          <ProtectedRoute allowedRoles={['auditor', 'mp']}>
            <Layout>
              <AuditLogs />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      {/* Admin Panel */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['mp']}>
            <Layout>
              <AdminPanel />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      {/* Manager Panel */}
      <Route
        path="/manager"
        element={
          <ProtectedRoute allowedRoles={['office_manager', 'mp']}>
            <Layout>
              <ManagerPanel />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};
