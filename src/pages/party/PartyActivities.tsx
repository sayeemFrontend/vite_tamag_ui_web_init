import { useState, useEffect } from 'react';
import { YStack, XStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';
import { useAuth } from '@/contexts/AuthContext';

interface Activity {
  id: string;
  title: string;
  type: 'campaign' | 'meeting' | 'outreach' | 'event' | 'rally';
  description: string;
  date: string;
  location: string;
  participants: number;
  status: 'planned' | 'ongoing' | 'completed';
  organizer: string;
}

export const PartyActivities = () => {
  const { user } = useAuth();
  const [activities, setActivities] = useState<Activity[]>([]);
  const [filter, setFilter] = useState<'all' | 'planned' | 'ongoing' | 'completed'>('all');

  useEffect(() => {
    // Mock data
    const mockActivities: Activity[] = [
      {
        id: 'A001',
        title: 'Community Outreach Program',
        type: 'outreach',
        description: 'Door-to-door campaign in Sector 15 to understand citizen concerns',
        date: '2026-03-05',
        location: 'Sector 15',
        participants: 25,
        status: 'planned',
        organizer: 'Party Coordinator'
      },
      {
        id: 'A002',
        title: 'Youth Wing Meeting',
        type: 'meeting',
        description: 'Monthly meeting with youth wing members to discuss upcoming initiatives',
        date: '2026-03-01',
        location: 'Party Office',
        participants: 45,
        status: 'ongoing',
        organizer: 'Youth Wing Leader'
      },
      {
        id: 'A003',
        title: 'Health Awareness Campaign',
        type: 'campaign',
        description: 'Free health checkup camp and awareness drive',
        date: '2026-02-20',
        location: 'Community Center, Sector 8',
        participants: 150,
        status: 'completed',
        organizer: 'Health Committee'
      },
      {
        id: 'A004',
        title: 'Public Rally',
        type: 'rally',
        description: 'Rally for infrastructure development in the constituency',
        date: '2026-03-15',
        location: 'City Square',
        participants: 500,
        status: 'planned',
        organizer: 'MP Office'
      }
    ];
    setActivities(mockActivities);
  }, []);

  const filteredActivities = filter === 'all' 
    ? activities 
    : activities.filter(a => a.status === filter);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'campaign': return '$blue10';
      case 'meeting': return '$purple10';
      case 'outreach': return '$green10';
      case 'event': return '$orange10';
      case 'rally': return '$red10';
      default: return '$gray10';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return '$green10';
      case 'ongoing': return '$orange10';
      case 'planned': return '$blue10';
      default: return '$gray10';
    }
  };

  return (
    <YStack gap="$4">
      <Card elevation={2} padding="$4">
        <XStack justifyContent="space-between" alignItems="center">
          <YStack gap="$2">
            <H1>Party Activities</H1>
            <Paragraph color="$gray11">
              Manage campaigns, events, and outreach programs
            </Paragraph>
          </YStack>
          {(user?.role === 'mp' || user?.role === 'party_coordinator') && (
            <Button size="$4" theme="blue">
              + New Activity
            </Button>
          )}
        </XStack>
      </Card>

      {/* Filters */}
      <Card elevation={2} padding="$4">
        <XStack gap="$3" flexWrap="wrap">
          <Button
            size="$3"
            theme={filter === 'all' ? 'blue' : undefined}
            onPress={() => setFilter('all')}
          >
            All ({activities.length})
          </Button>
          <Button
            size="$3"
            theme={filter === 'planned' ? 'blue' : undefined}
            onPress={() => setFilter('planned')}
          >
            Planned ({activities.filter(a => a.status === 'planned').length})
          </Button>
          <Button
            size="$3"
            theme={filter === 'ongoing' ? 'blue' : undefined}
            onPress={() => setFilter('ongoing')}
          >
            Ongoing ({activities.filter(a => a.status === 'ongoing').length})
          </Button>
          <Button
            size="$3"
            theme={filter === 'completed' ? 'blue' : undefined}
            onPress={() => setFilter('completed')}
          >
            Completed ({activities.filter(a => a.status === 'completed').length})
          </Button>
        </XStack>
      </Card>

      {/* Activity Stats */}
      <XStack gap="$3" flexWrap="wrap">
        <Card elevation={2} padding="$4" flex={1} minWidth={200}>
          <YStack gap="$2">
            <Paragraph fontSize="$3" color="$gray11">Total Activities</Paragraph>
            <Paragraph fontSize="$8" fontWeight="bold" color="$blue10">
              {activities.length}
            </Paragraph>
          </YStack>
        </Card>

        <Card elevation={2} padding="$4" flex={1} minWidth={200}>
          <YStack gap="$2">
            <Paragraph fontSize="$3" color="$gray11">Total Participants</Paragraph>
            <Paragraph fontSize="$8" fontWeight="bold" color="$green10">
              {activities.reduce((sum, a) => sum + a.participants, 0)}
            </Paragraph>
          </YStack>
        </Card>

        <Card elevation={2} padding="$4" flex={1} minWidth={200}>
          <YStack gap="$2">
            <Paragraph fontSize="$3" color="$gray11">This Month</Paragraph>
            <Paragraph fontSize="$8" fontWeight="bold" color="$purple10">
              {activities.filter(a => new Date(a.date).getMonth() === 2).length}
            </Paragraph>
          </YStack>
        </Card>
      </XStack>

      {/* Activity List */}
      <YStack gap="$3">
        {filteredActivities.map(activity => (
          <Card key={activity.id} elevation={2} padding="$4">
            <YStack gap="$3">
              <XStack justifyContent="space-between" alignItems="flex-start">
                <YStack gap="$2" flex={1}>
                  <XStack gap="$2" alignItems="center">
                    <Card backgroundColor={getTypeColor(activity.type)} padding="$2">
                      <Paragraph fontSize="$2" color="white">
                        {activity.type.toUpperCase()}
                      </Paragraph>
                    </Card>
                    <Card backgroundColor={getStatusColor(activity.status)} padding="$2">
                      <Paragraph fontSize="$2" color="white">
                        {activity.status.toUpperCase()}
                      </Paragraph>
                    </Card>
                  </XStack>
                  
                  <Paragraph fontSize="$6" fontWeight="bold">
                    {activity.title}
                  </Paragraph>
                  <Paragraph color="$gray11">{activity.description}</Paragraph>
                </YStack>
              </XStack>

              <XStack gap="$4" flexWrap="wrap">
                <Paragraph fontSize="$3" color="$gray11">
                  📅 {new Date(activity.date).toLocaleDateString()}
                </Paragraph>
                <Paragraph fontSize="$3" color="$gray11">
                  📍 {activity.location}
                </Paragraph>
                <Paragraph fontSize="$3" color="$gray11">
                  👥 {activity.participants} participants
                </Paragraph>
                <Paragraph fontSize="$3" color="$gray11">
                  👤 {activity.organizer}
                </Paragraph>
              </XStack>

              <XStack gap="$2">
                <Button size="$3" theme="blue">
                  View Details
                </Button>
                {activity.status !== 'completed' && (user?.role === 'mp' || user?.role === 'party_coordinator') && (
                  <>
                    <Button size="$3">Edit</Button>
                    <Button size="$3">Manage Participants</Button>
                  </>
                )}
                {activity.status === 'completed' && (
                  <Button size="$3" theme="green">
                    View Report
                  </Button>
                )}
              </XStack>
            </YStack>
          </Card>
        ))}
      </YStack>

      {filteredActivities.length === 0 && (
        <Card elevation={2} padding="$6">
          <YStack alignItems="center" gap="$2">
            <Paragraph fontSize="$6" color="$gray11">
              No activities found
            </Paragraph>
            <Paragraph color="$gray11">
              {filter === 'all' ? 'No activities scheduled' : `No ${filter} activities`}
            </Paragraph>
          </YStack>
        </Card>
      )}
    </YStack>
  );
};
