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
    <YStack flex={1} alignItems="center" justifyContent="center" padding="$4" backgroundColor="$background">
      <Card elevation={2} width={400} padding="$6">
        <YStack gap="$4">
          <H2 textAlign="center">Login</H2>
          <form onSubmit={handleSubmit}>
            <YStack gap="$3">
              <Input
                placeholder="Email (try: admin@test.com, manager@test.com, user@test.com)"
                value={email}
                onChangeText={setEmail}
                size="$4"
              />
              <Input
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                size="$4"
              />
              <Button size="$4" theme="active" onPress={handleSubmit as any}>
                Login
              </Button>
            </YStack>
          </form>
          <Paragraph fontSize="$2" color="$gray10" textAlign="center">
            Try: admin@test.com, manager@test.com, or user@test.com
          </Paragraph>
        </YStack>
      </Card>
    </YStack>
  );
};
