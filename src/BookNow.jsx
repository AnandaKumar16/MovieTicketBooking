import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Modal,
  Pressable,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { SafeAreaView } from "react-native-safe-area-context";

const today = new Date();
const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const BookNow = () => {
  const navigation = useNavigation();
  const [visible, setVisible] = useState(false);

  const currentDay = days[today.getDay()];
  const currentDate = today.getDate();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.movieTitle}>DHURANDHAR THE REVENGE</Text>
          <Text style={styles.subTitle}>Action, Drama • Tamil</Text>
        </View>

        {/* Date Section */}
        <View style={styles.dateBox}>
          <Text style={styles.day}>{currentDay}</Text>
          <Text style={styles.date}>{currentDate} Today</Text>
        </View>

        {/* Theatre Section */}
        <View style={styles.theatreContainer}>
          <Text style={styles.theatreName}>
            PVR Providence Mall Pondicherry
          </Text>

          <TouchableOpacity
            onPress={() => setVisible(true)}
            style={styles.timeBox}
          >
            <Text style={styles.language}>TAMIL</Text>
            <Text style={styles.time}>09:35 PM</Text>
          </TouchableOpacity>
        </View>

        {/* Pick Time Section */}
        <View style={styles.pickTimeContainer}>
          <Text style={styles.pickTitle}>
            Unable to spot the right showtime?
          </Text>

          <Text style={styles.pickSubtitle}>
            Let us know your preferred showtime
          </Text>

          <TouchableOpacity style={styles.pickButton}>
            <Text style={styles.pickButtonText}>Pick Your Time</Text>
          </TouchableOpacity>
        </View>

        {/* Also Playing */}
        <Text style={styles.alsoPlaying}>Also Playing</Text>

        <View style={styles.movieRow}>
          <MovieCard
            title="LOVE INSURANCE"
            image={require("../assets/images/banner.webp")}
          />

          <MovieCard
            title="PROJECT HAIL MARY"
            image={require("../assets/images/hail-mary.jpg")}
          />

          <MovieCard
            title="YOUTH"
            image={require("../assets/images/YOUTH.jpg")}
          />
        </View>
      </ScrollView>

      {/* Floating Filter Button */}
      <TouchableOpacity style={styles.filterBtn}>
        <Ionicons name="options" size={24} color="#000" />
      </TouchableOpacity>

      {/* 🔥 Popup Modal */}
      <Modal transparent visible={visible} animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.popup}>

            <Text style={styles.message}>
              This movie has been rated 'A' and is for audiences above the age
              of 18. Please carry valid ID. No refund once booked.
            </Text>

            <View style={styles.buttonRow}>
              <Pressable
                style={styles.cancelBtn}
                onPress={() => setVisible(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>

              <Pressable
                style={styles.acceptBtn}
                onPress={() => {
                  setVisible(false);
                  navigation.navigate("BookingScreen");
                }}
              >
                <Text style={styles.acceptText}>Accept</Text>
              </Pressable>
            </View>

          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
};

const MovieCard = ({ image, title }) => {
  return (
    <View style={styles.card}>
      <Image source={image} style={styles.poster} />
      <Text numberOfLines={1} style={styles.cardText}>
        {title}
      </Text>
    </View>
  );
};

export default BookNow;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  header: {
    padding: 15,
  },

  movieTitle: {
    fontSize: 22,
    fontWeight: "bold",
  },

  subTitle: {
    color: "gray",
    marginTop: 4,
  },

  dateBox: {
    backgroundColor: "#F5F5DC",
    padding: 12,
    marginHorizontal: 15,
    borderRadius: 6,
    width: 140,
  },

  day: {
    fontWeight: "600",
  },

  date: {
    fontSize: 18,
    fontWeight: "bold",
  },

  theatreContainer: {
    marginTop: 20,
    paddingHorizontal: 15,
  },

  theatreName: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
  },

  timeBox: {
    borderWidth: 1,
    borderColor: "#ff4b11",
    borderRadius: 8,
    padding: 15,
    width: 140,
    alignItems: "center",
  },

  language: {
    fontSize: 12,
    color: "gray",
  },

  time: {
    fontSize: 18,
    color: "#ff4b11",
    fontWeight: "bold",
  },

  pickTimeContainer: {
    marginTop: 30,
    alignItems: "center",
  },

  pickTitle: {
    fontSize: 16,
    fontWeight: "600",
  },

  pickSubtitle: {
    color: "gray",
    marginVertical: 8,
  },

  pickButton: {
    borderWidth: 1,
    borderRadius: 25,
    paddingHorizontal: 25,
    paddingVertical: 10,
    marginTop: 10,
  },

  pickButtonText: {
    fontWeight: "600",
  },

  alsoPlaying: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 30,
    marginLeft: 15,
  },

  movieRow: {
    flexDirection: "row",
    marginTop: 15,
    paddingHorizontal: 10,
    justifyContent: "space-between",
  },

  card: {
    width: 110,
  },

  poster: {
    width: 110,
    height: 160,
    borderRadius: 10,
  },

  cardText: {
    marginTop: 5,
    fontSize: 12,
  },

  filterBtn: {
    position: "absolute",
    bottom: 20,
    right: 20,
    backgroundColor: "#ff4b11",
    height: 55,
    width: 55,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  popup: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 15,
    overflow: "hidden",
  },

  message: {
    padding: 20,
    fontSize: 16,
    textAlign: "center",
  },

  buttonRow: {
    flexDirection: "row",
  },

  cancelBtn: {
    flex: 1,
    backgroundColor: "#ff4b11",
    padding: 15,
    alignItems: "center",
  },

  acceptBtn: {
    flex: 1,
    backgroundColor: "#ff4b11",
    padding: 15,
    alignItems: "center",
  },

  cancelText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },

  acceptText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },
});