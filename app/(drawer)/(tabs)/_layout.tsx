import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { FloatingScanTab, useBottomTabOptions } from '@/components/bottom-tabs-style';

export default function TabsLayout() {
  const screenOptions = useBottomTabOptions();

  return (
    <Tabs screenOptions={screenOptions}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color }) => <Ionicons name="home-outline" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="scan"
        options={{
          title: 'Scan',
          tabBarLabel: '',
          tabBarIcon: ({ color, focused }) => <FloatingScanTab color={color} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color }) => <Ionicons name="settings-outline" size={24} color={color} />,
        }}
      />
      <Tabs.Screen name="details" options={{ href: null }} />
    </Tabs>
  );
}
