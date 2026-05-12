import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AdminTabs from "./AdminTabs";
import AddBatchScreen from "../screens/admin/AddBatchScreen";
import AddStudentScreen from "../screens/admin/AddStudentScreen";

const Stack = createNativeStackNavigator();

export default function AdminStack({ route }) {
  const user = route?.params?.user;

  return (
    <Stack.Navigator
      initialRouteName="AdminTabs" // ✅ IMPORTANT
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="AdminTabs">
        {(props) => <AdminTabs {...props} user={user} />}
      </Stack.Screen>

      <Stack.Screen name="AddBatch" component={AddBatchScreen} />
      <Stack.Screen name="AddStudent" component={AddStudentScreen} />
    </Stack.Navigator>
  );
}
