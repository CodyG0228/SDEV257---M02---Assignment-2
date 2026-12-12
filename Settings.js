import React from "react";
import { View, Text, Button, StatusBar } from "react-native";
import styles from "./styles";
import LazyImage from "./LazyImage";

const SCREEN_IMAGE_URI = "https://logos-world.net/wp-content/uploads/2020/11/Star-Wars-Logo.png";

export default function Settings({ navigation }) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <LazyImage source={{ uri: SCREEN_IMAGE_URI }} style={styles.screenImage} onError={() => {}} />
      <Text>Settings Screen</Text>
      <Button title="Home" onPress={() => navigation.navigate("Home")} />
    </View>
  );
}
