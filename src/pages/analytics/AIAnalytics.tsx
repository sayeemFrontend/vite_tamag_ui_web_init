import { useState } from 'react';
import { YStack, XStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, H2, Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';
import { Input } from '@tamagui/input';

export const AIAnalytics = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const handleQuery = async () => {
    setLoading(true);
    // TODO: Call AI API
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <YStack gap="$4">
      <Card elevation={2} padding="$4">
        <H1>AI-Powered Analytics</H1>
      </Card>

      {/* Natural Language Query */}
      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <H2>Ask AI</H2>
          <Paragraph color="$gray11">
            Ask questions in natural language about complaints, performance, and trends
          </Paragraph>
          <XStack gap="$2">
            <Input
              flex={1}
              value={query}
              onChangeText={setQuery}
              placeholder="e.g., Show unresolved complaints from last week by area"
              size="$4"
            />
            <Button
              size="$4"
              theme="blue"
              onPress={handleQuery}
              disabled={loading}
            >
              {loading ? 'Processing...' : 'Ask'}
            </Button>
          </XStack>
        </YStack>
      </Card>

      {/* Weekly Insights */}
      <Card elevation={2} padding="$4" backgroundColor="$blue2">
        <YStack gap="$3">
          <H2>Weekly Insights</H2>
          <Card backgroundColor="white" padding="$3">
            <YStack gap="$2">
              <Paragraph fontWeight="bold">Top Complaint Issues</Paragraph>
              <Paragraph>1. Infrastructure (Road repairs) - 45%</Paragraph>
              <Paragraph>2. Water Supply - 25%</Paragraph>
              <Paragraph>3. Sanitation - 20%</Paragraph>
              <Paragraph>4. Others - 10%</Paragraph>
            </YStack>
          </Card>

          <Card backgroundColor="white" padding="$3">
            <YStack gap="$2">
              <Paragraph fontWeight="bold">Staff Workload Distribution</Paragraph>
              <Paragraph>Amit Sharma: 12 active complaints</Paragraph>
              <Paragraph>Neha Gupta: 8 active complaints</Paragraph>
              <Paragraph>Recommendation: Redistribute 2 cases from Amit to Neha</Paragraph>
            </YStack>
          </Card>

          <Card backgroundColor="white" padding="$3">
            <YStack gap="$2">
              <Paragraph fontWeight="bold">Resolution Efficiency</Paragraph>
              <Paragraph>Average resolution time: 4.5 days</Paragraph>
              <Paragraph>Target: 5 days</Paragraph>
              <Paragraph color="$green10">✓ Meeting SLA targets</Paragraph>
            </YStack>
          </Card>
        </YStack>
      </Card>

      {/* Smart Recommendations */}
      <Card elevation={2} padding="$4" backgroundColor="$purple2">
        <YStack gap="$3">
          <H2>Smart Recommendations</H2>
          
          <Card backgroundColor="white" padding="$3">
            <YStack gap="$2">
              <Paragraph fontWeight="bold">⚠ Predicted Complaint Spike</Paragraph>
              <Paragraph>
                Based on historical data, expect 30% increase in water supply complaints
                in the next 2 weeks due to summer season.
              </Paragraph>
              <Button size="$3" theme="orange" marginTop="$2">
                Prepare Action Plan
              </Button>
            </YStack>
          </Card>

          <Card backgroundColor="white" padding="$3">
            <YStack gap="$2">
              <Paragraph fontWeight="bold">💡 Staff Allocation Improvement</Paragraph>
              <Paragraph>
                Consider assigning infrastructure complaints to staff with civil engineering background
                for faster resolution.
              </Paragraph>
            </YStack>
          </Card>

          <Card backgroundColor="white" padding="$3">
            <YStack gap="$2">
              <Paragraph fontWeight="bold">📊 Area-wise Analysis</Paragraph>
              <Paragraph>
                Sector 5 has 3x more complaints than average. Recommend scheduling a public meeting.
              </Paragraph>
              <Button size="$3" theme="blue" marginTop="$2">
                Schedule Meeting
              </Button>
            </YStack>
          </Card>
        </YStack>
      </Card>
    </YStack>
  );
};
