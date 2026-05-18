import React, { useEffect, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

const CheckoutScreen = ({ route, navigation }) => {
  const {
    selectedSeats = [],
    subtotal = 0,
    convTotal = 0,
    gstAmount = 0,
    grandTotal = 0,
  } = route.params || {};

  /* ⏱️ SEAT LOCK TIMER (5 MINUTES) */
  const [timeLeft, setTimeLeft] = useState(300);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);

          Alert.alert(
            "Session Expired",
            "Your seats have been released.",
            [
              {
                text: "OK",
                onPress: () => navigation.goBack(),
              },
            ]
          );

          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  /* FORMAT TIMER */
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  /* HANDLE PAYMENT */
  const handlePayment = () => {
    if (timeLeft === 0) {
      Alert.alert("Time Expired", "Please book seats again.");
      return;
    }

    Alert.alert(
      "Payment Successful 🎉",
      `Booked Seats: ${selectedSeats.join(", ")}`
    );

    // Example navigation
    // navigation.navigate("TicketScreen");
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* TIMER */}
      <View style={styles.timerBox}>
        <Text style={styles.timerText}>
          ⏳ Seats locked for: {formatTime(timeLeft)}
        </Text>
      </View>

      {/* SELECTED SEATS */}
      <View style={styles.section}>
        <Text style={styles.title}>Selected Seats</Text>

        <Text style={styles.seats}>
          {selectedSeats.length > 0
            ? selectedSeats.join(", ")
            : "No seats selected"}
        </Text>
      </View>

      {/* PRICE DETAILS */}
      <View style={styles.section}>
        <Text style={styles.title}>Price Details</Text>

        <View style={styles.row}>
          <Text>Tickets</Text>
          <Text>₹{subtotal}</Text>
        </View>

        <View style={styles.row}>
          <Text>Convenience Fee</Text>
          <Text>₹{convTotal}</Text>
        </View>

        <View style={styles.row}>
          <Text>GST</Text>
          <Text>₹{gstAmount}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.total}>Grand Total</Text>
          <Text style={styles.total}>₹{grandTotal}</Text>
        </View>
      </View>

      {/* PAYMENT BUTTON */}
      <TouchableOpacity
        style={[
          styles.payBtn,
          timeLeft === 0 && { backgroundColor: "#999" },
        ]}
        onPress={handlePayment}
        disabled={timeLeft === 0}
      >
        <Text style={styles.payText}>
          Pay ₹{grandTotal}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default CheckoutScreen;

/* STYLES */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  timerBox: {
    backgroundColor: "#000",
    paddingVertical: 14,
  },

  timerText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
    fontSize: 15,
  },

  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderColor: "#f0f0f0",
  },

  title: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 12,
    color: "#111",
  },

  seats: {
    fontSize: 15,
    color: "#444",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 6,
  },

  divider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 12,
  },

  total: {
    fontSize: 17,
    fontWeight: "700",
  },

  payBtn: {
    margin: 20,
    backgroundColor: "#ff4b11",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },

  payText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },
});