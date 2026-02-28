import { useState, useEffect } from 'react';
import { YStack, XStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, H2, Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';
import { Input } from '@tamagui/input';
import { Select } from '@tamagui/select';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { MockDataService } from '@/services/mock-data.service';
import type { PartyMember, PoliticalRole } from '@/types/party.types';

export const PartyMembers = () => {
  const navigate = useNavigate();
  const { canCreate, canEdit } = useAuth();
  const [members, setMembers] = useState<PartyMember[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('score');

  useEffect(() => {
    const data = MockDataService.getPartyMembers();
    setMembers(data);
  }, []);

  const filteredMembers = members
    .filter(m => {
      const matchesSearch = 
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.membershipId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.area.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.phone.includes(searchTerm);
      
      const matchesRole = roleFilter === 'all' || m.role === roleFilter;
      const matchesStatus = statusFilter === 'all' || m.status === statusFilter;
      
      return matchesSearch && matchesRole && matchesStatus;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'score':
          return b.participationScore - a.participationScore;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'joined':
          return new Date(b.joinedDate).getTime() - new Date(a.joinedDate).getTime();
        default:
          return 0;
      }
    });

  const exportToCSV = () => {
    const headers = ['Name', 'ID', 'Role', 'Area', 'Ward', 'Phone', 'Email', 'Score', 'Status'];
    const rows = filteredMembers.map(m => [
      m.name,
      m.membershipId,
      m.designation || m.role,
      m.area,
      m.ward || '',
      m.phone,
      m.email,
      m.participationScore,
      m.status
    ]);
    
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `party-members-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const getRoleColor = (role: PoliticalRole) => {
    const colors: Record<string, string> = {
      mp: '$purple10',
      secretary: '$blue10',
      joint_secretary: '$blue8',
      treasurer: '$green10',
      vice_president: '$purple8',
      president: '$purple10',
      coordinator: '$orange10',
      ward_incharge: '$cyan10',
      youth_wing_leader: '$pink10',
      women_wing_leader: '$pink10',
      social_media_head: '$indigo10',
      volunteer: '$gray10',
      booth_agent: '$gray8',
      general_member: '$gray10',
    };
    return colors[role] || '$gray10';
  };

  const getRoleLabel = (role: PoliticalRole) => {
    return role.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  };

  return (
    <YStack gap="$4">
      {/* Header */}
      <Card elevation={2} padding="$4">
        <XStack justifyContent="space-between" alignItems="center" flexWrap="wrap" gap="$3">
          <YStack gap="$2">
            <H1>Party Members</H1>
            <Paragraph color="$gray11">
              Manage political team and track performance
            </Paragraph>
          </YStack>
          <XStack gap="$2">
            <Button size="$4" onPress={exportToCSV}>
              📥 Export CSV
            </Button>
            {canCreate('party_members') && (
              <Button size="$4" theme="blue" onPress={() => navigate('/party-members/new')}>
                + Add Member
              </Button>
            )}
          </XStack>
        </XStack>
      </Card>

      {/* Stats Overview */}
      <XStack gap="$3" flexWrap="wrap">
        <Card elevation={2} padding="$4" flex={1} minWidth={150}>
          <YStack gap="$2">
            <Paragraph fontSize="$3" color="$gray11">Total Members</Paragraph>
            <Paragraph fontSize="$8" fontWeight="bold" color="$blue10">
              {members.length}
            </Paragraph>
          </YStack>
        </Card>
        <Card elevation={2} padding="$4" flex={1} minWidth={150}>
          <YStack gap="$2">
            <Paragraph fontSize="$3" color="$gray11">Active</Paragraph>
            <Paragraph fontSize="$8" fontWeight="bold" color="$green10">
              {members.filter(m => m.status === 'active').length}
            </Paragraph>
          </YStack>
        </Card>
        <Card elevation={2} padding="$4" flex={1} minWidth={150}>
          <YStack gap="$2">
            <Paragraph fontSize="$3" color="$gray11">Avg Score</Paragraph>
            <Paragraph fontSize="$8" fontWeight="bold" color="$purple10">
              {Math.round(members.reduce((sum, m) => sum + m.participationScore, 0) / members.length)}
            </Paragraph>
          </YStack>
        </Card>
        <Card elevation={2} padding="$4" flex={1} minWidth={150}>
          <YStack gap="$2">
            <Paragraph fontSize="$3" color="$gray11">Top Performer</Paragraph>
            <Paragraph fontSize="$5" fontWeight="bold" color="$orange10">
              {members.sort((a, b) => b.participationScore - a.participationScore)[0]?.name.split(' ')[0]}
            </Paragraph>
          </YStack>
        </Card>
      </XStack>

      {/* Filters */}
      <Card elevation={2} padding="$4">
        <YStack gap="$3">
          <H2>Search & Filter</H2>
          <XStack gap="$3" flexWrap="wrap">
            <Input
              placeholder="Search by name, ID, area, phone..."
              value={searchTerm}
              onChangeText={setSearchTerm}
              flex={1}
              minWidth={250}
              size="$4"
            />
            
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <Select.Trigger width={180}>
                <Select.Value placeholder="Filter by Role" />
              </Select.Trigger>
              <Select.Content>
                <Select.Item index={0} value="all">All Roles</Select.Item>
                <Select.Item index={1} value="secretary">Secretary</Select.Item>
                <Select.Item index={2} value="joint_secretary">Joint Secretary</Select.Item>
                <Select.Item index={3} value="treasurer">Treasurer</Select.Item>
                <Select.Item index={4} value="ward_incharge">Ward Incharge</Select.Item>
                <Select.Item index={5} value="youth_wing_leader">Youth Wing Leader</Select.Item>
                <Select.Item index={6} value="women_wing_leader">Women Wing Leader</Select.Item>
                <Select.Item index={7} value="coordinator">Coordinator</Select.Item>
                <Select.Item index={8} value="volunteer">Volunteer</Select.Item>
              </Select.Content>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <Select.Trigger width={150}>
                <Select.Value placeholder="Status" />
              </Select.Trigger>
              <Select.Content>
                <Select.Item index={0} value="all">All Status</Select.Item>
                <Select.Item index={1} value="active">Active</Select.Item>
                <Select.Item index={2} value="inactive">Inactive</Select.Item>
                <Select.Item index={3} value="suspended">Suspended</Select.Item>
              </Select.Content>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <Select.Trigger width={150}>
                <Select.Value placeholder="Sort By" />
              </Select.Trigger>
              <Select.Content>
                <Select.Item index={0} value="score">By Score</Select.Item>
                <Select.Item index={1} value="name">By Name</Select.Item>
                <Select.Item index={2} value="joined">By Join Date</Select.Item>
              </Select.Content>
            </Select>
          </XStack>
        </YStack>
      </Card>

      {/* Results Count */}
      <Paragraph color="$gray11">
        Showing {filteredMembers.length} of {members.length} members
      </Paragraph>

      {/* Members List */}
      <YStack gap="$3">
        {filteredMembers.map((member) => (
          <Card
            key={member.id}
            elevation={2}
            padding="$4"
            pressStyle={{ scale: 0.98 }}
            onPress={() => navigate(`/party-members/${member.id}`)}
          >
            <YStack gap="$3">
              <XStack justifyContent="space-between" alignItems="flex-start">
                <YStack gap="$2" flex={1}>
                  <XStack gap="$2" alignItems="center" flexWrap="wrap">
                    <Paragraph fontSize="$6" fontWeight="bold">
                      {member.name}
                    </Paragraph>
                    {member.kpis.rank && member.kpis.rank <= 3 && (
                      <Paragraph fontSize="$5">
                        {member.kpis.rank === 1 ? '🥇' : member.kpis.rank === 2 ? '🥈' : '🥉'}
                      </Paragraph>
                    )}
                  </XStack>
                  
                  <XStack gap="$2" flexWrap="wrap">
                    <Card backgroundColor={getRoleColor(member.role)} padding="$2">
                      <Paragraph fontSize="$2" color="white" fontWeight="bold">
                        {member.designation || getRoleLabel(member.role)}
                      </Paragraph>
                    </Card>
                    <Card 
                      backgroundColor={member.status === 'active' ? '$green10' : '$gray10'} 
                      padding="$2"
                    >
                      <Paragraph fontSize="$2" color="white">
                        {member.status.toUpperCase()}
                      </Paragraph>
                    </Card>
                  </XStack>
                </YStack>
                
                <YStack alignItems="flex-end" gap="$1">
                  <Paragraph fontSize="$7" fontWeight="bold" color="$blue10">
                    {member.participationScore}
                  </Paragraph>
                  <Paragraph fontSize="$2" color="$gray11">Score</Paragraph>
                </YStack>
              </XStack>

              <XStack gap="$4" flexWrap="wrap">
                <Paragraph fontSize="$3" color="$gray11">
                  🆔 {member.membershipId}
                </Paragraph>
                <Paragraph fontSize="$3" color="$gray11">
                  📍 {member.area} {member.ward && `• ${member.ward}`}
                </Paragraph>
                <Paragraph fontSize="$3" color="$gray11">
                  📞 {member.phone}
                </Paragraph>
                <Paragraph fontSize="$3" color="$gray11">
                  📧 {member.email}
                </Paragraph>
              </XStack>

              {/* KPIs Summary */}
              <Card backgroundColor="$gray2" padding="$3">
                <XStack gap="$4" flexWrap="wrap" justifyContent="space-between">
                  <YStack gap="$1">
                    <Paragraph fontSize="$2" color="$gray11">Activities</Paragraph>
                    <Paragraph fontSize="$4" fontWeight="bold">{member.kpis.totalActivities}</Paragraph>
                  </YStack>
                  <YStack gap="$1">
                    <Paragraph fontSize="$2" color="$gray11">Voters Contacted</Paragraph>
                    <Paragraph fontSize="$4" fontWeight="bold">{member.kpis.votersContacted}</Paragraph>
                  </YStack>
                  <YStack gap="$1">
                    <Paragraph fontSize="$2" color="$gray11">Door-to-Door</Paragraph>
                    <Paragraph fontSize="$4" fontWeight="bold">{member.kpis.doorToDoorVisits}</Paragraph>
                  </YStack>
                  <YStack gap="$1">
                    <Paragraph fontSize="$2" color="$gray11">Attendance</Paragraph>
                    <Paragraph fontSize="$4" fontWeight="bold">{member.kpis.attendanceRate}%</Paragraph>
                  </YStack>
                  <YStack gap="$1">
                    <Paragraph fontSize="$2" color="$gray11">Last Active</Paragraph>
                    <Paragraph fontSize="$3" fontWeight="bold">
                      {new Date(member.kpis.lastActivityDate).toLocaleDateString()}
                    </Paragraph>
                  </YStack>
                </XStack>
              </Card>

              <XStack gap="$2">
                <Button size="$3" theme="blue" onPress={() => navigate(`/party-members/${member.id}`)}>
                  View Profile
                </Button>
                <Button size="$3" onPress={() => navigate(`/party-members/${member.id}/activities`)}>
                  Activity Log
                </Button>
                {canEdit('party_members', member.id) && (
                  <Button size="$3" onPress={() => navigate(`/party-members/${member.id}/edit`)}>
                    Edit
                  </Button>
                )}
              </XStack>
            </YStack>
          </Card>
        ))}
      </YStack>

      {filteredMembers.length === 0 && (
        <Card elevation={2} padding="$6">
          <YStack alignItems="center" gap="$2">
            <Paragraph fontSize="$6" color="$gray11">
              No members found
            </Paragraph>
            <Paragraph color="$gray11">
              Try adjusting your search or filters
            </Paragraph>
          </YStack>
        </Card>
      )}
    </YStack>
  );
};
