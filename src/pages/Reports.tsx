import { useState } from 'react';
import { YStack, XStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, H2, Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';
import { Select } from '@tamagui/select';

export const Reports = () => {
  const [reportType, setReportType] = useState('complaints');
  const [period, setPeriod] = useState('monthly');

  const reportTemplates = [
    { id: 'complaints', name: 'Complaint Analysis Report', icon: '📋' },
    { id: 'performance', name: 'Staff Performance Report', icon: '📊' },
    { id: 'constituency', name: 'Constituency Overview', icon: '🏘️' },
    { id: 'party', name: 'Party Activities Report', icon: '🎯' },
    { id: 'financial', name: 'Financial Summary', icon: '💰' },
    { id: 'custom', name: 'Custom Report', icon: '⚙️' }
  ];

  return (
    <YStack gap="$4">
      <Card elevation={2} padding="$4">
        <XStack justifyContent="space-between" alignItems="center">
          <YStack gap="$2">
            <H1>Reports & Analytics</H1>
            <Paragraph color="$gray11">
              Generate comprehensive reports for decision making
            </Paragraph>
          </YStack>
        </XStack>
      </Card>

      {/* Quick Stats */}
      <XStack gap="$3" flexWrap="wrap">
        <Card elevation={2} padding="$4" flex={1} minWidth={200}>
          <YStack gap="$2">
            <Paragraph fontSize="$3" color="$gray11">Reports Generated</Paragraph>
            <Paragraph fontSize="$8" fontWeight="bold" color="$blue10">45</Paragraph>
          </YStack>
        </Card>
        <Card elevation={2} padding="$4" flex={1} minWidth={200}>
          <YStack gap="$2">
            <Paragraph fontSize="$3" color="$gray11">This Month</Paragraph>
            <Paragraph fontSize="$8" fontWeight="bold" color="$green10">12</Paragraph>
          </YStack>
        </Card>
        <Card elevation={2} padding="$4" flex={1} minWidth={200}>
          <YStack gap="$2">
            <Paragraph fontSize="$3" color="$gray11">Scheduled</Paragraph>
            <Paragraph fontSize="$8" fontWeight="bold" color="$purple10">8</Paragraph>
          </YStack>
        </Card>
      </XStack>

      {/* Report Generator */}
      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <H2>Generate New Report</H2>
          <XStack gap="$3" flexWrap="wrap" alignItems="flex-end">
            <YStack gap="$2" flex={1} minWidth={200}>
              <Paragraph fontSize="$3">Report Type</Paragraph>
              <Select value={reportType} onValueChange={setReportType}>
                <Select.Trigger>
                  <Select.Value placeholder="Select type" />
                </Select.Trigger>
                <Select.Content>
                  {reportTemplates.map((t, idx) => (
                    <Select.Item key={t.id} index={idx} value={t.id}>{t.icon} {t.name}</Select.Item>
                  ))}
                </Select.Content>
              </Select>
            </YStack>
            <YStack gap="$2" flex={1} minWidth={200}>
              <Paragraph fontSize="$3">Period</Paragraph>
              <Select value={period} onValueChange={setPeriod}>
                <Select.Trigger>
                  <Select.Value placeholder="Select period" />
                </Select.Trigger>
                <Select.Content>
                  <Select.Item index={0} value="daily">Daily</Select.Item>
                  <Select.Item index={1} value="weekly">Weekly</Select.Item>
                  <Select.Item index={2} value="monthly">Monthly</Select.Item>
                  <Select.Item index={3} value="quarterly">Quarterly</Select.Item>
                  <Select.Item index={4} value="yearly">Yearly</Select.Item>
                </Select.Content>
              </Select>
            </YStack>
            <Button size="$4" theme="blue">Generate Report</Button>
          </XStack>
        </YStack>
      </Card>

      {/* Report Templates */}
      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <H2>Report Templates</H2>
          <XStack gap="$3" flexWrap="wrap">
            {reportTemplates.map(template => (
              <Card
                key={template.id}
                elevation={1}
                padding="$4"
                flex={1}
                minWidth={200}
                pressStyle={{ scale: 0.98 }}
              >
                <YStack gap="$2" alignItems="center">
                  <Paragraph fontSize="$8">{template.icon}</Paragraph>
                  <Paragraph fontWeight="bold" textAlign="center">
                    {template.name}
                  </Paragraph>
                  <Button size="$3" theme="blue">Use Template</Button>
                </YStack>
              </Card>
            ))}
          </XStack>
        </YStack>
      </Card>
    </YStack>
  );
};
