import { Link } from 'react-router-dom';
import { YStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';

export const NotFound = () => {
  return (
    <YStack flex={1} alignItems="center" justifyContent="center" padding="$4" backgroundColor="$background">
      <Card elevation={2} width={400} padding="$6">
        <YStack gap="$4" alignItems="center">
          <H1 color="$orange10">404</H1>
          <Paragraph fontSize="$5" textAlign="center">Page Not Found</Paragraph>
          <Paragraph fontSize="$3" color="$gray11" textAlign="center">
            The page you're looking for doesn't exist.
          </Paragraph>
          <Link to="/dashboard">
            <Button size="$4" theme="blue">Go to Dashboard</Button>
          </Link>
        </YStack>
      </Card>
    </YStack>
  );
};
