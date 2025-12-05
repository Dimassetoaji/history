import React from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import TransactionCard from "../../components/TransactionCard";

export default function Pengeluaran() {
  const data = [
    { title: "Jajan Camilan", type: "Pengeluaran", amount: 20000 },
    { title: "Konser", type: "Pengeluaran", amount: 230000 },
    { title: "Pakaian", type: "Pengeluaran", amount: 200000 },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color="white" />
        </TouchableOpacity>

        <Text style={styles.title}>Riwayat Pengeluaran</Text>

        <Ionicons name="filter-outline" size={26} color="white" />
      </View>

      <FlatList
        data={data}
        contentContainerStyle={{ paddingTop: 20 }}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item }) => (
          <TransactionCard title={item.title} type={item.type} amount={item.amount} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#151716", padding: 16 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 25,
  },
  title: { color: "white", fontSize: 18, fontWeight: "600" },
});
