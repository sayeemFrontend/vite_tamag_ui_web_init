import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { YStack, XStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, H2, Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';
import { Separator } from '@tamagui/separator';
import { MockDataService } from '@/services/mock-data.service';
import type { Complaint } from '@/types/complaint.types';
import { useAuth } from '@/contexts/AuthContext';

export const ComplaintDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [complaint, setComplaint] = useState<Complaint | null>(null);

  useEffect(() => {
    const complaints = MockDataService.getComplaints();
    const found = complaints.find(c => c.id === id);
    setComplaint(found || null);
  }, [id]);

  if (!complaint) {
    return (
      <Card elevation={2} padding="$4">
        <Paragraph>Complaint not found</Paragraph>
        <Button onPress={() => navigate('/complaints')} marginTop="$4">
          Back to List
        </Button>
      </Card>
    );
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      submitted: '$blue10',
      assigned: '$purple10',
      in_progress: '$orange10',
      resolved: '$green10',
      closed: '$gray10',
    };
    return colors[status] || '$gray10';
  };

  const canEdit = user?.role !== 'auditor';
  const canAssign = user?.role === 'mp' || user?.role === 'office_manager';

  return (
    <YStack gap="$4" maxWidth={1200}>
      <Card elevation={2} padding="$4">
        <XStack justifyContent="space-between" alignItems="center">
          <YStack gap="$2">
            <H1>{complaint.id}</H1>
            <Paragraph fontSize="$3" color="$gray11">
              Created: {complaint.createdAt.toLocaleDateString()}
            </Paragraph>
          </YStack>
          <XStack gap="$2">
            <Button onPress={() => navigate('/complaints')}>
              Back
            </Button>
            {canEdit && (
              <Button theme="blue" onPress={() => navigate(`/complaints/${id}/edit`)}>
                Edit
              </Button>
            )}
          </XStack>
        </XStack>
      </Card>

      {/* Status & Priority */}
      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <H2>Status & Priority</H2>
          <Separator />
          <XStack gap="$4" flexWrap="wrap">
            <YStack gap="$1">
              <Paragraph fontWeight="bold">Status</Paragraph>
              <Paragraph color={getStatusColor(complaint.status)}>
                {complaint.status.replace('_', ' ').toUpperCase()}
              </Paragraph>
            </YStack>
            <YStack gap="$1">
              <Paragraph fontWeight="bold">Priority</Paragraph>
              <Paragraph color={complaint.priority === 'urgent' ? '$red10' : '$orange10'}>
                {complaint.priority.toUpperCase()}
              </Paragraph>
            </YStack>
            <YStack gap="$1">
              <Paragraph fontWeight="bold">Category</Paragraph>
              <Paragraph>{complaint.category.replace('_', ' ')}</Paragraph>
            </YStack>
            {complaint.isOverdue && (
              <YStack gap="$1">
                <Paragraph fontWeight="bold" color="$red10">⚠ OVERDUE</Paragraph>
                <Paragraph fontSize="$2" color="$red10">
                  SLA Deadline: {complaint.slaDeadline.toLocaleString()}
                </Paragraph>
              </YStack>
            )}
          </XStack>
        </YStack>
      </Card>

      {/* Complaint Details */}
      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <H2>Complaint Details</H2>
          <Separator />
          
          <YStack gap="$2">
            <Paragraph fontWeight="bold">Subject</Paragraph>
            <Paragraph fontSize="$5">{complaint.subject}</Paragraph>
          </YStack>

          <YStack gap="$2">
            <Paragraph fontWeight="bold">Description</Paragraph>
            <Paragraph>{complaint.description}</Paragraph>
          </YStack>

          <XStack gap="$4" flexWrap="wrap">
            <YStack gap="$1">
              <Paragraph fontWeight="bold">Location</Paragraph>
              <Paragraph>{complaint.location}</Paragraph>
            </YStack>
            <YStack gap="$1">
              <Paragraph fontWeight="bold">Area</Paragraph>
              <Paragraph>{complaint.area}</Paragraph>
            </YStack>
          </XStack>
        </YStack>
      </Card>

      {/* Citizen Information */}
      {complaint.citizenName && (
        <Card elevation={2} padding="$4">
          <YStack gap="$3">
            <H2>Citizen Information</H2>
            <Separator />
            <XStack gap="$4" flexWrap="wrap">
              {complaint.citizenName && (
                <YStack gap="$1">
                  <Paragraph fontWeight="bold">Name</Paragraph>
                  <Paragraph>{complaint.citizenName}</Paragraph>
                </YStack>
              )}
              {complaint.citizenPhone && (
                <YStack gap="$1">
                  <Paragraph fontWeight="bold">Phone</Paragraph>
                  <Paragraph>{complaint.citizenPhone}</Paragraph>
                </YStack>
              )}
              {complaint.citizenEmail && (
                <YStack gap="$1">
                  <Paragraph fontWeight="bold">Email</Paragraph>
                  <Paragraph>{complaint.citizenEmail}</Paragraph>
                </YStack>
              )}
            </XStack>
          </YStack>
        </Card>
      )}

      {/* Assignment */}
      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <H2>Assignment</H2>
          <Separator />
          {complaint.assignedToName ? (
            <YStack gap="$2">
              <Paragraph>
                <Paragraph fontWeight="bold">Assigned to:</Paragraph> {complaint.assignedToName}
              </Paragraph>
              {canAssign && (
                <Button size="$3" theme="orange" maxWidth={200}>
                  Reassign
                </Button>
              )}
            </YStack>
          ) : (
            <YStack gap="$2">
              <Paragraph color="$orange10">Not assigned yet</Paragraph>
              {canAssign && (
                <Button size="$3" theme="blue" maxWidth={200}>
                  Assign Staff
                </Button>
              )}
            </YStack>
          )}
        </YStack>
      </Card>

      {/* AI Insights */}
      {complaint.aiInsights && (
        <Card elevation={2} padding="$4" backgroundColor="$blue2">
          <YStack gap="$3">
            <H2>AI Insights</H2>
            <Separator />
            
            <YStack gap="$2">
              <Paragraph fontWeight="bold">Summary</Paragraph>
              <Paragraph>{complaint.aiInsights.summary}</Paragraph>
            </YStack>

            <XStack gap="$4" flexWrap="wrap">
              <YStack gap="$1">
                <Paragraph fontWeight="bold">Sentiment</Paragraph>
                <Paragraph>{complaint.aiInsights.sentiment}</Paragraph>
              </YStack>
              <YStack gap="$1">
                <Paragraph fontWeight="bold">Urgency</Paragraph>
                <Paragraph>{complaint.aiInsights.urgency}</Paragraph>
              </YStack>
            </XStack>

            <YStack gap="$1">
              <Paragraph fontWeight="bold">Keywords</Paragraph>
              <XStack gap="$2" flexWrap="wrap">
                {complaint.aiInsights.keywords.map((keyword, idx) => (
                  <Card key={idx} backgroundColor="$blue5" padding="$2">
                    <Paragraph fontSize="$2">{keyword}</Paragraph>
                  </Card>
                ))}
              </XStack>
            </YStack>
          </YStack>
        </Card>
      )}

      {/* Audit Trail */}
      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <H2>Audit Trail</H2>
          <Separator />
          {complaint.auditLog.map((log) => (
            <Card key={log.id} backgroundColor="$gray2" padding="$3">
              <YStack gap="$1">
                <XStack justifyContent="space-between">
                  <Paragraph fontWeight="bold">{log.action}</Paragraph>
                  <Paragraph fontSize="$2" color="$gray11">
                    {log.timestamp.toLocaleString()}
                  </Paragraph>
                </XStack>
                <Paragraph fontSize="$3">{log.details}</Paragraph>
                <Paragraph fontSize="$2" color="$gray11">
                  By: {log.performedBy}
                </Paragraph>
              </YStack>
            </Card>
          ))}
        </YStack>
      </Card>
    </YStack>
  );
};
