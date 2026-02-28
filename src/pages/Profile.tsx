import { YStack, XStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, Paragraph } from '@tamagui/text';
import { Separator } from '@tamagui/separator';
import { Button } from '@tamagui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export const Profile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <YStack gap="$4" maxWidth={600}>
      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <H1>Profile</H1>
          <Separator />
          <XStack gap="$2">
            <Paragraph fontWeight="bold">Name:</Paragraph>
            <Paragraph>{user?.name}</Paragraph>
          </XStack>
          <XStack gap="$2">
            <Paragraph fontWeight="bold">Email:</Paragraph>
            <Paragraph>{user?.email}</Paragraph>
          </XStack>
          <XStack gap="$2">
            <Paragraph fontWeight="bold">Role:</Paragraph>
            <Paragraph color="$blue10">{user?.role}</Paragraph>
          </XStack>
          
          <YStack gap="$3" marginTop="$4">
            <Button size="$4" theme="blue" onPress={() => navigate('/edit-profile')}>
              Edit Profile
            </Button>
            <Button size="$4" theme="orange" onPress={() => navigate('/change-password')}>
              Change Password
            </Button>
          </YStack>
        </YStack>
      </Card>
    </YStack>
  );
};
