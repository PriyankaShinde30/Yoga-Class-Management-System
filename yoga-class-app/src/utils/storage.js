import AsyncStorage from "@react-native-async-storage/async-storage";

export const saveToken = async (token) => {
  await AsyncStorage.setItem("token", token);
};

export const saveUser = async (user) => {
  await AsyncStorage.setItem("user", JSON.stringify(user));
};
