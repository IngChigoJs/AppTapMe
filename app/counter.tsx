import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Counter() {
  const { name } = useLocalSearchParams();
  const [count, setCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (timeLeft === 0) {
      setFinished(true);
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  return (
    <View style={styles.container}>
      {!finished ? (
        <>
          <Text style={styles.text}>Tiempo: {timeLeft}s</Text>
          <Text style={styles.text}>Clicks: {count}</Text>

          <Button title="CLICK" onPress={() => setCount(count + 1)} />
        </>
      ) : (
        <Text style={styles.result}>
          {name}, presionaste el botón {count} veces
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 20,
    marginBottom: 10,
  },
  result: {
    fontSize: 22,
    textAlign: "center",
    padding: 20,
  },
});
