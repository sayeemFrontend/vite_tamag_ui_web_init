import { Link } from 'react-router-dom';
import { YStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';

export const Unauthorized = () => {
  return (
    <YStack flex={1} alignItems="center" justifyContent="center" padding="$4" backgroundColor="$background">
      <Card elevation={2} width={400} padding="$6">
        <YStack gap="$4" alignItems="center">
          <H1 color="$red10">403</H1>
          <Paragraph fontSize="$5" textAlign="center">Unauthorized</Paragraph>
          <Paragraph fontSize="$3" color="$gray11" textAlign="center">
            You don't have permission to access this page.
          </Paragraph>
          <Link to="/dashboard">
            <Button size="$4" theme="blue">Go to Dashboard</Button>
          </Link>
        </YStack>
      </Card>
    </YStack>
  );
};
