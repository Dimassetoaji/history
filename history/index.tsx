import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import TransactionCard from "../../components/TransactionCard";
import { router } from "expo-router";

export default function History() {
  const [filterVisible, setFilterVisible] = useState(false);
  const [filter, setFilter] = useState("Semua");

  const dataAll = [
    { title: "Paruh Waktu", type: "Pemasukan", amount: 350000 },
    { title: "Gaji Bulanan", type: "Pemasukan", amount: 1500000 },
    { title: "Jalan Sama Pacar", type: "Pengeluaran", amount: 1000000 },
    { title: "Penjualan", type: "Pemasukan", amount: 120000 },
    { title: "Belanja Bulanan", type: "Pengeluaran", amount: 100000 },
  ];

  const filtered =
    filter === "Semua"
      ? dataAll
      : dataAll.filter((item) => item.type === filter);

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color="white" />
        </TouchableOpacity>

        <Text style={styles.title}>Riwayat Keuangan</Text>

        <TouchableOpacity onPress={() => setFilterVisible(true)}>
          <Ionicons name="filter-outline" size={26} color="white" />
        </TouchableOpacity>
      </View>

      {/* LIST */}
      <FlatList
        data={filtered}
        keyExtractor={(_, i) => i.toString()}
        contentContainerStyle={{ paddingTop: 20 }}
        renderItem={({ item }) => (
          <TransactionCard
            title={item.title}
            type={item.type}
            amount={item.amount}
          />
        )}
      />

      {/* FILTER DROPDOWN */}
      <Modal transparent visible={filterVisible} animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={() => setFilterVisible(false)}
        >
          <View style={styles.dropdown}>
            <TouchableOpacity
              onPress={() => {
                setFilter("Pemasukan");
                setFilterVisible(false);
              }}
            >
              <Text style={styles.dropText}>Pemasukan</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setFilter("Pengeluaran");
                setFilterVisible(false);
              }}
            >
              <Text style={styles.dropText}>Pengeluaran</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#151716", padding: 16 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 25,
    alignItems: "center",
  },
  title: { color: "white", fontSize: 18, fontWeight: "600" },
  modalOverlay: { flex: 1 },
  dropdown: {
    backgroundColor: "#222",
    position: "absolute",
    right: 20,
    top: 80,
    padding: 14,
    borderRadius: 10,
  },
  dropText: { color: "white", paddingVertical: 10, fontSize: 14 },
});
