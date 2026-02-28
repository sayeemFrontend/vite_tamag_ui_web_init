import { useAuth } from '@/contexts/AuthContext';
import { YStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, Paragraph } from '@tamagui/text';

export const AdminPanel = () => {
  const { user } = useAuth();

  return (
    <YStack flex={1} padding="$4" gap="$4" backgroundColor="$background">
      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <H1>Admin Panel</H1>
          <Paragraph fontSize="$4">Only admins can see this page.</Paragraph>
          <Paragraph fontSize="$3" color="$gray11">
            Logged in as: {user?.name} ({user?.role})
          </Paragraph>
        </YStack>
      </Card>
    </YStack>
  );
};
