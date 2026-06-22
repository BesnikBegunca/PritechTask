import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Screens
import TaskListScreen from "./src/screens/TaskListScreen";

// Types (optional but good practice)
export type RootStackParamList = {
  Tasks: undefined;
  "Add Task": undefined;
  Details: { task: any };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Tasks"
        screenOptions={{
          headerTitleAlign: "center",
        }}
      >
        <Stack.Screen
          name="Tasks"
          component={TaskListScreen}
          options={{ title: "My Tasks" }}
        />

      
      </Stack.Navigator>
    </NavigationContainer>
  );
}