import { YStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';
import { Switch } from '@tamagui/switch';

export const SystemSettings = () => {
  return (
    <YStack gap="$4">
      <Card elevation={2} padding="$4">
        <H1>System Settings</H1>
      </Card>

      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <Paragraph fontSize="$5" fontWeight="bold">Email Notifications</Paragraph>
          <Switch size="$4" />
        </YStack>
      </Card>

      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <Paragraph fontSize="$5" fontWeight="bold">Two-Factor Authentication</Paragraph>
          <Switch size="$4" />
        </YStack>
      </Card>

      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <Paragraph fontSize="$5" fontWeight="bold">Maintenance Mode</Paragraph>
          <Switch size="$4" />
          <Button size="$4" theme="red" marginTop="$3">
            Save Settings
          </Button>
        </YStack>
      </Card>
    </YStack>
  );
};
