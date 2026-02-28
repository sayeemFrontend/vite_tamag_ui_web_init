import { YStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';

export const TeamManagement = () => {
  return (
    <YStack gap="$4">
      <Card elevation={2} padding="$4">
        <H1>Team Management</H1>
      </Card>

      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <Paragraph fontSize="$5" fontWeight="bold">Team Member: John Doe</Paragraph>
          <Paragraph>Role: Developer</Paragraph>
          <Paragraph>Tasks: 5 Active</Paragraph>
          <Button size="$3" theme="blue">View Details</Button>
        </YStack>
      </Card>

      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <Paragraph fontSize="$5" fontWeight="bold">Team Member: Jane Smith</Paragraph>
          <Paragraph>Role: Designer</Paragraph>
          <Paragraph>Tasks: 3 Active</Paragraph>
          <Button size="$3" theme="blue">View Details</Button>
        </YStack>
      </Card>
    </YStack>
  );
};
