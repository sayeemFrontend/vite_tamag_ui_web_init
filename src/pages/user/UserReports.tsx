import { useState } from 'react';
import { YStack, XStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, H2, Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';
import { Select } from '@tamagui/select';

export const UserReports = () => {
  const [reportType, setReportType] = useState('weekly');
  const [dateRange, setDateRange] = useState('last_7_days');

  const reports = [
    {
      id: 'R001',
      title: 'Weekly Complaint Summary',
      description: 'Summary of all complaints handled this week',
      date: '2026-02-28',
      type: 'weekly',
      status: 'ready'
    },
    {
      id: 'R002',
      title: 'Monthly Performance Report',
      description: 'Your performance metrics for February 2026',
      date: '2026-02-28',
      type: 'monthly',
      status: 'ready'
    },
    {
      id: 'R003',
      title: 'Task Completion Report',
      description: 'Tasks completed in the last 30 days',
      date: '2026-02-25',
      type: 'custom',
      status: 'ready'
    }
  ];

  return (
    <YStack gap="$4">
      <Card elevation={2} padding="$4">
        <YStack gap="$2">
          <H1>Reports</H1>
          <Paragraph color="$gray11">
            View and generate reports for your activities
          </Paragraph>
        </YStack>
      </Card>

      {/* Generate New Report */}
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
                  <Select.Item index={0} value="weekly">Weekly Summary</Select.Item>
                  <Select.Item index={1} value="monthly">Monthly Summary</Select.Item>
                  <Select.Item index={2} value="performance">Performance Report</Select.Item>
                  <Select.Item index={3} value="tasks">Task Report</Select.Item>
                  <Select.Item index={4} value="complaints">Complaint Report</Select.Item>
                </Select.Content>
              </Select>
            </YStack>

            <YStack gap="$2" flex={1} minWidth={200}>
              <Paragraph fontSize="$3">Date Range</Paragraph>
              <Select value={dateRange} onValueChange={setDateRange}>
                <Select.Trigger>
                  <Select.Value placeholder="Select range" />
                </Select.Trigger>
                <Select.Content>
                  <Select.Item index={0} value="last_7_days">Last 7 Days</Select.Item>
                  <Select.Item index={1} value="last_30_days">Last 30 Days</Select.Item>
                  <Select.Item index={2} value="this_month">This Month</Select.Item>
                  <Select.Item index={3} value="last_month">Last Month</Select.Item>
                  <Select.Item index={4} value="custom">Custom Range</Select.Item>
                </Select.Content>
              </Select>
            </YStack>

            <Button size="$4" theme="blue">
              Generate Report
            </Button>
          </XStack>
        </YStack>
      </Card>

      {/* Available Reports */}
      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <H2>Available Reports</H2>
          
          <YStack gap="$3">
            {reports.map(report => (
              <Card key={report.id} backgroundColor="$gray2" padding="$4">
                <XStack justifyContent="space-between" alignItems="center">
                  <YStack gap="$2" flex={1}>
                    <Paragraph fontSize="$5" fontWeight="bold">
                      {report.title}
                    </Paragraph>
                    <Paragraph color="$gray11">
                      {report.description}
                    </Paragraph>
                    <Paragraph fontSize="$3" color="$gray11">
                      Generated: {new Date(report.date).toLocaleDateString()}
                    </Paragraph>
                  </YStack>
                  
                  <XStack gap="$2">
                    <Button size="$3" theme="blue">
                      📄 View
                    </Button>
                    <Button size="$3">
                      ⬇️ Download
                    </Button>
                  </XStack>
                </XStack>
              </Card>
            ))}
          </YStack>
        </YStack>
      </Card>

      {/* Quick Stats */}
      <XStack gap="$3" flexWrap="wrap">
        <Card elevation={2} padding="$4" flex={1} minWidth={200}>
          <YStack gap="$2">
            <Paragraph fontSize="$3" color="$gray11">Reports Generated</Paragraph>
            <Paragraph fontSize="$8" fontWeight="bold" color="$blue10">
              {reports.length}
            </Paragraph>
          </YStack>
        </Card>

        <Card elevation={2} padding="$4" flex={1} minWidth={200}>
          <YStack gap="$2">
            <Paragraph fontSize="$3" color="$gray11">This Month</Paragraph>
            <Paragraph fontSize="$8" fontWeight="bold" color="$green10">
              12
            </Paragraph>
          </YStack>
        </Card>

        <Card elevation={2} padding="$4" flex={1} minWidth={200}>
          <YStack gap="$2">
            <Paragraph fontSize="$3" color="$gray11">Last Updated</Paragraph>
            <Paragraph fontSize="$5" fontWeight="bold" color="$gray11">
              Today
            </Paragraph>
          </YStack>
        </Card>
      </XStack>
    </YStack>
  );
};
