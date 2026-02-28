import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { YStack, XStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, H2, Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';
import { Progress } from '@tamagui/progress';
import { useAuth } from '@/contexts/AuthContext';
import { MockDataService } from '@/services/mock-data.service';
import type { Poll } from '@/types/poll.types';

export const PollDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { canEdit, canDelete } = useAuth();
  const [poll, setPoll] = useState<Poll | null>(null);
  const [hasVoted, setHasVoted] = useState(false);

  useEffect(() => {
    const polls = MockDataService.getPolls();
    const found = polls.find(p => p.id === id);
    if (found) {
      setPoll(found);
      // Check if user has voted (mock)
      setHasVoted(found.status === 'closed' || Math.random() > 0.5);
    }
  }, [id]);

  if (!poll) {
    return (
      <Card elevation={2} padding="$6">
        <Paragraph>Poll not found</Paragraph>
        <Button onPress={() => navigate('/polls')}>Back to Polls</Button>
      </Card>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '$green10';
      case 'scheduled': return '$blue10';
      case 'closed': return '$gray10';
      default: return '$gray10';
    }
  };

  const getTimeRemaining = () => {
    const end = new Date(poll.endTime);
    const now = new Date();
    const diff = end.getTime() - now.getTime();
    
    if (diff < 0) return 'Poll has ended';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (days > 0) return `${days} days, ${hours} hours remaining`;
    if (hours > 0) return `${hours} hours, ${minutes} minutes remaining`;
    return `${minutes} minutes remaining`;
  };

  return (
    <YStack gap="$4">
      {/* Header */}
      <Card elevation={2} padding="$4">
        <XStack justifyContent="space-between" alignItems="center" flexWrap="wrap" gap="$3">
          <YStack gap="$2">
            <XStack gap="$2" alignItems="center">
              <Button size="$3" onPress={() => navigate('/polls')}>
                ← Back
              </Button>
              <H1>Poll Details</H1>
            </XStack>
          </YStack>
          <XStack gap="$2">
            {poll.status === 'active' && !hasVoted && (
              <Button size="$4" theme="blue" onPress={() => navigate(`/polls/${poll.id}/vote`)}>
                🗳️ Vote Now
              </Button>
            )}
            {canEdit('polls', poll.createdBy) && poll.status === 'draft' && (
              <Button size="$4" onPress={() => navigate(`/polls/${poll.id}/edit`)}>
                Edit Poll
              </Button>
            )}
            {canDelete('polls', poll.createdBy) && poll.status !== 'closed' && (
              <Button size="$4" theme="red">
                Close Poll
              </Button>
            )}
          </XStack>
        </XStack>
      </Card>

      {/* Status Banner */}
      <Card elevation={2} padding="$4" backgroundColor={poll.status === 'active' ? '$green2' : '$gray2'}>
        <XStack justifyContent="space-between" alignItems="center" flexWrap="wrap" gap="$3">
          <YStack gap="$1">
            <XStack gap="$2" alignItems="center">
              <Card backgroundColor={getStatusColor(poll.status)} padding="$2">
                <Paragraph fontSize="$3" color="white" fontWeight="bold">
                  {poll.status.toUpperCase()}
                </Paragraph>
              </Card>
              {poll.isDecisionPoll && (
                <Card backgroundColor="$purple10" padding="$2">
                  <Paragraph fontSize="$3" color="white" fontWeight="bold">
                    ⚡ DECISION POLL
                  </Paragraph>
                </Card>
              )}
            </XStack>
            {poll.status === 'active' && (
              <Paragraph fontSize="$5" fontWeight="bold" color="$orange10">
                ⏱️ {getTimeRemaining()}
              </Paragraph>
            )}
          </YStack>
          {hasVoted && poll.status === 'active' && (
            <Card backgroundColor="$green10" padding="$3">
              <Paragraph color="white" fontWeight="bold">
                ✓ You have voted
              </Paragraph>
            </Card>
          )}
        </XStack>
      </Card>

      {/* Poll Information */}
      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <H2>{poll.title}</H2>
          <Paragraph fontSize="$4" color="$gray11">
            {poll.description}
          </Paragraph>
          
          <XStack gap="$4" flexWrap="wrap">
            <Paragraph fontSize="$3" color="$gray11">
              📅 Start: {new Date(poll.startTime).toLocaleString()}
            </Paragraph>
            <Paragraph fontSize="$3" color="$gray11">
              📅 End: {new Date(poll.endTime).toLocaleString()}
            </Paragraph>
            <Paragraph fontSize="$3" color="$gray11">
              👤 Created by: {poll.createdByName}
            </Paragraph>
          </XStack>
        </YStack>
      </Card>

      {/* Participation Stats */}
      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <H2>Participation</H2>
          <XStack gap="$6" flexWrap="wrap">
            <YStack gap="$2" flex={1} minWidth={150}>
              <Paragraph fontSize="$3" color="$gray11">Total Votes</Paragraph>
              <Paragraph fontSize="$8" fontWeight="bold" color="$blue10">
                {poll.totalVotes}
              </Paragraph>
            </YStack>
            <YStack gap="$2" flex={1} minWidth={150}>
              <Paragraph fontSize="$3" color="$gray11">Eligible Voters</Paragraph>
              <Paragraph fontSize="$8" fontWeight="bold">
                {poll.totalEligibleVoters}
              </Paragraph>
            </YStack>
            <YStack gap="$2" flex={1} minWidth={150}>
              <Paragraph fontSize="$3" color="$gray11">Participation Rate</Paragraph>
              <Paragraph fontSize="$8" fontWeight="bold" color="$green10">
                {poll.participationRate.toFixed(1)}%
              </Paragraph>
            </YStack>
          </XStack>
          
          <YStack gap="$2">
            <Paragraph fontSize="$3" color="$gray11">Progress</Paragraph>
            <Progress value={poll.participationRate} max={100}>
              <Progress.Indicator backgroundColor="$green10" />
            </Progress>
          </YStack>

          {poll.settings.requireQuorum && (
            <Card backgroundColor={poll.isQuorumMet ? '$green2' : '$orange2'} padding="$3">
              <Paragraph fontWeight="bold">
                {poll.isQuorumMet ? '✓' : '⚠️'} Quorum: {poll.settings.quorumPercentage}% required
                {poll.isQuorumMet ? ' (Met)' : ' (Not met yet)'}
              </Paragraph>
            </Card>
          )}
        </YStack>
      </Card>

      {/* Current Results */}
      {(poll.settings.showLiveResults || poll.status === 'closed' || hasVoted) && (
        <Card elevation={2} padding="$4">
          <YStack gap="$3">
            <H2>Current Results</H2>
            {poll.options.map(option => {
              const percentage = poll.totalVotes > 0 
                ? ((option.votes || 0) / poll.totalVotes * 100).toFixed(1)
                : '0.0';
              const isWinning = option.id === poll.winningOption;
              
              return (
                <Card key={option.id} backgroundColor="$gray2" padding="$3">
                  <YStack gap="$2">
                    <XStack justifyContent="space-between" alignItems="center">
                      <Paragraph fontSize="$5" fontWeight="bold">
                        {isWinning && '🏆 '}{option.text}
                      </Paragraph>
                      <Paragraph fontSize="$5" fontWeight="bold" color="$blue10">
                        {option.votes || 0} votes ({percentage}%)
                      </Paragraph>
                    </XStack>
                    <Progress value={parseFloat(percentage)} max={100}>
                      <Progress.Indicator 
                        backgroundColor={isWinning ? '$green10' : '$blue10'} 
                      />
                    </Progress>
                  </YStack>
                </Card>
              );
            })}
          </YStack>
        </Card>
      )}

      {/* Poll Settings */}
      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <H2>Poll Settings</H2>
          <XStack gap="$4" flexWrap="wrap">
            <Card backgroundColor="$gray2" padding="$3" flex={1} minWidth={200}>
              <YStack gap="$1">
                <Paragraph fontSize="$3" color="$gray11">Voting Type</Paragraph>
                <Paragraph fontWeight="bold">
                  {poll.settings.isAnonymous ? '🔒 Anonymous' : '👁️ Visible'}
                </Paragraph>
              </YStack>
            </Card>
            <Card backgroundColor="$gray2" padding="$3" flex={1} minWidth={200}>
              <YStack gap="$1">
                <Paragraph fontSize="$3" color="$gray11">Vote Change</Paragraph>
                <Paragraph fontWeight="bold">
                  {poll.settings.allowVoteChange ? '✓ Allowed' : '✗ Not Allowed'}
                </Paragraph>
              </YStack>
            </Card>
            <Card backgroundColor="$gray2" padding="$3" flex={1} minWidth={200}>
              <YStack gap="$1">
                <Paragraph fontSize="$3" color="$gray11">Decision Threshold</Paragraph>
                <Paragraph fontWeight="bold">
                  {poll.settings.decisionThreshold.replace('_', ' ').toUpperCase()}
                </Paragraph>
              </YStack>
            </Card>
          </XStack>
        </YStack>
      </Card>

      {/* Decision Actions */}
      {poll.isDecisionPoll && poll.decisionActions && poll.decisionActions.length > 0 && (
        <Card elevation={2} padding="$4" backgroundColor="$purple2">
          <YStack gap="$3">
            <H2>Automated Actions (When Approved)</H2>
            {poll.decisionActions.map((action, index) => (
              <Card key={index} backgroundColor="white" padding="$3">
                <YStack gap="$2">
                  <Paragraph fontWeight="bold">
                    {action.type.replace('_', ' ').toUpperCase()}
                  </Paragraph>
                  {action.config.taskTitle && (
                    <Paragraph>Task: {action.config.taskTitle}</Paragraph>
                  )}
                  {action.config.notificationMessage && (
                    <Paragraph>Notification: {action.config.notificationMessage}</Paragraph>
                  )}
                </YStack>
              </Card>
            ))}
          </YStack>
        </Card>
      )}
    </YStack>
  );
};
