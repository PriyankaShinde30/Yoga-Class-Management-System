import { createNativeStackNavigator } from "@react-navigation/native-stack";
import StudentTabs from "./StudentTabs";
import NotificationsScreen from "../screens/student/NotificationScreen";

const Stack = createNativeStackNavigator();

export default function StudentStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Tabs"
        component={StudentTabs}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Notifications"
        component={NotificationsScreen}
        options={{ title: "Notifications" }}
      />
    </Stack.Navigator>
  );
}
