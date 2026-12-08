import { NativeTabs } from 'expo-router/native-tabs';

import { Colors } from '@/constants/theme';

// Native bottom tabs used on Android and iOS.
export default function AppTabs() {
  return (
    <NativeTabs
      backgroundColor={Colors.card}
      indicatorColor={Colors.cream}
      labelStyle={{ selected: { color: Colors.navy } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="explore">
        <NativeTabs.Trigger.Label>Explore</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/explore.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
