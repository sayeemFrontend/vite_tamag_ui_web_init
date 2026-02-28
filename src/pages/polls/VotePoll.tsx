import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { YStack, XStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, H2, Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';
import { RadioGroup } from '@tamagui/radio-group';
import { Checkbox } from '@tamagui/checkbox';
import { MockDataService } from '@/services/mock-data.service';
import type { Poll } from '@/types/poll.types';

export const VotePoll = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [poll, setPoll] = useState<Poll | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const polls = MockDataService.getPolls();
    const found = polls.find(p => p.id === id);
    if (found) {
      setPoll(found);
    }
  }, [id]);

  const handleSubmitVote = async () => {
    if (selectedOptions.length === 0) {
      alert('Please select an option');
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    alert('Vote submitted successfully!');
    navigate(`/polls/${id}`);
  };

  if (!poll) {
    return (
      <Card elevation={2} padding="$6">
        <Paragraph>Poll not found</Paragraph>
        <Button onPress={() => navigate('/polls')}>Back to Polls</Button>
      </Card>
    );
  }

  if (poll.status !== 'active') {
    return (
      <Card elevation={2} padding="$6">
        <Paragraph>This poll is not currently active</Paragraph>
        <Button onPress={() => navigate('/polls')}>Back to Polls</Button>
      </Card>
    );
  }

  return (
    <YStack gap="$4">
      <Card elevation={2} padding="$4">
        <XStack justifyContent="space-between" alignItems="center">
          <YStack gap="$2">
            <XStack gap="$2" alignItems="center">
              <Button size="$3" onPress={() => navigate(`/polls/${id}`)}>
                ← Back
              </Button>
              <H1>Cast Your Vote</H1>
            </XStack>
          </YStack>
        </XStack>
      </Card>

      <Card elevation={2} padding="$4" backgroundColor="$blue2">
        <YStack gap="$2">
          <H2>{poll.title}</H2>
          <Paragraph color="$gray11">{poll.description}</Paragraph>
          {poll.settings.isAnonymous && (
            <Card backgroundColor="$green10" padding="$2">
              <Paragraph color="white" fontSize="$3">
                🔒 Your vote is anonymous
              </Paragraph>
            </Card>
          )}
        </YStack>
      </Card>

      <Card elevation={2} padding="$4">
        <YStack gap="$4">
          <H2>Select Your Choice</H2>
          
          {poll.type === 'single_choice' || poll.type === 'yes_no' ? (
            <RadioGroup
              value={selectedOptions[0] || ''}
              onValueChange={(value) => setSelectedOptions([value])}
            >
              <YStack gap="$3">
                {poll.options.map(option => (
                  <Card key={option.id} backgroundColor="$gray2" padding="$3">
                    <XStack gap="$3" alignItems="center">
                      <RadioGroup.Item value={option.id} id={option.id}>
                        <RadioGroup.Indicator />
                      </RadioGroup.Item>
                      <Paragraph fontSize="$5" flex={1}>
                        {option.text}
                      </Paragraph>
                    </XStack>
                  </Card>
                ))}
              </YStack>
            </RadioGroup>
          ) : (
            <YStack gap="$3">
              {poll.options.map(option => (
                <Card key={option.id} backgroundColor="$gray2" padding="$3">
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
                    <Paragraph fontSize="$5" flex={1}>
                      {option.text}
                    </Paragraph>
                  </XStack>
                </Card>
              ))}
              {poll.type === 'multi_select' && (
                <Paragraph fontSize="$3" color="$gray11">
                  You can select multiple options
                </Paragraph>
              )}
            </YStack>
          )}
        </YStack>
      </Card>

      <Card elevation={2} padding="$4" backgroundColor="$orange2">
        <YStack gap="$2">
          <Paragraph fontWeight="bold">⚠️ Important</Paragraph>
          <Paragraph fontSize="$3">
            • {poll.settings.allowVoteChange ? 'You can change your vote before the poll closes' : 'You cannot change your vote after submission'}
          </Paragraph>
          <Paragraph fontSize="$3">
            • Your vote will be recorded immediately
          </Paragraph>
          {poll.isDecisionPoll && (
            <Paragraph fontSize="$3">
              • This is a decision poll - the result will trigger automated actions
            </Paragraph>
          )}
        </YStack>
      </Card>

      <XStack gap="$3" justifyContent="flex-end">
        <Button size="$4" onPress={() => navigate(`/polls/${id}`)}>
          Cancel
        </Button>
        <Button 
          size="$4" 
          theme="blue" 
          onPress={handleSubmitVote}
          disabled={isSubmitting || selectedOptions.length === 0}
        >
          {isSubmitting ? 'Submitting...' : '🗳️ Submit Vote'}
        </Button>
      </XStack>
    </YStack>
  );
};
