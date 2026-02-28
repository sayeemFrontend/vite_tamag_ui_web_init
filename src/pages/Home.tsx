import { YStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, Paragraph } from '@tamagui/text';
import { useAuth } from '@/contexts/AuthContext';

export const Home = () => {
  const { user } = useAuth();

  return (
    <YStack gap="$4">
      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <H1>Welcome to Organization App</H1>
          <Paragraph fontSize="$5">
            Hello, {user?.name}! You are logged in as {user?.role}.
          </Paragraph>
        </YStack>
      </Card>

      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <Paragraph fontSize="$5" fontWeight="bold">Quick Stats</Paragraph>
          <Paragraph>Total Tasks: 12</Paragraph>
          <Paragraph>Pending Tasks: 5</Paragraph>
          <Paragraph>Completed Tasks: 7</Paragraph>
        </YStack>
      </Card>

      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <Paragraph fontSize="$5" fontWeight="bold">Recent Activity</Paragraph>
          <Paragraph>• Task "Project Review" completed</Paragraph>
          <Paragraph>• New task assigned: "Update Documentation"</Paragraph>
          <Paragraph>• Meeting scheduled for tomorrow</Paragraph>
        </YStack>
      </Card>
    </YStack>
  );
};
