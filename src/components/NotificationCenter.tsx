import { useState, useEffect } from 'react';
import { YStack, XStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';
import { useNavigate } from 'react-router-dom';
import { MockDataService } from '@/services/mock-data.service';
import type { Notification } from '@/types/notification.types';

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationCenter = ({ isOpen, onClose }: NotificationCenterProps) => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    if (isOpen) {
      const data = MockDataService.getNotifications();
      setNotifications(data);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const getNotificationIcon = (type: string) => {
    const icons: Record<string, string> = {
      complaint_assigned: '📋',
      sla_breach: '⚠️',
      task_deadline: '⏰',
      event_update: '📅',
      system: 'ℹ️',
      info: 'ℹ️',
    };
    return icons[type] || 'ℹ️';
  };

  const handleNotificationClick = (notification: Notification) => {
    if (notification.link) {
      navigate(notification.link);
      onClose();
    }
  };

  return (
    <YStack
      position="absolute"
      top={60}
      right={20}
      width={400}
      maxHeight={600}
      backgroundColor="white"
      borderRadius="$4"
      elevation={8}
      zIndex={2000}
      overflow="scroll"
    >
      <XStack
        padding="$4"
        justifyContent="space-between"
        alignItems="center"
        borderBottomWidth={1}
        borderBottomColor="$gray6"
      >
        <Paragraph fontSize="$5" fontWeight="bold">
          Notifications
        </Paragraph>
        <Button size="$2" onPress={onClose}>
          ✕
        </Button>
      </XStack>

      <YStack padding="$2" gap="$2">
        {notifications.map((notification) => (
          <Card
            key={notification.id}
            padding="$3"
            backgroundColor={notification.read ? '$gray2' : '$blue2'}
            pressStyle={{ scale: 0.98 }}
            onPress={() => handleNotificationClick(notification)}
          >
            <YStack gap="$2">
              <XStack gap="$2" alignItems="center">
                <Paragraph fontSize="$4">
                  {getNotificationIcon(notification.type)}
                </Paragraph>
                <Paragraph fontWeight="bold" flex={1}>
                  {notification.title}
                </Paragraph>
              </XStack>
              <Paragraph fontSize="$3" color="$gray11">
                {notification.message}
              </Paragraph>
              <Paragraph fontSize="$2" color="$gray10">
                {new Date(notification.createdAt).toLocaleString()}
              </Paragraph>
            </YStack>
          </Card>
        ))}

        {notifications.length === 0 && (
          <Card padding="$6">
            <Paragraph textAlign="center" color="$gray11">
              No notifications
            </Paragraph>
          </Card>
        )}
      </YStack>

      {notifications.length > 0 && (
        <XStack
          padding="$3"
          justifyContent="center"
          borderTopWidth={1}
          borderTopColor="$gray6"
        >
          <Button size="$3" theme="blue">
            Mark All as Read
          </Button>
        </XStack>
      )}
    </YStack>
  );
};
