import React, { useState, useEffect, useRef } from "react";
import { View, Text, Button, StatusBar, ScrollView, Modal, Animated, Image } from "react-native";
import styles from "./styles";
import SwipeableItem from "./SwipeableItem";

const PLANETS_API = "https://www.swapi.tech/api/planets";

const SCREEN_IMAGE_URI = "https://logos-world.net/wp-content/uploads/2020/04/star-wars-logo.png";

export default function Planets({ navigation }) {
  const [planets, setPlanets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalText, setModalText] = useState("");
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (!loading) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: false,
      }).start();
    }
  }, [loading, fadeAnim]);

  const fetchData = async () => {
    try {
      const response = await fetch(PLANETS_API);
      if (!response.ok) {
        throw new Error(`Error with status: ${response.status}`);
      }
      const data = await response.json();
      setPlanets(data.results.map((planet) => planet.name));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const openModal = (text) => {
    setModalText(text);
    setModalVisible(true);
  };

  const closeModal = () => setModalVisible(false);

  const renderItem = (item) => (
    <SwipeableItem key={item} onSwipe={() => openModal(item)} style={styles.swipeItem}>
      <Text style={styles.itemText}>{item}</Text>
    </SwipeableItem>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Image source={{ uri: SCREEN_IMAGE_URI }} style={styles.screenImage} onError={() => {}} />
      {loading ? (
        <Text>Fetching Planets from SWAPI</Text>
      ) : error ? (
        <Text>Error fetching Planets from SWAPI: {error}</Text>
      ) : (
        <>
          <Animated.View style={[styles.headerWrapper, { opacity: fadeAnim }]}>
            <Text style={styles.header}>Star Wars Planets</Text>
          </Animated.View>
          <ScrollView contentContainerStyle={styles.listContainer}>
            {planets.map(renderItem)}
          </ScrollView>
          <Button title="Home" onPress={() => navigation.navigate("Home")} />
        </>
      )}
      <Modal visible={modalVisible} transparent animationType="fade" onRequestClose={closeModal}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalText}>{modalText}</Text>
            <Button title="Close" onPress={closeModal} />
          </View>
        </View>
      </Modal>
    </View>
  );
}
