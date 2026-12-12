import React, { useState, useEffect } from "react";
import { View, Text, Button, StatusBar, ScrollView } from "react-native";
import styles from "./styles";
import LazyImage from "./LazyImage";

const PLANETS_API = "https://www.swapi.tech/api/planets";

export default function PlanetDetail({ navigation, route }) {
  const [planet, setPlanet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPlanet();
  }, []);

  const fetchPlanet = async () => {
    try {
      const response = await fetch(`${PLANETS_API}/${route.params.planetId}`);
      if (!response.ok) {
        throw new Error(`Error with status: ${response.status}`);
      }
      const json = await response.json();
      setPlanet(json.result);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    ["Climate", planet?.climate],
    ["Diameter", planet?.diameter],
    ["Atmosphere", planet?.atmosphere],
    ["Gravity", planet?.gravity],
    ["Temperature", planet?.temperature],
    ["Population", planet?.population],
    ["Moons", planet?.moons],
    ["Surface Pressure", planet?.surface_pressure],
    ["Orbital Period", planet?.orbital_period],
    ["Rotation Period", planet?.rotation_period],
    ["Length of Day", planet?.length_of_day],
    ["Length of Year", planet?.length_of_year],
  ];

  if (loading) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <Text>Fetching planet details...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <Text>Error fetching planet: {error}</Text>
        <Button title="Back" onPress={() => navigation.goBack()} />
      </View>
    );
  }

  const image = planet?.images?.[0]?.url;

  return (
    <ScrollView style={styles.detailContainer}>
      <StatusBar barStyle="dark-content" />
      {image ? (
        <LazyImage source={{ uri: image }} style={styles.screenImage} onError={() => {}} />
      ) : null}
      <Text style={styles.detailName}>{planet.name}</Text>
      <Text style={styles.description}>{planet.description}</Text>
      <View style={styles.statGrid}>
        {stats.map(([label, value]) => (
          <View key={label} style={styles.statCard}>
            <Text style={styles.statLabel}>{label}</Text>
            <Text style={styles.statValue}>{value ?? "N/A"}</Text>
          </View>
        ))}
      </View>
      <Button title="Back" onPress={() => navigation.goBack()} />
    </ScrollView>
  );
}
