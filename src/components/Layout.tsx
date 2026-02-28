import { ReactNode } from 'react';
import { XStack, YStack } from '@tamagui/stacks';
import { TopBar } from './TopBar';
import { Sidebar } from './Sidebar';

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <YStack height="100vh" width="100vw" backgroundColor="$background">
      <TopBar />
      <XStack flex={1} overflow="hidden">
        <Sidebar />
        <YStack flex={1} padding="$4" overflowY="scroll">
          {children}
        </YStack>
      </XStack>
    </YStack>
  );
};
