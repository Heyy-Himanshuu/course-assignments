import { Tabs, TabList, TabSlot, TabTrigger, TabTriggerSlotProps } from 'expo-router/ui';
import { Pressable, StyleSheet, Text } from 'react-native';

import { Colors, Spacing } from '@/constants/theme';

// Web version of the tabs (native tabs do not exist in a browser).
// The screen fills the space and the tab bar sits at the bottom.
export default function AppTabs() {
  return (
    <Tabs style={styles.root}>
      <TabSlot style={styles.slot} />
      <TabList style={styles.tabList}>
        <TabTrigger name="home" href="/" asChild>
          <TabButton>Home</TabButton>
        </TabTrigger>
        <TabTrigger name="explore" href="/explore" asChild>
          <TabButton>Explore</TabButton>
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

// ref is left out because its type does not match Pressable's ref.
function TabButton({ children, isFocused, ref, ...props }: TabTriggerSlotProps) {
  return (
    <Pressable {...props} style={styles.tabButton}>
      <Text style={[styles.tabLabel, isFocused && styles.tabLabelFocused]}>{children}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  slot: {
    flex: 1,
  },
  tabList: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: Colors.card,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingVertical: Spacing.two,
  },
  tabButton: {
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.five,
  },
  tabLabel: {
    fontSize: 14,
    color: Colors.textMuted,
  },
  tabLabelFocused: {
    color: Colors.navy,
    fontWeight: '700',
  },
});
