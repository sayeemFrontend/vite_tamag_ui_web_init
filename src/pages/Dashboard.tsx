import { useEffect, useState } from 'react';
import { YStack, XStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, H2, Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { MockDataService } from '@/services/mock-data.service';
import type { ComplaintStats } from '@/types/complaint.types';

export const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<ComplaintStats | null>(null);

  useEffect(() => {
    const data = MockDataService.getComplaintStats();
    setStats(data);
  }, []);

  const StatCard = ({ title, value, color, onClick }: any) => (
    <Card
      elevation={2}
      padding="$4"
      flex={1}
      minWidth={200}
      pressStyle={{ scale: 0.98 }}
      onPress={onClick}
    >
      <YStack gap="$2">
        <Paragraph fontSize="$3" color="$gray11">{title}</Paragraph>
        <Paragraph fontSize="$8" fontWeight="bold" color={color}>
          {value}
        </Paragraph>
      </YStack>
    </Card>
  );

  return (
    <YStack gap="$4">
      <Card elevation={2} padding="$4">
        <YStack gap="$2">
          <H1>Dashboard</H1>
          <Paragraph fontSize="$5">
            Welcome back, {user?.name}!
          </Paragraph>
          <Paragraph color="$gray11">
            Role: {user?.role?.replace('_', ' ').toUpperCase()}
          </Paragraph>
        </YStack>
      </Card>

      {/* Quick Actions */}
      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <H2>Quick Actions</H2>
          <XStack gap="$3" flexWrap="wrap">
            {user?.role !== 'auditor' && (
              <Button
                size="$4"
                theme="blue"
                onPress={() => navigate('/complaints/new')}
              >
                + New Complaint
              </Button>
            )}
            <Button
              size="$4"
              onPress={() => navigate('/complaints')}
            >
              View All Complaints
            </Button>
            {(user?.role === 'mp' || user?.role === 'office_manager') && (
              <>
                <Button
                  size="$4"
                  theme="green"
                  onPress={() => navigate('/schedule')}
                >
                  Schedule
                </Button>
                <Button
                  size="$4"
                  theme="purple"
                  onPress={() => navigate('/analytics')}
                >
                  AI Analytics
                </Button>
              </>
            )}
          </XStack>
        </YStack>
      </Card>

      {/* Complaint Statistics */}
      {stats && (
        <>
          <Card elevation={2} padding="$4">
            <H2 marginBottom="$3">Complaint Overview</H2>
            <XStack gap="$3" flexWrap="wrap">
              <StatCard
                title="Total Complaints"
                value={stats.total}
                color="$blue10"
                onClick={() => navigate('/complaints')}
              />
              <StatCard
                title="Submitted"
                value={stats.submitted}
                color="$purple10"
                onClick={() => navigate('/complaints?status=submitted')}
              />
              <StatCard
                title="In Progress"
                value={stats.inProgress}
                color="$orange10"
                onClick={() => navigate('/complaints?status=in_progress')}
              />
              <StatCard
                title="Resolved"
                value={stats.resolved}
                color="$green10"
                onClick={() => navigate('/complaints?status=resolved')}
              />
            </XStack>
          </Card>

          <XStack gap="$3" flexWrap="wrap">
            <Card elevation={2} padding="$4" flex={1} minWidth={250}>
              <YStack gap="$2">
                <Paragraph fontSize="$3" color="$gray11">Overdue Complaints</Paragraph>
                <Paragraph fontSize="$8" fontWeight="bold" color="$red10">
                  {stats.overdue}
                </Paragraph>
                <Button
                  size="$3"
                  theme="red"
                  marginTop="$2"
                  onPress={() => navigate('/complaints?overdue=true')}
                >
                  View Overdue
                </Button>
              </YStack>
            </Card>

            <Card elevation={2} padding="$4" flex={1} minWidth={250}>
              <YStack gap="$2">
                <Paragraph fontSize="$3" color="$gray11">Avg Resolution Time</Paragraph>
                <Paragraph fontSize="$8" fontWeight="bold" color="$blue10">
                  {stats.avgResolutionTime} days
                </Paragraph>
              </YStack>
            </Card>
          </XStack>
        </>
      )}

      {/* Recent Activity */}
      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <H2>Recent Activity</H2>
          <Card backgroundColor="$gray2" padding="$3">
            <YStack gap="$1">
              <Paragraph fontWeight="bold">New complaint submitted</Paragraph>
              <Paragraph fontSize="$3" color="$gray11">
                Water supply issue in Sector 12 - 6 hours ago
              </Paragraph>
            </YStack>
          </Card>
          <Card backgroundColor="$gray2" padding="$3">
            <YStack gap="$1">
              <Paragraph fontWeight="bold">Complaint resolved</Paragraph>
              <Paragraph fontSize="$3" color="$gray11">
                Garbage collection issue in Sector 3 - 1 day ago
              </Paragraph>
            </YStack>
          </Card>
          <Card backgroundColor="$gray2" padding="$3">
            <YStack gap="$1">
              <Paragraph fontWeight="bold">SLA breach alert</Paragraph>
              <Paragraph fontSize="$3" color="$red10">
                Complaint C003 exceeded deadline - 1 day ago
              </Paragraph>
            </YStack>
          </Card>
        </YStack>
      </Card>

      {/* Role-specific sections */}
      {user?.role === 'mp' && (
        <Card elevation={2} padding="$4" backgroundColor="$blue2">
          <YStack gap="$3">
            <H2>MP Dashboard</H2>
            <Paragraph>
              You have full access to all features including analytics, approvals, and system settings.
            </Paragraph>
            <XStack gap="$3">
              <Button theme="blue" onPress={() => navigate('/analytics')}>
                View AI Analytics
              </Button>
              <Button onPress={() => navigate('/reports')}>
                Generate Reports
              </Button>
            </XStack>
          </YStack>
        </Card>
      )}

      {user?.role === 'party_coordinator' && (
        <Card elevation={2} padding="$4" backgroundColor="$purple2">
          <YStack gap="$3">
            <H2>Party Coordinator Dashboard</H2>
            <Paragraph>
              Manage party members, track activities, and monitor performance.
            </Paragraph>
            <Button theme="purple" onPress={() => navigate('/party-members')}>
              Manage Party Members
            </Button>
          </YStack>
        </Card>
      )}
    </YStack>
  );
};
