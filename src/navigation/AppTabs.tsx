import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { AnalyticsScreen } from '../features/analytics/screens/AnalyticsScreen';
import { DashboardScreen } from '../features/dashboard/screens/DashboardScreen';
import { ProfileScreen } from '../features/profile/screens/ProfileScreen';
import { theme } from '../theme';
import type { AppTabParamList } from './navigation.types';
import { ExpensesNavigator } from './ExpensesNavigator';

const Tabs = createBottomTabNavigator<AppTabParamList>();

/** Registers the authenticated bottom-tab application shell. */
export function AppTabs() {
  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        lazy: true,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textMuted,
        tabBarIcon: ({ color, focused, size }) => (
          <Ionicons color={color} name={getTabIcon(route.name, focused)} size={size} />
        ),
      })}
    >
      <Tabs.Screen component={DashboardScreen} name="Dashboard" />
      <Tabs.Screen component={ExpensesNavigator} name="Expenses" />
      <Tabs.Screen component={AnalyticsScreen} name="Analytics" />
      <Tabs.Screen component={ProfileScreen} name="Profile" />
    </Tabs.Navigator>
  );
}

function getTabIcon(route: keyof AppTabParamList, focused: boolean) {
  const icons = {
    Dashboard: focused ? 'home' : 'home-outline',
    Expenses: focused ? 'receipt' : 'receipt-outline',
    Analytics: focused ? 'bar-chart' : 'bar-chart-outline',
    Profile: focused ? 'person' : 'person-outline',
  } as const;

  return icons[route];
}
