import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { Ionicons } from "@expo/vector-icons";

import StudentDashboard from "../screens/student/StudentHomeScreen";

import AttendanceScreen from "../screens/student/AttendanceScreen";

import FeesScreen from "../screens/student/FeesScreen";

import ProfileScreen from "../screens/common/ProfileScreen";

const Tab = createBottomTabNavigator();

export default function StudentTabs({ route }) {
  // GET USER

  const user = route.params?.user;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: "#4CAF50",

        tabBarStyle: {
          height: 64,

          paddingBottom: 6,

          paddingTop: 6,
        },

        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === "Home") iconName = "home";
          else if (route.name === "Attendance") iconName = "checkmark-circle";
          else if (route.name === "Fees") iconName = "cash";
          else if (route.name === "Profile") iconName = "person";

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      {/* HOME */}

      <Tab.Screen name="Home">
        {(props) => <StudentDashboard {...props} user={user} />}
      </Tab.Screen>

      {/* ATTENDANCE */}

      <Tab.Screen name="Attendance" component={AttendanceScreen} />

      {/* FEES */}

      <Tab.Screen name="Fees" component={FeesScreen} />

      {/* PROFILE */}

      <Tab.Screen name="Profile">
        {(props) => <ProfileScreen {...props} user={user} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
