import { useState } from 'react';
import { YStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, Paragraph } from '@tamagui/text';
import { Input } from '@tamagui/input';
import { Button } from '@tamagui/button';
import { useNavigate } from 'react-router-dom';

export const ChangePassword = () => {
  const navigate = useNavigate();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleChangePassword = () => {
    if (newPassword !== confirmPassword) {
      alert('New passwords do not match!');
      return;
    }
    // TODO: Implement password change logic
    alert('Password changed successfully!');
    navigate('/profile');
  };

  return (
    <YStack gap="$4" maxWidth={600}>
      <Card elevation={2} padding="$4">
        <YStack gap="$4">
          <H1>Change Password</H1>
          
          <YStack gap="$2">
            <Paragraph fontWeight="bold">Current Password</Paragraph>
            <Input
              value={currentPassword}
              onChangeText={setCurrentPassword}
              secureTextEntry
              size="$4"
              placeholder="Enter current password"
            />
          </YStack>

          <YStack gap="$2">
            <Paragraph fontWeight="bold">New Password</Paragraph>
            <Input
              value={newPassword}
              onChangeText={setNewPassword}
              secureTextEntry
              size="$4"
              placeholder="Enter new password"
            />
          </YStack>

          <YStack gap="$2">
            <Paragraph fontWeight="bold">Confirm New Password</Paragraph>
            <Input
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              size="$4"
              placeholder="Confirm new password"
            />
          </YStack>

          <YStack gap="$3" marginTop="$3">
            <Button size="$4" theme="blue" onPress={handleChangePassword}>
              Change Password
            </Button>
            <Button size="$4" onPress={() => navigate('/profile')}>
              Cancel
            </Button>
          </YStack>
        </YStack>
      </Card>
    </YStack>
  );
};
