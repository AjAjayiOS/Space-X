import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import LaunchListScreen from "./src/screens/LaunchListScreen";
import LaunchDetailsScreen from "./src/screens/LaunchDetailsScreen";
import LaunchMapScreen from "./src/screens/LaunchMapScreen";

export type RootStackParamList = {
  LaunchList: undefined;
  LaunchDetails: { launchId: string };
  LaunchMap: { launchpadId: string };
};

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="LaunchList">
        <Stack.Screen
          name="LaunchList"
          component={LaunchListScreen}
          options={{ title: "SpaceX Launches" }}
        />
        <Stack.Screen
          name="LaunchDetails"
          component={LaunchDetailsScreen}
          options={{ title: "Launch Details" }}
        />
        <Stack.Screen
          name="LaunchMap"
          component={LaunchMapScreen}
          options={{ title: "Launchpad Location" }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
