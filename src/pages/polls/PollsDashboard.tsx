import { useState, useEffect } from 'react';
import { YStack, XStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { MockDataService } from '@/services/mock-data.service';
import type { Poll, PollStats } from '@/types/poll.types';

export const PollsDashboard = () => {
  const navigate = useNavigate();
  const { canCreate } = useAuth();
  const [polls, setPolls] = useState<Poll[]>([]);
  const [stats, setStats] = useState<PollStats | null>(null);
  const [filter, setFilter] = useState<'all' | 'active' | 'scheduled' | 'closed'>('all');

  useEffect(() => {
    const pollData = MockDataService.getPolls();
    const statsData = MockDataService.getPollStats();
    setPolls(pollData);
    setStats(statsData);
  }, []);

  const filteredPolls = filter === 'all' 
    ? polls 
    : polls.filter(p => p.status === filter);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '$green10';
      case 'scheduled': return '$blue10';
      case 'closed': return '$gray10';
      case 'draft': return '$orange10';
      case 'archived': return '$gray8';
      default: return '$gray10';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'yes_no': return 'Yes/No';
      case 'single_choice': return 'Single Choice';
      case 'multi_select': return 'Multi-Select';
      case 'weighted': return 'Weighted';
      default: return type;
    }
  };

  const getTimeRemaining = (endTime: string) => {
    const end = new Date(endTime);
    const now = new Date();
    const diff = end.getTime() - now.getTime();
    
    if (diff < 0) return 'Ended';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) return `${days}d ${hours}h remaining`;
    return `${hours}h remaining`;
  };

  return (
    <YStack gap="$4">
      {/* Header */}
      <Card elevation={2} padding="$4">
        <XStack justifyContent="space-between" alignItems="center" flexWrap="wrap" gap="$3">
          <YStack gap="$2">
            <H1>Polls & Voting</H1>
            <Paragraph color="$gray11">
              Participate in decision-making and view poll results
            </Paragraph>
          </YStack>
          {canCreate('polls') && (
            <Button size="$4" theme="blue" onPress={() => navigate('/polls/create')}>
              + Create Poll
            </Button>
          )}
        </XStack>
      </Card>

      {/* Stats Overview */}
      {stats && (
        <XStack gap="$3" flexWrap="wrap">
          <Card elevation={2} padding="$4" flex={1} minWidth={150}>
            <YStack gap="$2">
              <Paragraph fontSize="$3" color="$gray11">Total Polls</Paragraph>
              <Paragraph fontSize="$8" fontWeight="bold" color="$blue10">
                {stats.totalPolls}
              </Paragraph>
            </YStack>
          </Card>
          <Card elevation={2} padding="$4" flex={1} minWidth={150}>
            <YStack gap="$2">
              <Paragraph fontSize="$3" color="$gray11">Active Now</Paragraph>
              <Paragraph fontSize="$8" fontWeight="bold" color="$green10">
                {stats.activePolls}
              </Paragraph>
            </YStack>
          </Card>
          <Card elevation={2} padding="$4" flex={1} minWidth={150}>
            <YStack gap="$2">
              <Paragraph fontSize="$3" color="$gray11">Avg Participation</Paragraph>
              <Paragraph fontSize="$8" fontWeight="bold" color="$purple10">
                {stats.averageParticipation}%
              </Paragraph>
            </YStack>
          </Card>
          <Card elevation={2} padding="$4" flex={1} minWidth={150}>
            <YStack gap="$2">
              <Paragraph fontSize="$3" color="$gray11">Total Votes</Paragraph>
              <Paragraph fontSize="$8" fontWeight="bold" color="$orange10">
                {stats.totalVotesCast}
              </Paragraph>
            </YStack>
          </Card>
        </XStack>
      )}

      {/* Filters */}
      <Card elevation={2} padding="$4">
        <XStack gap="$3" flexWrap="wrap">
          <Button
            size="$3"
            theme={filter === 'all' ? 'blue' : undefined}
            onPress={() => setFilter('all')}
          >
            All Polls ({polls.length})
          </Button>
          <Button
            size="$3"
            theme={filter === 'active' ? 'blue' : undefined}
            onPress={() => setFilter('active')}
          >
            Active ({polls.filter(p => p.status === 'active').length})
          </Button>
          <Button
            size="$3"
            theme={filter === 'scheduled' ? 'blue' : undefined}
            onPress={() => setFilter('scheduled')}
          >
            Scheduled ({polls.filter(p => p.status === 'scheduled').length})
          </Button>
          <Button
            size="$3"
            theme={filter === 'closed' ? 'blue' : undefined}
            onPress={() => setFilter('closed')}
          >
            Closed ({polls.filter(p => p.status === 'closed').length})
          </Button>
        </XStack>
      </Card>

      {/* Polls List */}
      <YStack gap="$3">
        {filteredPolls.map(poll => (
          <Card
            key={poll.id}
            elevation={2}
            padding="$4"
            pressStyle={{ scale: 0.98 }}
            onPress={() => navigate(`/polls/${poll.id}`)}
          >
            <YStack gap="$3">
              <XStack justifyContent="space-between" alignItems="flex-start">
                <YStack gap="$2" flex={1}>
                  <XStack gap="$2" alignItems="center" flexWrap="wrap">
                    <Card backgroundColor={getStatusColor(poll.status)} padding="$2">
                      <Paragraph fontSize="$2" color="white" fontWeight="bold">
                        {poll.status.toUpperCase()}
                      </Paragraph>
                    </Card>
                    <Card backgroundColor="$blue8" padding="$2">
                      <Paragraph fontSize="$2" color="white">
                        {getTypeLabel(poll.type)}
                      </Paragraph>
                    </Card>
                    {poll.isDecisionPoll && (
                      <Card backgroundColor="$purple10" padding="$2">
                        <Paragraph fontSize="$2" color="white">
                          ⚡ DECISION
                        </Paragraph>
                      </Card>
                    )}
                  </XStack>
                  
                  <Paragraph fontSize="$6" fontWeight="bold">
                    {poll.title}
                  </Paragraph>
                  <Paragraph color="$gray11" numberOfLines={2}>
                    {poll.description}
                  </Paragraph>
                </YStack>
                
                {poll.status === 'active' && (
                  <YStack alignItems="flex-end" gap="$1">
                    <Paragraph fontSize="$3" color="$orange10" fontWeight="bold">
                      {getTimeRemaining(poll.endTime)}
                    </Paragraph>
                  </YStack>
                )}
              </XStack>

              {/* Participation Stats */}
              <Card backgroundColor="$gray2" padding="$3">
                <XStack justifyContent="space-between" alignItems="center" flexWrap="wrap" gap="$3">
                  <YStack gap="$1">
                    <Paragraph fontSize="$2" color="$gray11">Participation</Paragraph>
                    <Paragraph fontSize="$5" fontWeight="bold">
                      {poll.totalVotes} / {poll.totalEligibleVoters} voters
                    </Paragraph>
                  </YStack>
                  <YStack gap="$1" alignItems="flex-end">
                    <Paragraph fontSize="$2" color="$gray11">Rate</Paragraph>
                    <Paragraph fontSize="$5" fontWeight="bold" color="$blue10">
                      {poll.participationRate.toFixed(1)}%
                    </Paragraph>
                  </YStack>
                  {poll.winningOption && (
                    <YStack gap="$1" alignItems="flex-end">
                      <Paragraph fontSize="$2" color="$gray11">Leading</Paragraph>
                      <Paragraph fontSize="$4" fontWeight="bold" color="$green10">
                        {poll.options.find(o => o.id === poll.winningOption)?.text}
                      </Paragraph>
                    </YStack>
                  )}
                </XStack>
              </Card>

              <XStack gap="$4" flexWrap="wrap">
                <Paragraph fontSize="$3" color="$gray11">
                  📅 {new Date(poll.startTime).toLocaleDateString()} - {new Date(poll.endTime).toLocaleDateString()}
                </Paragraph>
                <Paragraph fontSize="$3" color="$gray11">
                  👤 By {poll.createdByName}
                </Paragraph>
                {poll.settings.isAnonymous && (
                  <Paragraph fontSize="$3" color="$gray11">
                    🔒 Anonymous
                  </Paragraph>
                )}
              </XStack>

              <XStack gap="$2">
                {poll.status === 'active' && (
                  <Button size="$3" theme="blue" onPress={() => navigate(`/polls/${poll.id}/vote`)}>
                    🗳️ Vote Now
                  </Button>
                )}
                <Button size="$3" onPress={() => navigate(`/polls/${poll.id}`)}>
                  View Details
                </Button>
                {poll.status === 'closed' && (
                  <Button size="$3" theme="green" onPress={() => navigate(`/polls/${poll.id}/results`)}>
                    📊 View Results
                  </Button>
                )}
              </XStack>
            </YStack>
          </Card>
        ))}
      </YStack>

      {filteredPolls.length === 0 && (
        <Card elevation={2} padding="$6">
          <YStack alignItems="center" gap="$2">
            <Paragraph fontSize="$6" color="$gray11">
              No polls found
            </Paragraph>
            <Paragraph color="$gray11">
              {filter === 'all' ? 'No polls available' : `No ${filter} polls`}
            </Paragraph>
          </YStack>
        </Card>
      )}
    </YStack>
  );
};
