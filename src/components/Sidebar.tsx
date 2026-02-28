import { YStack } from '@tamagui/stacks';
import { Button } from '@tamagui/button';
import { Separator } from '@tamagui/separator';
import { Paragraph } from '@tamagui/text';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

export const Sidebar = () => {
  const { user, canView } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  // Check if user can access party features
  const canAccessParty = canView('party_members') || canView('activities');
  const canAccessComplaints = canView('complaints');
  const canAccessSchedule = canView('schedule');
  const canAccessAnalytics = canView('analytics');
  const canAccessReports = canView('reports');

  return (
    <YStack
      width={250}
      backgroundColor="$gray2"
      padding="$4"
      gap="$2"
      borderRightWidth={1}
      borderRightColor="$gray6"
      flexShrink={0}
      overflowY="scroll"
    >
      <Paragraph fontSize="$5" fontWeight="bold" marginBottom="$2">
        Navigation
      </Paragraph>
      <Separator />

      <Button
        size="$3"
        onPress={() => navigate('/dashboard')}
        theme={isActive('/dashboard') ? 'active' : undefined}
      >
        📊 Dashboard
      </Button>

      {/* Complaints Section */}
      {canAccessComplaints && (
        <>
          <Separator marginVertical="$2" />
          <Paragraph fontSize="$4" fontWeight="bold">Complaints</Paragraph>
          
          <Button
            size="$3"
            onPress={() => navigate('/complaints')}
            theme={isActive('/complaints') ? 'active' : undefined}
          >
            📋 All Complaints
          </Button>

          {user?.role !== 'auditor' && (
            <Button
              size="$3"
              onPress={() => navigate('/complaints/new')}
              theme={isActive('/complaints/new') ? 'active' : undefined}
            >
            + New Complaint
            </Button>
          )}
        </>
      )}

      {/* Schedule & Tasks */}
      {canAccessSchedule && (
        <>
          <Separator marginVertical="$2" />
          <Paragraph fontSize="$4" fontWeight="bold">Schedule</Paragraph>
          
          <Button
            size="$3"
            onPress={() => navigate('/schedule')}
            theme={isActive('/schedule') ? 'active' : undefined}
          >
            📅 Calendar
          </Button>

          <Button
            size="$3"
            onPress={() => navigate('/tasks')}
            theme={isActive('/tasks') ? 'active' : undefined}
          >
            ✓ My Tasks
          </Button>
        </>
      )}

      {/* Party Management */}
      {canAccessParty && (
        <>
          <Separator marginVertical="$2" />
          <Paragraph fontSize="$4" fontWeight="bold">Party</Paragraph>
          
          {canView('party_members') && (
            <Button
              size="$3"
              onPress={() => navigate('/party-members')}
              theme={isActive('/party-members') ? 'active' : undefined}
            >
              👥 Members
            </Button>
          )}

          {canView('activities') && (
            <Button
              size="$3"
              onPress={() => navigate('/party-activities')}
              theme={isActive('/party-activities') ? 'active' : undefined}
            >
              🎯 Activities
            </Button>
          )}
        </>
      )}

      {/* Analytics & Reports */}
      {(canAccessAnalytics || canAccessReports) && (
        <>
          <Separator marginVertical="$2" />
          <Paragraph fontSize="$4" fontWeight="bold">Analytics</Paragraph>
          
          {canAccessAnalytics && (
            <Button
              size="$3"
              onPress={() => navigate('/analytics')}
              theme={isActive('/analytics') ? 'active' : undefined}
            >
              🤖 AI Analytics
            </Button>
          )}

          {canAccessReports && (
            <Button
              size="$3"
              onPress={() => navigate('/reports')}
              theme={isActive('/reports') ? 'active' : undefined}
            >
              📈 Reports
            </Button>
          )}
        </>
      )}

      {/* Polls & Voting */}
      {canView('polls') && (
        <>
          <Separator marginVertical="$2" />
          <Paragraph fontSize="$4" fontWeight="bold">Polls & Voting</Paragraph>
          
          <Button
            size="$3"
            onPress={() => navigate('/polls')}
            theme={isActive('/polls') ? 'active' : undefined}
          >
            🗳️ Polls
          </Button>
        </>
      )}

      {/* Auditor View */}
      {user?.role === 'auditor' && (
        <>
          <Separator marginVertical="$2" />
          <Paragraph fontSize="$4" fontWeight="bold">Audit</Paragraph>
          
          <Button
            size="$3"
            onPress={() => navigate('/audit-logs')}
            theme={isActive('/audit-logs') ? 'active' : undefined}
          >
            📜 Audit Logs
          </Button>
        </>
      )}
    </YStack>
  );
};
