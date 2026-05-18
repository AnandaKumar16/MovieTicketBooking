import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  ScrollView,
} from "react-native";

import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import Ionicons from "react-native-vector-icons/Ionicons";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import { useNavigation } from "@react-navigation/native";

const movies = [
  {
    id: "1",
    name: "DHURANDHAR THE REV...",
    lang: "Tamil",
    image: require("../assets/images/DHURANDHAR.jpg"),
    type: "Action",
    lang: "A . Tamil"
  },
  {
    id: "2",
    name: "PROJECT HAIL MARY",
    lang: "English",
    image: require("../assets/images/hail-mary.jpg"),
    type: "SciFI",
    lang: "UA 13+ . English"
  },
  {
    id: "3",
    name: "DACOIT",
    lang: "Hindi",
    image: require("../assets/images/Dacoit.jpg"),
    type: "Action",
    lang: "UA 13+ . Telugu"
  },
  {
    id: "4",
    name: "TN - 2026",
    lang: "Tamil",
    image: require("../assets/images/TN-2026.jpg"),
    type: "Horror",
    lang: "UA 13+ . Tamil"
  },
  {
    id: "5",
    name: "LEADER",
    lang: "Tamil",
    image: require("../assets/images/LEADER.jpg"),
    type: "Drama",
    lang: "UA 16+ . Tamil"
  },
  {
    id: "6",
    name: "VAAZHA -II",
    lang: "Tamil",
    image: require("../assets/images/VAAZHA-II.jpg"),
    type: "Comedy",
    lang: "UA 13+ . Malayalam"
  },
  {
    id: "7",
    name: "HAPPY RAJ",
    lang: "Tamil",
    image: require("../assets/images/happy-raj.png"),
    type: "Comedy",
    lang: "UA 7+ . Tamil"
  },
  {
    id: "8",
    name: "YOUTH",
    lang: "Tamil",
    image: require("../assets/images/YOUTH.jpg"),
    type: "Romance",
    lang: "UA  13+ . Tamil"
  },
];

const MoviesHomeScreen = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const renderMovie = ({ item }) => {
    return (
      
      <View style={styles.card}>

        <TouchableOpacity
        onPress={() =>
          navigation.navigate("MovieInfoScreen", {movie: item, image : item.image})
        }> 
      
        <Image source={item.image} style={styles.image} />
        </TouchableOpacity>
      
        <TouchableOpacity style={styles.playIcon}>
          <Ionicons name="play" size={20} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.movieName}>{item.name}</Text>

        <Text style={styles.langText}>{item.lang}
        </Text>

        <View style={styles.genreBox}>
          <Text style={styles.genreText}>{item.type}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        { paddingBottom: insets.bottom },
      ]}
      edges={["top", "bottom"]}
    >
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.helloText}>
            Hey! Ananda Kumar
          </Text>

          <View style={styles.locationRow}>
            <Ionicons
              name="location-sharp"
              size={14}
            />
            <Text style={styles.locationText}>
              Pondicherry
            </Text>
          </View>
        </View>

        <View style={styles.iconsRow}>
          <Ionicons name="search" size={22} />
          <Ionicons
            name="notifications-outline"
            size={22}
          />
          <MaterialIcons
            name="qr-code-scanner"
            size={22}
          />
          <FontAwesome
            name="user-circle"
            size={24}
          />
        </View>
      </View>

      {/* TAB SWITCH */}
      <View style={styles.tabs}>
        <TouchableOpacity style={styles.activeTab}>
          <Text style={styles.activeTabText}>
            MOVIES
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tab}>
          <Text style={styles.tabText}>
            FOOD
          </Text>
        </TouchableOpacity>
      </View>

      {/* CONTENT */}
      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {/* BANNER */}
        <Image
          source={{
            uri:
              "https://i.ytimg.com/vi/jFgVXg4G_Rk/maxresdefault.jpg",
          }}
          style={styles.banner}
          resizeMode="cover"
        />

        {/* MOVIE GRID */}
        <FlatList
          data={movies}
          renderItem={renderMovie}
          numColumns={2}
          scrollEnabled={false}
          columnWrapperStyle={{
            justifyContent: "space-between",
          }}
          keyExtractor={(item) => item.id}
        />

        <Text style={styles.footerText}>
          That's all we've got!
        </Text>
      </ScrollView>

      {/* FLOAT FILTER BUTTON */}
      <TouchableOpacity style={styles.filterBtn}>
        <Ionicons
          name="options"
          size={24}
          color="#000"
        />
      </TouchableOpacity>

      {/* BOTTOM NAV BAR */}
      <View style={styles.bottomNav}>
        <Ionicons
          name="home"
          size={24}
          color="#ff4b11"
        />
        <MaterialIcons
          name="local-movies"
          size={24}
          color="gray"
        />
        <Ionicons
          name="star-outline"
          size={24}
          color="gray"
        />
        <MaterialIcons
          name="movie-filter"
          size={24}
          color="gray"
        />
        <Ionicons
          name="menu"
          size={24}
          color="gray"
        />
      </View>
    </SafeAreaView>
  );
};

export default MoviesHomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
  },

  helloText: {
    fontSize: 18,
    fontWeight: "600",
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  locationText: {
    marginLeft: 5,
    color: "gray",
  },

  iconsRow: {
    flexDirection: "row",
    gap: 15,
  },

  tabs: {
    flexDirection: "row",
    margin: 10,
    borderRadius: 10,
    backgroundColor: "#eee",
  },

  activeTab: {
    flex: 1,
    backgroundColor: "#ff4b11",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
  },

  activeTabText: {
    color: "#fff",
    fontWeight: "bold",
  },

  tab: {
    flex: 1,
    padding: 10,
    alignItems: "center",
  },

  tabText: {
    color: "gray",
  },

  banner: {
    height: 180,
    margin: 15,
    borderRadius: 10,
  },

  card: {
    flex: 1,
    margin: 10,
  },

  image: {
    height: 220,
    borderRadius: 15,
    width: "100%",
  },

  playIcon: {
    position: "absolute",
    right: 10,
    top: 10,
    backgroundColor: "black",
    padding: 5,
    borderRadius: 20,
  },

  movieName: {
    fontWeight: "bold",
    marginTop: 5,
  },

  langText: {
    color: "gray",
    fontSize: 12,
  },

  genreBox: {
    borderWidth: 1,
    borderRadius: 5,
    padding: 3,
    marginTop: 4,
    alignSelf: "flex-start",
  },

  genreText: {
    fontSize: 10,
  },

  footerText: {
    textAlign: "center",
    marginVertical: 20,
    color: "gray",
  },

  filterBtn: {
    position: "absolute",
    right: 20,
    bottom: 110,
    backgroundColor: "#ff4b11",
    padding: 15,
    borderRadius: 40,
  },

  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 15,
    borderTopWidth: 0.5,
    borderColor: "#ddd",
  },
});