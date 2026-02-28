import { useAuth } from '@/contexts/AuthContext';
import { YStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, Paragraph } from '@tamagui/text';

export const ManagerPanel = () => {
  const { user } = useAuth();

  return (
    <YStack flex={1} padding="$4" gap="$4" backgroundColor="$background">
      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <H1>Manager Panel</H1>
          <Paragraph fontSize="$4">Admins and managers can see this page.</Paragraph>
          <Paragraph fontSize="$3" color="$gray11">
            Logged in as: {user?.name} ({user?.role})
          </Paragraph>
        </YStack>
      </Card>
    </YStack>
  );
};
