import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function TransactionCard({ title, type, amount }) {
  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <View style={styles.iconContainer}>
          <Ionicons name="cart-outline" size={22} color="white" />
        </View>

        <View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.type}>{type}</Text>
        </View>
      </View>

      <Text
        style={[
          styles.amount,
          { color: type === "Pemasukan" ? "#44DA76" : "#FF4F4F" },
        ]}
      >
        {type === "Pemasukan" ? "+" : "-"}Rp{amount.toLocaleString("id-ID")}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    backgroundColor: "#1E1F1E",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    width: 45,
    height: 45,
    borderRadius: 12,
    backgroundColor: "#2D5DCA",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  title: {
    color: "white",
    fontSize: 15,
    fontWeight: "600",
  },
  type: {
    color: "#9A9A9A",
    fontSize: 12,
  },
  amount: {
    fontWeight: "700",
    fontSize: 15,
  },
});
