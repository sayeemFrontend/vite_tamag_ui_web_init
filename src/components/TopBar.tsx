import { useState } from 'react';
import { XStack, YStack } from '@tamagui/stacks';
import { Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { NotificationCenter } from './NotificationCenter';

export const TopBar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <XStack
        backgroundColor="$blue10"
        padding="$3"
        alignItems="center"
        justifyContent="space-between"
        borderBottomWidth={1}
        borderBottomColor="$gray6"
      >
        <Paragraph fontSize="$6" fontWeight="bold" color="white">
          MP Constituency Management
        </Paragraph>

        <XStack gap="$3" alignItems="center">
          {/* Notifications */}
          <Button
            size="$3"
            backgroundColor="$blue8"
            onPress={() => setShowNotifications(!showNotifications)}
          >
            🔔 Notifications
          </Button>

          {/* Profile Menu */}
          <XStack position="relative">
            <Button
              size="$3"
              onPress={() => setShowMenu(!showMenu)}
              backgroundColor="$blue8"
            >
              {user?.name} ({user?.role?.replace('_', ' ')})
            </Button>

            {showMenu && (
              <YStack
                position="absolute"
                top={45}
                right={0}
                backgroundColor="white"
                borderRadius="$2"
                padding="$2"
                gap="$2"
                minWidth={200}
                elevation={4}
                zIndex={1000}
              >
                <Button
                  size="$3"
                  onPress={() => {
                    setShowMenu(false);
                    navigate('/profile');
                  }}
                >
                  View Profile
                </Button>
                <Button
                  size="$3"
                  onPress={() => {
                    setShowMenu(false);
                    navigate('/edit-profile');
                  }}
                >
                  Edit Profile
                </Button>
                <Button
                  size="$3"
                  onPress={() => {
                    setShowMenu(false);
                    navigate('/change-password');
                  }}
                >
                  Change Password
                </Button>
                <Button
                  size="$3"
                  theme="red"
                  onPress={handleLogout}
                >
                  Logout
                </Button>
              </YStack>
            )}
          </XStack>
        </XStack>
      </XStack>

      <NotificationCenter
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
      />
    </>
  );
};
