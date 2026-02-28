import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { YStack, XStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, H2, Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';
import { Input } from '@tamagui/input';
import { Select } from '@tamagui/select';
import { Switch } from '@tamagui/switch';
import { Label } from '@tamagui/label';
import type { PollType, DecisionThreshold } from '@/types/poll.types';

export const CreatePoll = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'single_choice' as PollType,
    options: ['', ''],
    startTime: '',
    endTime: '',
    isAnonymous: false,
    allowVoteChange: false,
    showLiveResults: true,
    requireQuorum: false,
    quorumPercentage: 50,
    decisionThreshold: 'simple_majority' as DecisionThreshold,
    isDecisionPoll: false,
  });

  const addOption = () => {
    setFormData({ ...formData, options: [...formData.options, ''] });
  };

  const removeOption = (index: number) => {
    if (formData.options.length > 2) {
      const newOptions = formData.options.filter((_, i) => i !== index);
      setFormData({ ...formData, options: newOptions });
    }
  };

  const updateOption = (index: number, value: string) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData({ ...formData, options: newOptions });
  };

  const handleSubmit = async () => {
    // Validate
    if (!formData.title || !formData.description) {
      alert('Please fill in title and description');
      return;
    }
    if (formData.options.filter(o => o.trim()).length < 2) {
      alert('Please provide at least 2 options');
      return;
    }
    if (!formData.startTime || !formData.endTime) {
      alert('Please set start and end times');
      return;
    }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    alert('Poll created successfully!');
    navigate('/polls');
  };

  return (
    <YStack gap="$4">
      <Card elevation={2} padding="$4">
        <XStack justifyContent="space-between" alignItems="center">
          <YStack gap="$2">
            <XStack gap="$2" alignItems="center">
              <Button size="$3" onPress={() => navigate('/polls')}>
                ← Back
              </Button>
              <H1>Create New Poll</H1>
            </XStack>
          </YStack>
        </XStack>
      </Card>

      {/* Basic Information */}
      <Card elevation={2} padding="$4">
        <YStack gap="$4">
          <H2>Basic Information</H2>
          
          <YStack gap="$2">
            <Label htmlFor="title">Poll Title *</Label>
            <Input
              id="title"
              placeholder="Enter poll title"
              value={formData.title}
              onChangeText={(text) => setFormData({ ...formData, title: text })}
              size="$4"
            />
          </YStack>

          <YStack gap="$2">
            <Label htmlFor="description">Description *</Label>
            <Input
              id="description"
              placeholder="Describe what this poll is about"
              value={formData.description}
              onChangeText={(text) => setFormData({ ...formData, description: text })}
              size="$4"
              multiline
              numberOfLines={4}
            />
          </YStack>

          <YStack gap="$2">
            <Label htmlFor="type">Poll Type</Label>
            <Select
              value={formData.type}
              onValueChange={(value) => setFormData({ ...formData, type: value as PollType })}
            >
              <Select.Trigger id="type">
                <Select.Value placeholder="Select type" />
              </Select.Trigger>
              <Select.Content>
                <Select.Item index={0} value="yes_no">Yes/No</Select.Item>
                <Select.Item index={1} value="single_choice">Single Choice</Select.Item>
                <Select.Item index={2} value="multi_select">Multi-Select</Select.Item>
                <Select.Item index={3} value="weighted">Weighted Voting</Select.Item>
              </Select.Content>
            </Select>
          </YStack>
        </YStack>
      </Card>

      {/* Poll Options */}
      <Card elevation={2} padding="$4">
        <YStack gap="$4">
          <XStack justifyContent="space-between" alignItems="center">
            <H2>Poll Options</H2>
            <Button size="$3" onPress={addOption}>
              + Add Option
            </Button>
          </XStack>

          {formData.options.map((option, index) => (
            <XStack key={index} gap="$2" alignItems="center">
              <Input
                placeholder={`Option ${index + 1}`}
                value={option}
                onChangeText={(text) => updateOption(index, text)}
                flex={1}
                size="$4"
              />
              {formData.options.length > 2 && (
                <Button size="$3" theme="red" onPress={() => removeOption(index)}>
                  Remove
                </Button>
              )}
            </XStack>
          ))}
        </YStack>
      </Card>

      {/* Schedule */}
      <Card elevation={2} padding="$4">
        <YStack gap="$4">
          <H2>Schedule</H2>
          
          <XStack gap="$3" flexWrap="wrap">
            <YStack gap="$2" flex={1} minWidth={200}>
              <Label htmlFor="startTime">Start Time *</Label>
              <Input
                id="startTime"
                placeholder="YYYY-MM-DD HH:MM"
                value={formData.startTime}
                onChangeText={(text) => setFormData({ ...formData, startTime: text })}
                size="$4"
              />
            </YStack>

            <YStack gap="$2" flex={1} minWidth={200}>
              <Label htmlFor="endTime">End Time *</Label>
              <Input
                id="endTime"
                placeholder="YYYY-MM-DD HH:MM"
                value={formData.endTime}
                onChangeText={(text) => setFormData({ ...formData, endTime: text })}
                size="$4"
              />
            </YStack>
          </XStack>
        </YStack>
      </Card>

      {/* Settings */}
      <Card elevation={2} padding="$4">
        <YStack gap="$4">
          <H2>Poll Settings</H2>

          <XStack gap="$3" alignItems="center">
            <Switch
              checked={formData.isAnonymous}
              onCheckedChange={(checked) => setFormData({ ...formData, isAnonymous: checked })}
            />
            <YStack flex={1}>
              <Label>Anonymous Voting</Label>
              <Paragraph fontSize="$3" color="$gray11">
                Votes will not be linked to voters
              </Paragraph>
            </YStack>
          </XStack>

          <XStack gap="$3" alignItems="center">
            <Switch
              checked={formData.allowVoteChange}
              onCheckedChange={(checked) => setFormData({ ...formData, allowVoteChange: checked })}
            />
            <YStack flex={1}>
              <Label>Allow Vote Changes</Label>
              <Paragraph fontSize="$3" color="$gray11">
                Voters can change their vote before poll closes
              </Paragraph>
            </YStack>
          </XStack>

          <XStack gap="$3" alignItems="center">
            <Switch
              checked={formData.showLiveResults}
              onCheckedChange={(checked) => setFormData({ ...formData, showLiveResults: checked })}
            />
            <YStack flex={1}>
              <Label>Show Live Results</Label>
              <Paragraph fontSize="$3" color="$gray11">
                Display results while poll is active
              </Paragraph>
            </YStack>
          </XStack>

          <XStack gap="$3" alignItems="center">
            <Switch
              checked={formData.requireQuorum}
              onCheckedChange={(checked) => setFormData({ ...formData, requireQuorum: checked })}
            />
            <YStack flex={1}>
              <Label>Require Quorum</Label>
              <Paragraph fontSize="$3" color="$gray11">
                Minimum participation percentage required
              </Paragraph>
            </YStack>
          </XStack>

          {formData.requireQuorum && (
            <YStack gap="$2">
              <Label htmlFor="quorum">Quorum Percentage</Label>
              <Input
                id="quorum"
                inputMode="numeric"
                value={formData.quorumPercentage.toString()}
                onChangeText={(text: string) => setFormData({ ...formData, quorumPercentage: parseInt(text) || 50 })}
                size="$4"
              />
            </YStack>
          )}

          <YStack gap="$2">
            <Label htmlFor="threshold">Decision Threshold</Label>
            <Select
              value={formData.decisionThreshold}
              onValueChange={(value) => setFormData({ ...formData, decisionThreshold: value as DecisionThreshold })}
            >
              <Select.Trigger id="threshold">
                <Select.Value placeholder="Select threshold" />
              </Select.Trigger>
              <Select.Content>
                <Select.Item index={0} value="simple_majority">Simple Majority (50%+)</Select.Item>
                <Select.Item index={1} value="supermajority">Supermajority (66%+)</Select.Item>
                <Select.Item index={2} value="unanimous">Unanimous (100%)</Select.Item>
              </Select.Content>
            </Select>
          </YStack>

          <XStack gap="$3" alignItems="center">
            <Switch
              checked={formData.isDecisionPoll}
              onCheckedChange={(checked) => setFormData({ ...formData, isDecisionPoll: checked })}
            />
            <YStack flex={1}>
              <Label>Decision Poll</Label>
              <Paragraph fontSize="$3" color="$gray11">
                Automatically trigger actions based on result
              </Paragraph>
            </YStack>
          </XStack>
        </YStack>
      </Card>

      {/* Actions */}
      <XStack gap="$3" justifyContent="flex-end">
        <Button size="$4" onPress={() => navigate('/polls')}>
          Cancel
        </Button>
        <Button size="$4" theme="blue" onPress={handleSubmit}>
          Create Poll
        </Button>
      </XStack>
    </YStack>
  );
};
