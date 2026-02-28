import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { YStack } from '@tamagui/stacks';
import { Input } from '@tamagui/input';
import { Button } from '@tamagui/button';
import { H2, Paragraph } from '@tamagui/text';
import { Card } from '@tamagui/card';
import { useAuth } from '@/contexts/AuthContext';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password);
    navigate('/dashboard');
  };

  return (
    <YStack flex={1} alignItems="center" justifyContent="center" padding="$4" backgroundColor="$blue2">
      <Card elevation={2} width={450} padding="$6">
        <YStack gap="$4">
          <YStack gap="$2" alignItems="center">
            <H2>MP Constituency Management</H2>
            <Paragraph color="$gray11">Sign in to continue</Paragraph>
          </YStack>
          
          <form onSubmit={handleSubmit}>
            <YStack gap="$3">
              <Input
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                size="$4"
                autoCapitalize="none"
              />
              <Input
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                size="$4"
              />
              <Button size="$4" theme="blue" onPress={handleSubmit as any}>
                Login
              </Button>
            </YStack>
          </form>
          
          <Card backgroundColor="$gray2" padding="$3">
            <Paragraph fontSize="$2" color="$gray11" textAlign="center" marginBottom="$2">
              Demo Accounts:
            </Paragraph>
            <YStack gap="$1">
              <Paragraph fontSize="$2" fontWeight="bold" color="$blue10">Leadership:</Paragraph>
              <Paragraph fontSize="$2" color="$gray11">• mp@test.com - MP (Full Access)</Paragraph>
              <Paragraph fontSize="$2" color="$gray11">• manager@test.com - Office Manager</Paragraph>
              <Paragraph fontSize="$2" color="$gray11">• coordinator@test.com - Party Coordinator</Paragraph>
              
              <Paragraph fontSize="$2" fontWeight="bold" color="$blue10" marginTop="$2">Party Members:</Paragraph>
              <Paragraph fontSize="$2" color="$gray11">• secretary@test.com - Secretary</Paragraph>
              <Paragraph fontSize="$2" color="$gray11">• joint.secretary@test.com - Joint Secretary</Paragraph>
              <Paragraph fontSize="$2" color="$gray11">• treasurer@test.com - Treasurer</Paragraph>
              <Paragraph fontSize="$2" color="$gray11">• ward@test.com - Ward Incharge</Paragraph>
              <Paragraph fontSize="$2" color="$gray11">• youth@test.com - Youth Wing Leader</Paragraph>
              <Paragraph fontSize="$2" color="$gray11">• women@test.com - Women Wing Leader</Paragraph>
              <Paragraph fontSize="$2" color="$gray11">• booth@test.com - Booth Agent</Paragraph>
              <Paragraph fontSize="$2" color="$gray11">• volunteer@test.com - Volunteer</Paragraph>
              
              <Paragraph fontSize="$2" fontWeight="bold" color="$blue10" marginTop="$2">Others:</Paragraph>
              <Paragraph fontSize="$2" color="$gray11">• staff@test.com - Staff Member</Paragraph>
              <Paragraph fontSize="$2" color="$gray11">• auditor@test.com - Auditor (Read-Only)</Paragraph>
            </YStack>
          </Card>
        </YStack>
      </Card>
    </YStack>
  );
};
