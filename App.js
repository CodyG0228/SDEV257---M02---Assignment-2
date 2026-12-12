import * as React from "react";
import { View, Text } from "react-native";
import { useNetworkState } from "expo-network";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "./Home";
import Settings from "./Settings";
import Planets from "./Planets";
import Films from "./Films";
import Spaceships from "./Spaceships";
import PlanetDetail from "./PlanetDetail";
import styles from "./styles";

const Stack = createNativeStackNavigator();

export default function App() {
  const { isConnected, isInternetReachable } = useNetworkState();

  if (isConnected === false || isInternetReachable === false) {
    return (
      <View style={styles.container}>
        <Text>I find your lack of internet connection disturbing...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Settings" component={Settings} />
        <Stack.Screen name="Planets" component={Planets} />
        <Stack.Screen name="Films" component={Films} />
        <Stack.Screen name="Spaceships" component={Spaceships} />
        <Stack.Screen name="PlanetDetail" component={PlanetDetail} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
