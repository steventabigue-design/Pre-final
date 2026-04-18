import React, { useMemo, useState } from "react";
import {
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function App() {
  const [size, setSize] = useState(10);
  const [input, setInput] = useState("10");
  const [selected, setSelected] = useState(43);

  const numbers = useMemo(() => {
    return Array.from({ length: size * size }, (_, i) => i);
  }, [size]);

  const neighbors = useMemo(() => {
    const row = Math.floor(selected / size);
    const col = selected % size;
    const result = [];

    for (let r = row - 1; r <= row + 1; r++) {
      for (let c = col - 1; c <= col + 1; c++) {
        if (r === row && c === col) continue;

        if (r >= 0 && r < size && c >= 0 && c < size) {
          result.push(r * size + c);
        }
      }
    }

    return result;
  }, [selected, size]);

  const generateGrid = () => {
    const newSize = parseInt(input) || 10;
    setSize(newSize);

    // reset selected to a valid center-ish value
    if (newSize >= 5) {
      setSelected(newSize * 4 + 3);
    } else {
      setSelected(0);
    }
  };

  const isNeighbor = (num) => neighbors.includes(num);
  const isSelected = (num) => num === selected;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}></Text>

      <View style={styles.gridWrapper}>
        <FlatList
          data={numbers}
          numColumns={size}
          key={size}
          scrollEnabled={false}
          keyExtractor={(item) => item.toString()}
          contentContainerStyle={styles.grid}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => setSelected(item)}
              style={[
                styles.cell,
                isNeighbor(item) && styles.neighborCell,
                isSelected(item) && styles.selectedCell,
              ]}
            >
              <Text style={styles.cellText}>
                {item.toString().padStart(2, "0")}
              </Text>
            </Pressable>
          )}
        />
      </View>

      <Text style={styles.selectedText}>selected = {selected}</Text>

      <Text style={styles.selectedList}>
        {neighbors.join(", ")}
      </Text>

      <Text style={styles.label}>
        Enter the number of Rows and Columns:
      </Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={input}
        onChangeText={setInput}
      />

      <Pressable style={styles.button} onPress={generateGrid}>
        <Text style={styles.buttonText}>REGENERATE</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#eeeeee",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 18,
  },
  gridWrapper: {
    alignItems: "center",
    marginTop: 18,
    marginBottom: 18,
  },
  grid: {
    alignItems: "center",
  },
  cell: {
    width: 44,
    height: 44,
    borderWidth: 1,
    borderColor: "#cfcfcf",
    backgroundColor: "#f7f7f7",
    justifyContent: "center",
    alignItems: "center",
  },
  selectedCell: {
    backgroundColor: "#64b5f6",
  },
  neighborCell: {
    backgroundColor: "#bbdefb",
  },
  cellText: {
    fontSize: 12,
    color: "#111",
  },
  selectedText: {
    fontSize: 16,
    marginBottom: 2,
  },
  selectedList: {
    fontSize: 16,
    marginBottom: 14,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#444",
    backgroundColor: "#fff",
    padding: 10,
    marginBottom: 12,
    textAlign: "center",
    fontSize: 16,
  },
  button: {
    backgroundColor: "#4a90e2",
    paddingVertical: 14,
    alignItems: "center",
    borderRadius: 2,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});