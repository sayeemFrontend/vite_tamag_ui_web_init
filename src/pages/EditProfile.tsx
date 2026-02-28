import { useState } from 'react';
import { YStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, Paragraph } from '@tamagui/text';
import { Input } from '@tamagui/input';
import { Button } from '@tamagui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export const EditProfile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');

  const handleSave = () => {
    // TODO: Implement profile update logic
    alert('Profile updated successfully!');
    navigate('/profile');
  };

  return (
    <YStack gap="$4" maxWidth={600}>
      <Card elevation={2} padding="$4">
        <YStack gap="$4">
          <H1>Edit Profile</H1>
          
          <YStack gap="$2">
            <Paragraph fontWeight="bold">Name</Paragraph>
            <Input
              value={name}
              onChangeText={setName}
              size="$4"
              placeholder="Enter your name"
            />
          </YStack>

          <YStack gap="$2">
            <Paragraph fontWeight="bold">Email</Paragraph>
            <Input
              value={email}
              onChangeText={setEmail}
              size="$4"
              placeholder="Enter your email"
            />
          </YStack>

          <YStack gap="$2">
            <Paragraph fontWeight="bold">Role</Paragraph>
            <Input
              value={user?.role}
              disabled
              size="$4"
            />
            <Paragraph fontSize="$2" color="$gray10">
              Role cannot be changed
            </Paragraph>
          </YStack>

          <YStack gap="$3" marginTop="$3">
            <Button size="$4" theme="blue" onPress={handleSave}>
              Save Changes
            </Button>
            <Button size="$4" onPress={() => navigate('/profile')}>
              Cancel
            </Button>
          </YStack>
        </YStack>
      </Card>
    </YStack>
  );
};
