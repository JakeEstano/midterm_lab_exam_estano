import { Ionicons } from '@expo/vector-icons';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { Drawer } from 'expo-router/drawer';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppState } from '@/contexts/app-state';

function DrawerContent(props: any) {
  const { colors, setAuthenticated } = useAppState();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleLogout = () => {
    setAuthenticated(false);
    router.replace('/(auth)');
  };

  return (
    <View
      style={[
        styles.drawerContainer,
        { backgroundColor: '#FFFFFF', paddingTop: insets.top },
      ]}>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={[styles.scrollContent, { paddingTop: 16 }]}
        style={{ backgroundColor: '#FFFFFF' }}>
        <Text style={[styles.drawerTitle, { color: colors.text }]}>Drawer Menus</Text>
        <View style={[styles.titleDivider, { borderBottomColor: colors.border }]} />
        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      <View
        style={[
          styles.bottomArea,
          {
            borderTopColor: colors.border,
            paddingBottom: insets.bottom > 0 ? insets.bottom : 14,
          },
        ]}>
        <Pressable onPress={handleLogout} style={styles.logoutPressable}>
          <Ionicons name="log-out-outline" size={20} color={colors.danger} />
          <Text style={[styles.logoutText, { color: colors.danger }]}>Logout</Text>
        </Pressable>
      </View>
    </View>
  );
}

export default function DrawerLayout() {
  const { colors } = useAppState();

  return (
    <Drawer
      drawerContent={(props) => <DrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: { backgroundColor: '#FFFFFF', width: 320 },
        drawerActiveTintColor: colors.primary,
        drawerInactiveTintColor: colors.text,
        drawerActiveBackgroundColor: '#BFEFFF',
        drawerItemStyle: {
          marginHorizontal: 12,
          marginVertical: 6,
          borderRadius: 28,
          minHeight: 52,
          paddingVertical: 0,
          paddingHorizontal: 8,
        },
        drawerLabelStyle: {
          fontSize: 16,
          fontWeight: '600',
          marginLeft: 6,
        },
      }}>
      <Drawer.Screen
        name="(tabs)"
        options={{
          title: 'Home Dashboard',
          drawerIcon: ({ color }) => <Ionicons name="home-outline" size={22} color={color} />,
        }}
      />
      <Drawer.Screen
        name="profile"
        options={{
          title: 'My Profile',
          drawerIcon: ({ color }) => <Ionicons name="people-outline" size={22} color={color} />,
        }}
      />
      <Drawer.Screen name="logout" options={{ drawerItemStyle: { display: 'none' } }} />
      <Drawer.Screen name="account-details" options={{ drawerItemStyle: { display: 'none' } }} />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 24,
    paddingHorizontal: 0,
    paddingBottom: 16,
  },
  drawerTitle: {
    fontSize: 24,
    fontWeight: '800',
    marginHorizontal: 16,
    marginBottom: 12,
  },
  titleDivider: {
    borderBottomWidth: 1,
    marginBottom: 10,
  },
  bottomArea: {
    borderTopWidth: 1,
    paddingHorizontal: 20,
    paddingTop: 14,
  },
  logoutPressable: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoutText: {
    fontSize: 18,
    fontWeight: '700',
  },
});
