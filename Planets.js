import React, { useState, useEffect, useRef } from "react";
import { View, Text, Button, StatusBar, ScrollView, Modal, Animated, TextInput } from "react-native";
import styles from "./styles";
import SwipeableItem from "./SwipeableItem";
import LazyImage from "./LazyImage";

const PLANETS_API = "https://www.swapi.tech/api/planets";

const SCREEN_IMAGE_URI = "https://logos-world.net/wp-content/uploads/2020/11/Star-Wars-Logo.png";

export default function Planets({ navigation }) {
  const [planets, setPlanets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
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
      setPlanets(data.results);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredPlanets = planets.filter((planet) =>
    planet.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  const openModal = (text) => {
    setModalText(text);
    setModalVisible(true);
  };

  const closeModal = () => setModalVisible(false);

  const renderItem = (planet) => (
    <SwipeableItem
      key={planet.uid}
      onSwipeLeft={() => navigation.navigate("PlanetDetail", { planetId: planet.uid })}
      onSwipeRight={() => openModal(planet.name)}
      style={styles.swipeItem}
    >
      <Text style={styles.itemText}>{planet.name}</Text>
    </SwipeableItem>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <LazyImage source={{ uri: SCREEN_IMAGE_URI }} style={styles.screenImage} onError={() => {}} />
      {loading ? (
        <Text>Fetching Planets from SWAPI</Text>
      ) : error ? (
        <Text>Error fetching Planets from SWAPI: {error}</Text>
      ) : (
        <>
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search planets..."
              value={search}
              onChangeText={setSearch}
            />
          </View>
          <Animated.View style={[styles.headerWrapper, { opacity: fadeAnim }]}>
            <Text style={styles.header}>Star Wars Planets</Text>
          </Animated.View>
          <ScrollView contentContainerStyle={styles.listContainer}>
            {filteredPlanets.map(renderItem)}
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
