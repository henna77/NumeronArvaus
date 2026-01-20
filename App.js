import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";

export default function App() {
  const [term, setTerm] = useState("");
  const [message, setMessage] = useState("");
  const [number] = useState(Math.floor(Math.random() * 100) + 1);
  const [count, setCount] = useState(0);

  function checkGuess() {
    const guess = Number(term);
    const newCount = count + 1;
    setCount(newCount);

    if (guess < number) {
      setMessage(`Your guess ${guess} is too low`);
    } else if (guess > number) {
      setMessage(`Your guess ${guess} is too high`);
    } else {
      Alert.alert("",`You guessed the number in ${newCount} guesses`, [
        { text: "OK"},
      ]);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.head}>Guess a number between 1-100</Text>

      <Text style={styles.resultTop}>{message}</Text>

      <TextInput
        style={styles.input}
        value={term}
        onChangeText={setTerm}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.button} onPress={checkGuess}>
        <Text style={styles.buttonText}>MAKE GUESS</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  head: {
    fontSize: 20,
  },
  resultTop: {
    fontSize: 18,
  },
  input: {
    borderWidth: 1,
    width: "80%",
    marginBottom: 20,
    fontSize: 18,
  },
  button: {
    backgroundColor: "#00aeff",
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    
  },
});
