import React from "react";
import { View, Text, Button, StatusBar } from "react-native";
import styles from "./styles";
import LazyImage from "./LazyImage";

const SCREEN_IMAGE_URI = "https://logos-world.net/wp-content/uploads/2020/11/Star-Wars-Logo.png";

export default function Home({ navigation }) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <LazyImage source={{ uri: SCREEN_IMAGE_URI }} style={styles.screenImage} onError={() => {}} />
      <Text>Home Screen</Text>
      <Button title="Settings" onPress={() => navigation.navigate("Settings")} />
      <Button title="Planets" onPress={() => navigation.navigate("Planets")} />
      <Button title="Films" onPress={() => navigation.navigate("Films")} />
      <Button title="Spaceships" onPress={() => navigation.navigate("Spaceships")} />
    </View>
  );
}
