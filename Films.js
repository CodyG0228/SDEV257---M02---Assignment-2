import React, { useState, useEffect, useRef } from "react";
import { View, Text, Button, StatusBar, ScrollView, Modal, Animated, TextInput } from "react-native";
import styles from "./styles";
import SwipeableItem from "./SwipeableItem";
import LazyImage from "./LazyImage";

const FILMS_API = "https://www.swapi.tech/api/films";

const SCREEN_IMAGE_URI = "https://logos-world.net/wp-content/uploads/2020/11/Star-Wars-Logo.png";

export default function Films({ navigation }) {
  const [films, setFilms] = useState([]);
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
      const response = await fetch(FILMS_API);
      if (!response.ok) {
        throw new Error("Error response from server...");
      }
      const data = await response.json();

      const resultsArray = Array.isArray(data?.result)
        ? data.result
        : Array.isArray(data?.results)
          ? data.results
          : [];

      setFilms(
        resultsArray.map((film) => ({
          id: film.id,
          title: film?.properties?.title ?? film?.title ?? "Untitled",
        }))
      );
    } catch (e) {
      setError("Couldn't fetch movies from SWAPI");
    } finally {
      setLoading(false);
    }
  };

  const filteredFilms = films.filter((film) =>
    film.title.toLowerCase().includes(search.trim().toLowerCase())
  );

  const openModal = (text) => {
    setModalText(text);
    setModalVisible(true);
  };

  const closeModal = () => setModalVisible(false);

  const renderItem = (film) => (
    <SwipeableItem key={film.id} onSwipeRight={() => openModal(film.title)} style={styles.swipeItem}>
      <Text style={styles.itemText}>{film.title}</Text>
    </SwipeableItem>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <LazyImage source={{ uri: SCREEN_IMAGE_URI }} style={styles.screenImage} onError={() => {}} />
      {loading ? (
        <Text>Returning (pun) Films</Text>
      ) : error ? (
        <Text>Ran into an issue: {error}</Text>
      ) : (
        <>
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search films..."
              value={search}
              onChangeText={setSearch}
            />
          </View>
          <Animated.View style={[styles.headerWrapper, { opacity: fadeAnim }]}>
            <Text style={styles.header}>Star Wars Movies</Text>
          </Animated.View>
          <ScrollView contentContainerStyle={styles.listContainer}>
            {filteredFilms.map(renderItem)}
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
