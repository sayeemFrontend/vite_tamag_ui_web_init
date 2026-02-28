import { useState, useEffect } from 'react';
import { YStack, XStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';
import { Input } from '@tamagui/input';
import { Select } from '@tamagui/select';

interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  resource: string;
  details: string;
  ipAddress: string;
}

export const AuditLogs = () => {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [actionFilter, setActionFilter] = useState('all');

  useEffect(() => {
    const mockLogs: AuditLog[] = [
      {
        id: 'L001',
        timestamp: '2026-02-28 14:30:00',
        user: 'staff@test.com',
        action: 'UPDATE',
        resource: 'Complaint C045',
        details: 'Status changed from Submitted to In Progress',
        ipAddress: '192.168.1.100'
      },
      {
        id: 'L002',
        timestamp: '2026-02-28 13:15:00',
        user: 'manager@test.com',
        action: 'CREATE',
        resource: 'Task T012',
        details: 'New task assigned to staff member',
        ipAddress: '192.168.1.101'
      }
    ];
    setLogs(mockLogs);
  }, []);

  return (
    <YStack gap="$4">
      <Card elevation={2} padding="$4">
        <H1>Audit Logs</H1>
        <Paragraph color="$gray11">System activity and change history</Paragraph>
      </Card>

      {/* Filters */}
      <Card elevation={2} padding="$4">
        <XStack gap="$3" flexWrap="wrap">
          <Input
            placeholder="Search logs..."
            value={searchTerm}
            onChangeText={setSearchTerm}
            flex={1}
            minWidth={200}
          />
          <Select value={actionFilter} onValueChange={setActionFilter}>
            <Select.Trigger width={150}>
              <Select.Value placeholder="Action" />
            </Select.Trigger>
            <Select.Content>
              <Select.Item index={0} value="all">All Actions</Select.Item>
              <Select.Item index={1} value="CREATE">Create</Select.Item>
              <Select.Item index={2} value="UPDATE">Update</Select.Item>
              <Select.Item index={3} value="DELETE">Delete</Select.Item>
              <Select.Item index={4} value="LOGIN">Login</Select.Item>
            </Select.Content>
          </Select>
          <Button size="$3">Export</Button>
        </XStack>
      </Card>

      {/* Logs Table */}
      <Card elevation={2} padding="$4">
        <YStack gap="$2">
          {logs.map(log => (
            <Card key={log.id} backgroundColor="$gray2" padding="$3">
              <YStack gap="$2">
                <XStack justifyContent="space-between">
                  <Paragraph fontWeight="bold">{log.action}</Paragraph>
                  <Paragraph fontSize="$3" color="$gray11">{log.timestamp}</Paragraph>
                </XStack>
                <Paragraph color="$gray11">{log.user} - {log.resource}</Paragraph>
                <Paragraph fontSize="$3">{log.details}</Paragraph>
                <Paragraph fontSize="$2" color="$gray11">IP: {log.ipAddress}</Paragraph>
              </YStack>
            </Card>
          ))}
        </YStack>
      </Card>
    </YStack>
  );
};
