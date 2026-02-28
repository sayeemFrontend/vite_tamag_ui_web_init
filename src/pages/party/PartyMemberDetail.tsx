import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { YStack, XStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, H2, Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';
import { Tabs } from '@tamagui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import { MockDataService } from '@/services/mock-data.service';
import type { PartyMember } from '@/types/party.types';

export const PartyMemberDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { canEdit, canDelete } = useAuth();
  const [member, setMember] = useState<PartyMember | null>(null);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    const members = MockDataService.getPartyMembers();
    const found = members.find(m => m.id === id);
    if (found) {
      // Add mock activity logs
      found.activities = [
        {
          id: 'A001',
          memberId: found.id,
          type: 'door_to_door',
          title: 'Door-to-Door Campaign',
          description: 'Visited 50 households in Ward 12',
          date: '2026-02-25',
          location: 'Ward 12, Sector 8',
          duration: 180,
          attendees: 1,
          points: 50,
          status: 'completed',
          notes: 'Good response from residents'
        },
        {
          id: 'A002',
          memberId: found.id,
          type: 'rally',
          title: 'Infrastructure Development Rally',
          description: 'Participated in rally for better roads',
          date: '2026-02-20',
          location: 'City Square',
          duration: 120,
          attendees: 500,
          points: 30,
          status: 'completed'
        },
        {
          id: 'A003',
          memberId: found.id,
          type: 'meeting',
          title: 'Monthly Strategy Meeting',
          description: 'Discussed upcoming campaign strategies',
          date: '2026-02-15',
          location: 'Party Office',
          duration: 90,
          attendees: 25,
          points: 20,
          status: 'completed'
        }
      ];
      setMember(found);
    }
  }, [id]);

  if (!member) {
    return (
      <Card elevation={2} padding="$6">
        <Paragraph>Member not found</Paragraph>
        <Button onPress={() => navigate('/party-members')}>Back to Members</Button>
      </Card>
    );
  }

  const getRoleLabel = (role: string) => {
    return role.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  };

  return (
    <YStack gap="$4">
      {/* Header */}
      <Card elevation={2} padding="$4">
        <XStack justifyContent="space-between" alignItems="center" flexWrap="wrap" gap="$3">
          <YStack gap="$2">
            <XStack gap="$2" alignItems="center">
              <Button size="$3" onPress={() => navigate('/party-members')}>
                ← Back
              </Button>
              <H1>{member.name}</H1>
            </XStack>
            <Paragraph color="$gray11">{member.designation || getRoleLabel(member.role)}</Paragraph>
          </YStack>
          {(canEdit('party_members', member.id) || canDelete('party_members', member.id)) && (
            <XStack gap="$2">
              {canEdit('party_members', member.id) && (
                <Button size="$4" onPress={() => navigate(`/party-members/${member.id}/edit`)}>
                  Edit Profile
                </Button>
              )}
              {canDelete('party_members', member.id) && (
                <Button size="$4" theme="red">
                  Deactivate
                </Button>
              )}
            </XStack>
          )}
        </XStack>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <Tabs.List>
          <Tabs.Tab value="profile">Profile</Tabs.Tab>
          <Tabs.Tab value="kpis">Performance & KPIs</Tabs.Tab>
          <Tabs.Tab value="activities">Activity Log</Tabs.Tab>
        </Tabs.List>

        {/* Profile Tab */}
        <Tabs.Content value="profile">
          <YStack gap="$3" marginTop="$4">
            {/* Basic Info */}
            <Card elevation={2} padding="$4">
              <YStack gap="$3">
                <H2>Basic Information</H2>
                <XStack gap="$6" flexWrap="wrap">
                  <YStack gap="$2" flex={1} minWidth={200}>
                    <Paragraph fontSize="$3" color="$gray11">Membership ID</Paragraph>
                    <Paragraph fontSize="$5" fontWeight="bold">{member.membershipId}</Paragraph>
                  </YStack>
                  <YStack gap="$2" flex={1} minWidth={200}>
                    <Paragraph fontSize="$3" color="$gray11">Status</Paragraph>
                    <Card 
                      backgroundColor={member.status === 'active' ? '$green10' : '$gray10'} 
                      padding="$2"
                      alignSelf="flex-start"
                    >
                      <Paragraph fontSize="$3" color="white">
                        {member.status.toUpperCase()}
                      </Paragraph>
                    </Card>
                  </YStack>
                  <YStack gap="$2" flex={1} minWidth={200}>
                    <Paragraph fontSize="$3" color="$gray11">Joined Date</Paragraph>
                    <Paragraph fontSize="$5" fontWeight="bold">
                      {new Date(member.joinedDate).toLocaleDateString()}
                    </Paragraph>
                  </YStack>
                </XStack>
              </YStack>
            </Card>

            {/* Contact Info */}
            <Card elevation={2} padding="$4">
              <YStack gap="$3">
                <H2>Contact Information</H2>
                <XStack gap="$6" flexWrap="wrap">
                  <YStack gap="$2" flex={1} minWidth={200}>
                    <Paragraph fontSize="$3" color="$gray11">Phone</Paragraph>
                    <Paragraph fontSize="$5">{member.phone}</Paragraph>
                  </YStack>
                  <YStack gap="$2" flex={1} minWidth={200}>
                    <Paragraph fontSize="$3" color="$gray11">Email</Paragraph>
                    <Paragraph fontSize="$5">{member.email}</Paragraph>
                  </YStack>
                  <YStack gap="$2" flex={1} minWidth={200}>
                    <Paragraph fontSize="$3" color="$gray11">Address</Paragraph>
                    <Paragraph fontSize="$5">{member.address}</Paragraph>
                  </YStack>
                </XStack>
              </YStack>
            </Card>

            {/* Location Details */}
            <Card elevation={2} padding="$4">
              <YStack gap="$3">
                <H2>Location Details</H2>
                <XStack gap="$6" flexWrap="wrap">
                  <YStack gap="$2" flex={1} minWidth={150}>
                    <Paragraph fontSize="$3" color="$gray11">Area</Paragraph>
                    <Paragraph fontSize="$5" fontWeight="bold">{member.area}</Paragraph>
                  </YStack>
                  {member.ward && (
                    <YStack gap="$2" flex={1} minWidth={150}>
                      <Paragraph fontSize="$3" color="$gray11">Ward</Paragraph>
                      <Paragraph fontSize="$5" fontWeight="bold">{member.ward}</Paragraph>
                    </YStack>
                  )}
                  {member.booth && (
                    <YStack gap="$2" flex={1} minWidth={150}>
                      <Paragraph fontSize="$3" color="$gray11">Booth</Paragraph>
                      <Paragraph fontSize="$5" fontWeight="bold">{member.booth}</Paragraph>
                    </YStack>
                  )}
                </XStack>
              </YStack>
            </Card>

            {/* Personal Details */}
            <Card elevation={2} padding="$4">
              <YStack gap="$3">
                <H2>Personal Details</H2>
                <XStack gap="$6" flexWrap="wrap">
                  {member.dateOfBirth && (
                    <YStack gap="$2" flex={1} minWidth={150}>
                      <Paragraph fontSize="$3" color="$gray11">Date of Birth</Paragraph>
                      <Paragraph fontSize="$5">
                        {new Date(member.dateOfBirth).toLocaleDateString()}
                      </Paragraph>
                    </YStack>
                  )}
                  {member.gender && (
                    <YStack gap="$2" flex={1} minWidth={150}>
                      <Paragraph fontSize="$3" color="$gray11">Gender</Paragraph>
                      <Paragraph fontSize="$5">{member.gender.toUpperCase()}</Paragraph>
                    </YStack>
                  )}
                  {member.occupation && (
                    <YStack gap="$2" flex={1} minWidth={150}>
                      <Paragraph fontSize="$3" color="$gray11">Occupation</Paragraph>
                      <Paragraph fontSize="$5">{member.occupation}</Paragraph>
                    </YStack>
                  )}
                  {member.education && (
                    <YStack gap="$2" flex={1} minWidth={150}>
                      <Paragraph fontSize="$3" color="$gray11">Education</Paragraph>
                      <Paragraph fontSize="$5">{member.education}</Paragraph>
                    </YStack>
                  )}
                </XStack>
              </YStack>
            </Card>

            {/* IDs */}
            <Card elevation={2} padding="$4">
              <YStack gap="$3">
                <H2>Identification</H2>
                <XStack gap="$6" flexWrap="wrap">
                  {member.voterId && (
                    <YStack gap="$2" flex={1} minWidth={200}>
                      <Paragraph fontSize="$3" color="$gray11">Voter ID</Paragraph>
                      <Paragraph fontSize="$5" fontWeight="bold">{member.voterId}</Paragraph>
                    </YStack>
                  )}
                  {member.aadharNumber && (
                    <YStack gap="$2" flex={1} minWidth={200}>
                      <Paragraph fontSize="$3" color="$gray11">Aadhar Number</Paragraph>
                      <Paragraph fontSize="$5" fontWeight="bold">{member.aadharNumber}</Paragraph>
                    </YStack>
                  )}
                </XStack>
              </YStack>
            </Card>

            {/* Social Media */}
            {member.socialMedia && (
              <Card elevation={2} padding="$4">
                <YStack gap="$3">
                  <H2>Social Media</H2>
                  <XStack gap="$6" flexWrap="wrap">
                    {member.socialMedia.facebook && (
                      <YStack gap="$2" flex={1} minWidth={200}>
                        <Paragraph fontSize="$3" color="$gray11">Facebook</Paragraph>
                        <Paragraph fontSize="$5">{member.socialMedia.facebook}</Paragraph>
                      </YStack>
                    )}
                    {member.socialMedia.twitter && (
                      <YStack gap="$2" flex={1} minWidth={200}>
                        <Paragraph fontSize="$3" color="$gray11">Twitter</Paragraph>
                        <Paragraph fontSize="$5">{member.socialMedia.twitter}</Paragraph>
                      </YStack>
                    )}
                    {member.socialMedia.instagram && (
                      <YStack gap="$2" flex={1} minWidth={200}>
                        <Paragraph fontSize="$3" color="$gray11">Instagram</Paragraph>
                        <Paragraph fontSize="$5">{member.socialMedia.instagram}</Paragraph>
                      </YStack>
                    )}
                  </XStack>
                </YStack>
              </Card>
            )}
          </YStack>
        </Tabs.Content>

        {/* KPIs Tab */}
        <Tabs.Content value="kpis">
          <YStack gap="$3" marginTop="$4">
            {/* Score Card */}
            <Card elevation={2} padding="$4" backgroundColor="$blue2">
              <YStack gap="$2" alignItems="center">
                <Paragraph fontSize="$3" color="$gray11">Participation Score</Paragraph>
                <Paragraph fontSize="$10" fontWeight="bold" color="$blue10">
                  {member.participationScore}
                </Paragraph>
                <Paragraph fontSize="$4" color="$gray11">
                  Rank #{member.kpis.rank} • {member.kpis.attendanceRate}% Attendance
                </Paragraph>
              </YStack>
            </Card>

            {/* KPI Grid */}
            <XStack gap="$3" flexWrap="wrap">
              <Card elevation={2} padding="$4" flex={1} minWidth={150}>
                <YStack gap="$2">
                  <Paragraph fontSize="$3" color="$gray11">Total Activities</Paragraph>
                  <Paragraph fontSize="$8" fontWeight="bold" color="$blue10">
                    {member.kpis.totalActivities}
                  </Paragraph>
                </YStack>
              </Card>
              <Card elevation={2} padding="$4" flex={1} minWidth={150}>
                <YStack gap="$2">
                  <Paragraph fontSize="$3" color="$gray11">Total Points</Paragraph>
                  <Paragraph fontSize="$8" fontWeight="bold" color="$green10">
                    {member.kpis.totalPoints}
                  </Paragraph>
                </YStack>
              </Card>
              <Card elevation={2} padding="$4" flex={1} minWidth={150}>
                <YStack gap="$2">
                  <Paragraph fontSize="$3" color="$gray11">Monthly Avg</Paragraph>
                  <Paragraph fontSize="$8" fontWeight="bold" color="$purple10">
                    {member.kpis.monthlyAverage}
                  </Paragraph>
                </YStack>
              </Card>
            </XStack>

            {/* Detailed KPIs */}
            <Card elevation={2} padding="$4">
              <YStack gap="$3">
                <H2>Activity Breakdown</H2>
                <YStack gap="$2">
                  <XStack justifyContent="space-between" padding="$2">
                    <Paragraph>Events Attended</Paragraph>
                    <Paragraph fontWeight="bold">{member.kpis.eventsAttended}</Paragraph>
                  </XStack>
                  <XStack justifyContent="space-between" padding="$2" backgroundColor="$gray2">
                    <Paragraph>Campaigns Participated</Paragraph>
                    <Paragraph fontWeight="bold">{member.kpis.campaignsParticipated}</Paragraph>
                  </XStack>
                  <XStack justifyContent="space-between" padding="$2">
                    <Paragraph>Outreach Conducted</Paragraph>
                    <Paragraph fontWeight="bold">{member.kpis.outreachConducted}</Paragraph>
                  </XStack>
                  <XStack justifyContent="space-between" padding="$2" backgroundColor="$gray2">
                    <Paragraph>Meetings Attended</Paragraph>
                    <Paragraph fontWeight="bold">{member.kpis.meetingsAttended}</Paragraph>
                  </XStack>
                  <XStack justifyContent="space-between" padding="$2">
                    <Paragraph>Rallies Participated</Paragraph>
                    <Paragraph fontWeight="bold">{member.kpis.ralliesParticipated}</Paragraph>
                  </XStack>
                  <XStack justifyContent="space-between" padding="$2" backgroundColor="$gray2">
                    <Paragraph>Door-to-Door Visits</Paragraph>
                    <Paragraph fontWeight="bold">{member.kpis.doorToDoorVisits}</Paragraph>
                  </XStack>
                  <XStack justifyContent="space-between" padding="$2">
                    <Paragraph>Social Media Posts</Paragraph>
                    <Paragraph fontWeight="bold">{member.kpis.socialMediaPosts}</Paragraph>
                  </XStack>
                </YStack>
              </YStack>
            </Card>

            {/* Impact Metrics */}
            <Card elevation={2} padding="$4">
              <YStack gap="$3">
                <H2>Impact Metrics</H2>
                <XStack gap="$6" flexWrap="wrap">
                  <YStack gap="$2" flex={1} minWidth={200}>
                    <Paragraph fontSize="$3" color="$gray11">Voters Contacted</Paragraph>
                    <Paragraph fontSize="$7" fontWeight="bold" color="$blue10">
                      {member.kpis.votersContacted}
                    </Paragraph>
                  </YStack>
                  <YStack gap="$2" flex={1} minWidth={200}>
                    <Paragraph fontSize="$3" color="$gray11">Complaints Resolved</Paragraph>
                    <Paragraph fontSize="$7" fontWeight="bold" color="$green10">
                      {member.kpis.complaintsResolved}
                    </Paragraph>
                  </YStack>
                  <YStack gap="$2" flex={1} minWidth={200}>
                    <Paragraph fontSize="$3" color="$gray11">Last Activity</Paragraph>
                    <Paragraph fontSize="$5" fontWeight="bold">
                      {new Date(member.kpis.lastActivityDate).toLocaleDateString()}
                    </Paragraph>
                  </YStack>
                </XStack>
              </YStack>
            </Card>
          </YStack>
        </Tabs.Content>

        {/* Activities Tab */}
        <Tabs.Content value="activities">
          <YStack gap="$3" marginTop="$4">
            <Card elevation={2} padding="$4">
              <XStack justifyContent="space-between" alignItems="center">
                <H2>Activity Log</H2>
                <Button size="$3" theme="blue">+ Log Activity</Button>
              </XStack>
            </Card>

            {member.activities.length > 0 ? (
              member.activities.map(activity => (
                <Card key={activity.id} elevation={2} padding="$4">
                  <YStack gap="$3">
                    <XStack justifyContent="space-between" alignItems="flex-start">
                      <YStack gap="$2" flex={1}>
                        <XStack gap="$2" alignItems="center">
                          <Card backgroundColor="$blue10" padding="$2">
                            <Paragraph fontSize="$2" color="white">
                              {activity.type.replace('_', ' ').toUpperCase()}
                            </Paragraph>
                          </Card>
                          <Card 
                            backgroundColor={activity.status === 'completed' ? '$green10' : '$orange10'} 
                            padding="$2"
                          >
                            <Paragraph fontSize="$2" color="white">
                              {activity.status.toUpperCase()}
                            </Paragraph>
                          </Card>
                        </XStack>
                        <Paragraph fontSize="$5" fontWeight="bold">{activity.title}</Paragraph>
                        <Paragraph color="$gray11">{activity.description}</Paragraph>
                      </YStack>
                      <YStack alignItems="flex-end" gap="$1">
                        <Paragraph fontSize="$6" fontWeight="bold" color="$green10">
                          +{activity.points}
                        </Paragraph>
                        <Paragraph fontSize="$2" color="$gray11">points</Paragraph>
                      </YStack>
                    </XStack>

                    <XStack gap="$4" flexWrap="wrap">
                      <Paragraph fontSize="$3" color="$gray11">
                        📅 {new Date(activity.date).toLocaleDateString()}
                      </Paragraph>
                      {activity.location && (
                        <Paragraph fontSize="$3" color="$gray11">
                          📍 {activity.location}
                        </Paragraph>
                      )}
                      {activity.duration && (
                        <Paragraph fontSize="$3" color="$gray11">
                          ⏱️ {activity.duration} mins
                        </Paragraph>
                      )}
                      {activity.attendees && (
                        <Paragraph fontSize="$3" color="$gray11">
                          👥 {activity.attendees} attendees
                        </Paragraph>
                      )}
                    </XStack>

                    {activity.notes && (
                      <Card backgroundColor="$gray2" padding="$3">
                        <Paragraph fontSize="$3" fontStyle="italic">{activity.notes}</Paragraph>
                      </Card>
                    )}
                  </YStack>
                </Card>
              ))
            ) : (
              <Card elevation={2} padding="$6">
                <YStack alignItems="center" gap="$2">
                  <Paragraph fontSize="$6" color="$gray11">No activities logged yet</Paragraph>
                  <Button size="$4" theme="blue">Log First Activity</Button>
                </YStack>
              </Card>
            )}
          </YStack>
        </Tabs.Content>
      </Tabs>
    </YStack>
  );
};
