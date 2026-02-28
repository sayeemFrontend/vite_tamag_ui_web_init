import { YStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';

export const UserManagement = () => {
  return (
    <YStack gap="$4">
      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <H1>User Management</H1>
          <Button size="$4" theme="blue">Add New User</Button>
        </YStack>
      </Card>

      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <Paragraph fontSize="$5" fontWeight="bold">User: admin@test.com</Paragraph>
          <Paragraph>Role: Admin</Paragraph>
          <Paragraph>Status: Active</Paragraph>
          <Button size="$3" theme="orange">Edit</Button>
        </YStack>
      </Card>

      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <Paragraph fontSize="$5" fontWeight="bold">User: manager@test.com</Paragraph>
          <Paragraph>Role: Manager</Paragraph>
          <Paragraph>Status: Active</Paragraph>
          <Button size="$3" theme="orange">Edit</Button>
        </YStack>
      </Card>
    </YStack>
  );
};
