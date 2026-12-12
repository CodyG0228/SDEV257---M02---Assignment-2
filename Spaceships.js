import React, { useState, useEffect, useRef } from "react";
import { View, Text, Button, StatusBar, ScrollView, Modal, Animated, TextInput } from "react-native";
import styles from "./styles";
import SwipeableItem from "./SwipeableItem";
import LazyImage from "./LazyImage";

const SPACESHIPS_API = "https://www.swapi.tech/api/starships";

const SCREEN_IMAGE_URI = "https://logos-world.net/wp-content/uploads/2020/11/Star-Wars-Logo.png";

export default function Spaceships({ navigation }) {
  const [spaceships, setSpaceships] = useState([]);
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
      const response = await fetch(SPACESHIPS_API);
      if (!response.ok) {
        throw new Error(`Error with status: ${response.status}`);
      }
      const data = await response.json();
      setSpaceships(data.results);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredSpaceships = spaceships.filter((ship) =>
    ship.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  const openModal = (text) => {
    setModalText(text);
    setModalVisible(true);
  };

  const closeModal = () => setModalVisible(false);

  const renderItem = (ship) => (
    <SwipeableItem key={ship.id} onSwipeRight={() => openModal(ship.name)} style={styles.swipeItem}>
      <Text style={styles.itemText}>{ship.name}</Text>
    </SwipeableItem>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <LazyImage source={{ uri: SCREEN_IMAGE_URI }} style={styles.screenImage} onError={() => {}} />
      {loading ? (
        <Text>Loading Spaceships from SWAPI</Text>
      ) : error ? (
        <Text>Error fetching data: {error}</Text>
      ) : (
        <>
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search spaceships..."
              value={search}
              onChangeText={setSearch}
            />
          </View>
          <Animated.View style={[styles.headerWrapper, { opacity: fadeAnim }]}>
            <Text style={styles.header}>Star Wars Spaceships</Text>
          </Animated.View>
          <ScrollView contentContainerStyle={styles.listContainer}>
            {filteredSpaceships.map(renderItem)}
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
