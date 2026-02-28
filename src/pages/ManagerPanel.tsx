import { useState } from 'react';
import { YStack, XStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, H2, Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';
import { useNavigate } from 'react-router-dom';

export const ManagerPanel = () => {
  const navigate = useNavigate();
  const [stats] = useState({
    activeStaff: 12,
    pendingApprovals: 5,
    todayEvents: 3,
    overdueComplaints: 8
  });

  return (
    <YStack gap="$4">
      <Card elevation={2} padding="$4">
        <YStack gap="$2">
          <H1>Manager Dashboard</H1>
          <Paragraph color="$gray11">
            Operations and staff management overview
          </Paragraph>
        </YStack>
      </Card>

      {/* Quick Stats */}
      <XStack gap="$3" flexWrap="wrap">
        <Card elevation={2} padding="$4" flex={1} minWidth={200}>
          <YStack gap="$2">
            <Paragraph fontSize="$3" color="$gray11">Active Staff</Paragraph>
            <Paragraph fontSize="$8" fontWeight="bold" color="$blue10">
              {stats.activeStaff}
            </Paragraph>
          </YStack>
        </Card>

        <Card elevation={2} padding="$4" flex={1} minWidth={200}>
          <YStack gap="$2">
            <Paragraph fontSize="$3" color="$gray11">Pending Approvals</Paragraph>
            <Paragraph fontSize="$8" fontWeight="bold" color="$orange10">
              {stats.pendingApprovals}
            </Paragraph>
          </YStack>
        </Card>

        <Card elevation={2} padding="$4" flex={1} minWidth={200}>
          <YStack gap="$2">
            <Paragraph fontSize="$3" color="$gray11">Today's Events</Paragraph>
            <Paragraph fontSize="$8" fontWeight="bold" color="$green10">
              {stats.todayEvents}
            </Paragraph>
          </YStack>
        </Card>

        <Card elevation={2} padding="$4" flex={1} minWidth={200}>
          <YStack gap="$2">
            <Paragraph fontSize="$3" color="$gray11">Overdue Complaints</Paragraph>
            <Paragraph fontSize="$8" fontWeight="bold" color="$red10">
              {stats.overdueComplaints}
            </Paragraph>
          </YStack>
        </Card>
      </XStack>

      {/* Quick Actions */}
      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <H2>Quick Actions</H2>
          <XStack gap="$3" flexWrap="wrap">
            <Button size="$4" theme="blue" onPress={() => navigate('/schedule')}>
              📅 Manage Schedule
            </Button>
            <Button size="$4" onPress={() => navigate('/complaints')}>
              📋 Review Complaints
            </Button>
            <Button size="$4" theme="green" onPress={() => navigate('/analytics')}>
              📊 View Analytics
            </Button>
            <Button size="$4" theme="purple" onPress={() => navigate('/reports')}>
              📈 Generate Reports
            </Button>
          </XStack>
        </YStack>
      </Card>

      {/* Staff Overview */}
      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <H2>Staff Performance</H2>
          <YStack gap="$2">
            <Card backgroundColor="$gray2" padding="$3">
              <XStack justifyContent="space-between" alignItems="center">
                <YStack gap="$1">
                  <Paragraph fontWeight="bold">John Doe</Paragraph>
                  <Paragraph fontSize="$3" color="$gray11">15 complaints resolved this week</Paragraph>
                </YStack>
                <Paragraph fontSize="$6" color="$green10">⭐ 95%</Paragraph>
              </XStack>
            </Card>
            <Card backgroundColor="$gray2" padding="$3">
              <XStack justifyContent="space-between" alignItems="center">
                <YStack gap="$1">
                  <Paragraph fontWeight="bold">Jane Smith</Paragraph>
                  <Paragraph fontSize="$3" color="$gray11">12 complaints resolved this week</Paragraph>
                </YStack>
                <Paragraph fontSize="$6" color="$green10">⭐ 92%</Paragraph>
              </XStack>
            </Card>
          </YStack>
        </YStack>
      </Card>

      {/* Pending Approvals */}
      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <H2>Pending Approvals</H2>
          <Card backgroundColor="$orange2" padding="$3">
            <YStack gap="$2">
              <Paragraph fontWeight="bold">Leave Request - John Doe</Paragraph>
              <Paragraph fontSize="$3" color="$gray11">Requested: March 10-12, 2026</Paragraph>
              <XStack gap="$2">
                <Button size="$3" theme="green">Approve</Button>
                <Button size="$3" theme="red">Reject</Button>
              </XStack>
            </YStack>
          </Card>
        </YStack>
      </Card>
    </YStack>
  );
};
