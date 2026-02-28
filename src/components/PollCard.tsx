import { useState } from 'react';
import { YStack, XStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';
import { Progress } from '@tamagui/progress';
import { RadioGroup } from '@tamagui/radio-group';
import { Checkbox } from '@tamagui/checkbox';
import { useNavigate } from 'react-router-dom';
import type { Poll } from '@/types/poll.types';

interface PollCardProps {
  poll: Poll;
  hasVoted?: boolean;
  userVote?: string[];
  onVote?: (optionIds: string[]) => void;
}

export const PollCard = ({ poll, hasVoted = false, userVote = [], onVote }: PollCardProps) => {
  const navigate = useNavigate();
  const [selectedOptions, setSelectedOptions] = useState<string[]>(userVote);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleVote = async () => {
    if (selectedOptions.length === 0) return;
    
    setIsSubmitting(true);
    if (onVote) {
      await onVote(selectedOptions);
    }
    setIsSubmitting(false);
  };

  const getTimeRemaining = () => {
    const end = new Date(poll.endTime);
    const now = new Date();
    const diff = end.getTime() - now.getTime();
    
    if (diff < 0) return 'Poll ended';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) return `${days}d ${hours}h left`;
    if (hours > 0) return `${hours}h left`;
    return 'Ending soon';
  };

  const showResults = hasVoted || poll.settings.showLiveResults || poll.status === 'closed';

  return (
    <Card elevation={2} padding="$0" overflow="hidden">
      {/* Header */}
      <YStack padding="$4" gap="$3" backgroundColor="white">
        <XStack justifyContent="space-between" alignItems="flex-start">
          <YStack gap="$2" flex={1}>
            <XStack gap="$2" alignItems="center">
              <Paragraph fontSize="$3" fontWeight="bold" color="$gray11">
                {poll.createdByName}
              </Paragraph>
              {poll.isDecisionPoll && (
                <Card backgroundColor="$purple10" paddingHorizontal="$2" paddingVertical="$1">
                  <Paragraph fontSize="$1" color="white" fontWeight="bold">
                    DECISION
                  </Paragraph>
                </Card>
              )}
            </XStack>
            <Paragraph fontSize="$2" color="$gray11">
              {new Date(poll.createdAt).toLocaleDateString()} • {poll.settings.isAnonymous ? '🔒 Anonymous' : '👁️ Public'}
            </Paragraph>
          </YStack>
          
          {poll.status === 'active' && (
            <Card backgroundColor="$green10" paddingHorizontal="$3" paddingVertical="$2">
              <Paragraph fontSize="$2" color="white" fontWeight="bold">
                {getTimeRemaining()}
              </Paragraph>
            </Card>
          )}
        </XStack>

        <YStack gap="$2">
          <Paragraph fontSize="$6" fontWeight="bold">
            {poll.title}
          </Paragraph>
          <Paragraph fontSize="$4" color="$gray11">
            {poll.description}
          </Paragraph>
        </YStack>
      </YStack>

      {/* Poll Options */}
      <YStack padding="$4" gap="$3" backgroundColor="$gray1">
        {!hasVoted && poll.status === 'active' ? (
          // Voting Interface
          <>
            {poll.type === 'single_choice' || poll.type === 'yes_no' ? (
              <RadioGroup
                value={selectedOptions[0] || ''}
                onValueChange={(value) => setSelectedOptions([value])}
              >
                <YStack gap="$2">
                  {poll.options.map(option => (
                    <Card
                      key={option.id}
                      backgroundColor="white"
                      padding="$3"
                      pressStyle={{ scale: 0.98, backgroundColor: '$blue2' }}
                      borderWidth={selectedOptions.includes(option.id) ? 2 : 1}
                      borderColor={selectedOptions.includes(option.id) ? '$blue10' : '$gray6'}
                    >
                      <XStack gap="$3" alignItems="center">
                        <RadioGroup.Item value={option.id} id={option.id}>
                          <RadioGroup.Indicator />
                        </RadioGroup.Item>
                        <Paragraph fontSize="$4" flex={1} fontWeight={selectedOptions.includes(option.id) ? 'bold' : 'normal'}>
                          {option.text}
                        </Paragraph>
                      </XStack>
                    </Card>
                  ))}
                </YStack>
              </RadioGroup>
            ) : (
              // Multi-select
              <YStack gap="$2">
                {poll.options.map(option => (
                  <Card
                    key={option.id}
                    backgroundColor="white"
                    padding="$3"
                    pressStyle={{ scale: 0.98, backgroundColor: '$blue2' }}
                    borderWidth={selectedOptions.includes(option.id) ? 2 : 1}
                    borderColor={selectedOptions.includes(option.id) ? '$blue10' : '$gray6'}
                    onPress={() => {
                      if (selectedOptions.includes(option.id)) {
                        setSelectedOptions(selectedOptions.filter(id => id !== option.id));
                      } else {
                        setSelectedOptions([...selectedOptions, option.id]);
                      }
                    }}
                  >
                    <XStack gap="$3" alignItems="center">
                      <Checkbox
                        checked={selectedOptions.includes(option.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedOptions([...selectedOptions, option.id]);
                          } else {
                            setSelectedOptions(selectedOptions.filter(id => id !== option.id));
                          }
                        }}
                      />
                      <Paragraph fontSize="$4" flex={1} fontWeight={selectedOptions.includes(option.id) ? 'bold' : 'normal'}>
                        {option.text}
                      </Paragraph>
                    </XStack>
                  </Card>
                ))}
              </YStack>
            )}

            <Button
              size="$4"
              theme="blue"
              onPress={handleVote}
              disabled={isSubmitting || selectedOptions.length === 0}
              marginTop="$2"
            >
              {isSubmitting ? 'Submitting...' : 'Vote'}
            </Button>
          </>
        ) : showResults ? (
          // Results View
          <YStack gap="$2">
            {poll.options.map(option => {
              const percentage = poll.totalVotes > 0 
                ? ((option.votes || 0) / poll.totalVotes * 100).toFixed(1)
                : '0.0';
              const isWinning = option.id === poll.winningOption;
              const isUserChoice = userVote.includes(option.id);
              
              return (
                <Card
                  key={option.id}
                  backgroundColor={isUserChoice ? '$blue2' : 'white'}
                  padding="$3"
                  borderWidth={isWinning ? 2 : 1}
                  borderColor={isWinning ? '$green10' : '$gray6'}
                >
                  <YStack gap="$2">
                    <XStack justifyContent="space-between" alignItems="center">
                      <XStack gap="$2" alignItems="center" flex={1}>
                        {isWinning && <Paragraph fontSize="$4">🏆</Paragraph>}
                        {isUserChoice && <Paragraph fontSize="$4">✓</Paragraph>}
                        <Paragraph fontSize="$4" fontWeight={isWinning ? 'bold' : 'normal'} flex={1}>
                          {option.text}
                        </Paragraph>
                      </XStack>
                      <Paragraph fontSize="$4" fontWeight="bold" color={isWinning ? '$green10' : '$gray11'}>
                        {percentage}%
                      </Paragraph>
                    </XStack>
                    <Progress value={parseFloat(percentage)} max={100}>
                      <Progress.Indicator backgroundColor={isWinning ? '$green10' : '$blue10'} />
                    </Progress>
                    <Paragraph fontSize="$2" color="$gray11">
                      {option.votes || 0} votes
                    </Paragraph>
                  </YStack>
                </Card>
              );
            })}
          </YStack>
        ) : (
          <Card backgroundColor="$gray2" padding="$4">
            <Paragraph textAlign="center" color="$gray11">
              Results will be shown after voting
            </Paragraph>
          </Card>
        )}
      </YStack>

      {/* Footer */}
      <YStack padding="$4" gap="$2" backgroundColor="white" borderTopWidth={1} borderTopColor="$gray4">
        <XStack justifyContent="space-between" alignItems="center">
          <Paragraph fontSize="$3" color="$gray11">
            {poll.totalVotes} votes • {poll.participationRate.toFixed(0)}% participation
          </Paragraph>
          <Button
            size="$3"
            chromeless
            onPress={() => navigate(`/polls/${poll.id}`)}
          >
            View Details
          </Button>
        </XStack>

        {hasVoted && poll.status === 'active' && (
          <Card backgroundColor="$green2" padding="$2">
            <Paragraph fontSize="$3" color="$green10" textAlign="center" fontWeight="bold">
              ✓ You voted
            </Paragraph>
          </Card>
        )}

        {poll.settings.requireQuorum && (
          <Paragraph fontSize="$2" color="$gray11">
            Quorum: {poll.settings.quorumPercentage}% required {poll.isQuorumMet ? '✓' : ''}
          </Paragraph>
        )}
      </YStack>
    </Card>
  );
};
