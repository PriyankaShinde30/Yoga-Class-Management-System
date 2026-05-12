import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import StudentsScreen from "../screens/admin/StudentsScreen";
import BatchesScreen from "../screens/admin/BatchesScreen";
import ProfileScreen from "../screens/common/ProfileScreen";
import DashboardScreen from "../screens/admin/AdminDashboard";
import FeesScreen from "../screens/admin/FeesScreen";
import AdminAnalyticsScreen from "../screens/admin/AdminAnalyticsScreen";

const Tab = createBottomTabNavigator();

export default function AdminTabs({ user }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#4CAF50",
        tabBarStyle: { height: 65 },

        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === "Dashboard") iconName = "home";
          else if (route.name === "Students") iconName = "people";
          else if (route.name === "Batches") iconName = "layers";
          else if (route.name === "Fees") iconName = "card";
          else if (route.name === "Profile") iconName = "person";
          else if (route.name === "Analytics") iconName = "analytics";
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Dashboard">
        {(props) => <DashboardScreen {...props} user={user} />}
      </Tab.Screen>

      <Tab.Screen name="Students">
        {(props) => <StudentsScreen {...props} user={user} />}
      </Tab.Screen>

      <Tab.Screen name="Batches">
        {(props) => <BatchesScreen {...props} user={user} />}
      </Tab.Screen>

      <Tab.Screen name="Fees">
        {(props) => <FeesScreen {...props} user={user} />}
      </Tab.Screen>

      <Tab.Screen name="Profile">
        {(props) => <ProfileScreen {...props} user={user} />}
      </Tab.Screen>
      <Tab.Screen name="Analytics" component={AdminAnalyticsScreen} />
    </Tab.Navigator>
  );
}
