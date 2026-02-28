import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { YStack, XStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';
import { Input } from '@tamagui/input';
import { Select } from '@tamagui/select';
import type { ComplaintCategory, ComplaintPriority } from '@/types/complaint.types';

export const CreateComplaint = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    citizenName: '',
    citizenPhone: '',
    citizenEmail: '',
    subject: '',
    description: '',
    location: '',
    area: '',
    category: 'other' as ComplaintCategory,
    priority: 'medium' as ComplaintPriority,
  });

  const handleSubmit = async () => {
    // TODO: Call API to create complaint
    console.log('Creating complaint:', formData);
    alert('Complaint created successfully!');
    navigate('/complaints');
  };

  return (
    <YStack gap="$4" maxWidth={800}>
      <Card elevation={2} padding="$4">
        <XStack justifyContent="space-between" alignItems="center">
          <H1>New Complaint</H1>
          <Button onPress={() => navigate('/complaints')}>
            Cancel
          </Button>
        </XStack>
      </Card>

      <Card elevation={2} padding="$4">
        <YStack gap="$4">
          <Paragraph fontSize="$5" fontWeight="bold">Citizen Information (Optional)</Paragraph>
          
          <YStack gap="$2">
            <Paragraph fontWeight="bold">Name</Paragraph>
            <Input
              value={formData.citizenName}
              onChangeText={(text) => setFormData({ ...formData, citizenName: text })}
              placeholder="Enter citizen name"
              size="$4"
            />
          </YStack>

          <XStack gap="$3">
            <YStack gap="$2" flex={1}>
              <Paragraph fontWeight="bold">Phone</Paragraph>
              <Input
                value={formData.citizenPhone}
                onChangeText={(text) => setFormData({ ...formData, citizenPhone: text })}
                placeholder="+91-XXXXXXXXXX"
                size="$4"
              />
            </YStack>

            <YStack gap="$2" flex={1}>
              <Paragraph fontWeight="bold">Email</Paragraph>
              <Input
                value={formData.citizenEmail}
                onChangeText={(text) => setFormData({ ...formData, citizenEmail: text })}
                placeholder="email@example.com"
                size="$4"
              />
            </YStack>
          </XStack>
        </YStack>
      </Card>

      <Card elevation={2} padding="$4">
        <YStack gap="$4">
          <Paragraph fontSize="$5" fontWeight="bold">Complaint Details</Paragraph>
          
          <YStack gap="$2">
            <Paragraph fontWeight="bold">Subject *</Paragraph>
            <Input
              value={formData.subject}
              onChangeText={(text) => setFormData({ ...formData, subject: text })}
              placeholder="Brief description of the issue"
              size="$4"
            />
          </YStack>

          <YStack gap="$2">
            <Paragraph fontWeight="bold">Description *</Paragraph>
            <Input
              value={formData.description}
              onChangeText={(text) => setFormData({ ...formData, description: text })}
              placeholder="Detailed description of the complaint"
              size="$4"
              multiline
              numberOfLines={4}
            />
          </YStack>

          <XStack gap="$3">
            <YStack gap="$2" flex={1}>
              <Paragraph fontWeight="bold">Category *</Paragraph>
              <Input
                value={formData.category}
                placeholder="Select category"
                size="$4"
              />
            </YStack>

            <YStack gap="$2" flex={1}>
              <Paragraph fontWeight="bold">Priority *</Paragraph>
              <Input
                value={formData.priority}
                placeholder="Select priority"
                size="$4"
              />
            </YStack>
          </XStack>

          <YStack gap="$2">
            <Paragraph fontWeight="bold">Location *</Paragraph>
            <Input
              value={formData.location}
              onChangeText={(text) => setFormData({ ...formData, location: text })}
              placeholder="Specific location address"
              size="$4"
            />
          </YStack>

          <YStack gap="$2">
            <Paragraph fontWeight="bold">Area *</Paragraph>
            <Input
              value={formData.area}
              onChangeText={(text) => setFormData({ ...formData, area: text })}
              placeholder="Sector/Ward/Area"
              size="$4"
            />
          </YStack>
        </YStack>
      </Card>

      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <Button size="$5" theme="blue" onPress={handleSubmit}>
            Submit Complaint
          </Button>
          <Button size="$4" onPress={() => navigate('/complaints')}>
            Cancel
          </Button>
        </YStack>
      </Card>
    </YStack>
  );
};
