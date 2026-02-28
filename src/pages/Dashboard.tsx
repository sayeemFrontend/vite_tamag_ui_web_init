import { useAuth } from '@/contexts/AuthContext';
import { Link } from 'react-router-dom';
import { YStack, XStack } from '@tamagui/stacks';
import { Button } from '@tamagui/button';
import { Paragraph, H1 } from '@tamagui/text';
import { Card } from '@tamagui/card';
import { Separator } from '@tamagui/separator';

export const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <YStack flex={1} padding="$4" gap="$4" backgroundColor="$background">
      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <H1>Dashboard</H1>
          <Paragraph fontSize="$5">Welcome, {user?.name}!</Paragraph>
          <Paragraph fontSize="$3" color="$gray11">Role: {user?.role}</Paragraph>
        </YStack>
      </Card>

      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <Paragraph fontSize="$5" fontWeight="bold">Navigation</Paragraph>
          <Separator />
          <XStack gap="$3" flexWrap="wrap">
            <Link to="/dashboard">
              <Button size="$3">Dashboard</Button>
            </Link>
            {user?.role === 'admin' && (
              <Link to="/admin">
                <Button size="$3" theme="blue">Admin Panel</Button>
              </Link>
            )}
            {(user?.role === 'admin' || user?.role === 'manager') && (
              <Link to="/manager">
                <Button size="$3" theme="green">Manager Panel</Button>
              </Link>
            )}
            <Link to="/profile">
              <Button size="$3" theme="purple">Profile</Button>
            </Link>
          </XStack>
        </YStack>
      </Card>

      <Button size="$4" theme="red" onPress={logout}>
        Logout
      </Button>
    </YStack>
  );
};
