import React from "react";
import { View, Text, Button, StatusBar, Image } from "react-native";
import styles from "./styles";

const SCREEN_IMAGE_URI = "https://logos-world.net/wp-content/uploads/2020/04/star-wars-logo.png";

export default function Settings({ navigation }) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Image source={{ uri: SCREEN_IMAGE_URI }} style={styles.screenImage} onError={() => {}} />
      <Text>Settings Screen</Text>
      <Button title="Home" onPress={() => navigation.navigate("Home")} />
    </View>
  );
}
