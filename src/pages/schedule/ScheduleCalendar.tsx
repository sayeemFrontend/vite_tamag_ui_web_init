import { useState, useEffect } from 'react';
import { YStack, XStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, H2, Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';
import { useNavigate } from 'react-router-dom';
import { MockDataService } from '@/services/mock-data.service';
import type { ScheduleEvent } from '@/types/schedule.types';
import { useAuth } from '@/contexts/AuthContext';

export const ScheduleCalendar = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [events, setEvents] = useState<ScheduleEvent[]>([]);

  useEffect(() => {
    const data = MockDataService.getEvents();
    setEvents(data);
  }, []);

  const getEventTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      meeting: '$blue10',
      rally: '$red10',
      public_visit: '$green10',
      office_hours: '$purple10',
      campaign: '$orange10',
      other: '$gray10',
    };
    return colors[type] || '$gray10';
  };

  const canEdit = user?.role === 'mp' || user?.role === 'office_manager';

  return (
    <YStack gap="$4">
      <Card elevation={2} padding="$4">
        <XStack justifyContent="space-between" alignItems="center">
          <H1>Schedule & Events</H1>
          {canEdit && (
            <Button
              size="$4"
              theme="blue"
              onPress={() => navigate('/schedule/new')}
            >
              + New Event
            </Button>
          )}
        </XStack>
      </Card>

      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <H2>Upcoming Events</H2>
          {events.map((event) => (
            <Card
              key={event.id}
              elevation={1}
              padding="$4"
              pressStyle={{ scale: 0.98 }}
              onPress={() => navigate(`/schedule/${event.id}`)}
            >
              <YStack gap="$2">
                <XStack justifyContent="space-between" alignItems="center">
                  <Paragraph fontSize="$5" fontWeight="bold">
                    {event.title}
                  </Paragraph>
                  <Paragraph
                    fontSize="$3"
                    color={getEventTypeColor(event.type)}
                    fontWeight="bold"
                  >
                    {event.type.replace('_', ' ').toUpperCase()}
                  </Paragraph>
                </XStack>

                <Paragraph fontSize="$3" color="$gray11">
                  {event.description}
                </Paragraph>

                <XStack gap="$4" flexWrap="wrap">
                  <Paragraph fontSize="$3">
                    📅 {event.startTime.toLocaleDateString()}
                  </Paragraph>
                  <Paragraph fontSize="$3">
                    🕐 {event.startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - 
                    {event.endTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </Paragraph>
                  <Paragraph fontSize="$3">
                    📍 {event.location}
                  </Paragraph>
                </XStack>

                <Paragraph fontSize="$3">
                  <Paragraph fontWeight="bold">Organizer:</Paragraph> {event.organizer}
                </Paragraph>
              </YStack>
            </Card>
          ))}

          {events.length === 0 && (
            <Card backgroundColor="$gray2" padding="$6">
              <Paragraph textAlign="center" color="$gray11">
                No upcoming events scheduled
              </Paragraph>
            </Card>
          )}
        </YStack>
      </Card>

      {/* Tasks Section */}
      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <XStack justifyContent="space-between" alignItems="center">
            <H2>My Tasks</H2>
            <Button size="$3" onPress={() => navigate('/tasks')}>
              View All
            </Button>
          </XStack>
          
          <Card backgroundColor="$orange2" padding="$3">
            <YStack gap="$2">
              <Paragraph fontWeight="bold">Follow up on water supply complaint</Paragraph>
              <Paragraph fontSize="$3" color="$gray11">
                Due: Tomorrow
              </Paragraph>
              <Paragraph fontSize="$3" color="$orange10">
                Priority: High
              </Paragraph>
            </YStack>
          </Card>
        </YStack>
      </Card>
    </YStack>
  );
};
