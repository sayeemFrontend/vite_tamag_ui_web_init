import { useAuth } from '@/contexts/AuthContext';
import { YStack, XStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, Paragraph } from '@tamagui/text';
import { Separator } from '@tamagui/separator';

export const Profile = () => {
  const { user } = useAuth();

  return (
    <YStack flex={1} padding="$4" gap="$4" backgroundColor="$background">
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
        </YStack>
      </Card>
    </YStack>
  );
};
