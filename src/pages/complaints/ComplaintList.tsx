import { useState, useEffect } from 'react';
import { YStack, XStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';
import { Input } from '@tamagui/input';
import { useNavigate } from 'react-router-dom';
import { MockDataService } from '@/services/mock-data.service';
import type { Complaint } from '@/types/complaint.types';
import { useAuth } from '@/contexts/AuthContext';

export const ComplaintList = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Load complaints
    const data = MockDataService.getComplaints();
    setComplaints(data);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'submitted': return '$blue10';
      case 'assigned': return '$purple10';
      case 'in_progress': return '$orange10';
      case 'resolved': return '$green10';
      case 'closed': return '$gray10';
      default: return '$gray10';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return '$red10';
      case 'high': return '$orange10';
      case 'medium': return '$yellow10';
      case 'low': return '$green10';
      default: return '$gray10';
    }
  };

  const filteredComplaints = complaints.filter(c =>
    c.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.area.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <YStack gap="$4">
      <Card elevation={2} padding="$4">
        <XStack justifyContent="space-between" alignItems="center">
          <H1>Complaints</H1>
          {user?.role !== 'auditor' && (
            <Button
              size="$4"
              theme="blue"
              onPress={() => navigate('/complaints/new')}
            >
              + New Complaint
            </Button>
          )}
        </XStack>
      </Card>

      <Card elevation={2} padding="$4">
        <Input
          placeholder="Search by ID, subject, or area..."
          value={searchTerm}
          onChangeText={setSearchTerm}
          size="$4"
        />
      </Card>

      {filteredComplaints.map((complaint) => (
        <Card
          key={complaint.id}
          elevation={2}
          padding="$4"
          pressStyle={{ scale: 0.98 }}
          onPress={() => navigate(`/complaints/${complaint.id}`)}
        >
          <YStack gap="$3">
            <XStack justifyContent="space-between" alignItems="center">
              <Paragraph fontSize="$6" fontWeight="bold">
                {complaint.id}
              </Paragraph>
              <XStack gap="$2">
                <Paragraph
                  fontSize="$3"
                  color={getPriorityColor(complaint.priority)}
                  fontWeight="bold"
                >
                  {complaint.priority.toUpperCase()}
                </Paragraph>
                {complaint.isOverdue && (
                  <Paragraph fontSize="$3" color="$red10" fontWeight="bold">
                    OVERDUE
                  </Paragraph>
                )}
              </XStack>
            </XStack>

            <Paragraph fontSize="$5" fontWeight="bold">
              {complaint.subject}
            </Paragraph>

            <Paragraph fontSize="$3" color="$gray11" numberOfLines={2}>
              {complaint.description}
            </Paragraph>

            <XStack gap="$4" flexWrap="wrap">
              <Paragraph fontSize="$3">
                <Paragraph fontWeight="bold">Area:</Paragraph> {complaint.area}
              </Paragraph>
              <Paragraph fontSize="$3">
                <Paragraph fontWeight="bold">Category:</Paragraph> {complaint.category}
              </Paragraph>
              <Paragraph fontSize="$3" color={getStatusColor(complaint.status)}>
                <Paragraph fontWeight="bold">Status:</Paragraph> {complaint.status.replace('_', ' ')}
              </Paragraph>
            </XStack>

            {complaint.assignedToName && (
              <Paragraph fontSize="$3">
                <Paragraph fontWeight="bold">Assigned to:</Paragraph> {complaint.assignedToName}
              </Paragraph>
            )}

            {complaint.aiInsights && (
              <Card backgroundColor="$blue2" padding="$3" marginTop="$2">
                <Paragraph fontSize="$2" color="$blue11">
                  AI Summary: {complaint.aiInsights.summary}
                </Paragraph>
              </Card>
            )}
          </YStack>
        </Card>
      ))}

      {filteredComplaints.length === 0 && (
        <Card elevation={2} padding="$6">
          <Paragraph textAlign="center" color="$gray11">
            No complaints found
          </Paragraph>
        </Card>
      )}
    </YStack>
  );
};
