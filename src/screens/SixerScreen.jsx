import React, {useState} from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Pressable } from 'react-native';

const SixerScreen = () => {

  const [score, setScore] = useState(0);

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Cricket Score: {score}</Text>
 
      <TouchableOpacity
      style={styles.button}
      onPress={() => setScore(score + 6)}>
        <Text style = {styles.buttonText}>Hit a sixer</Text>
      </TouchableOpacity>

      <Pressable 
      style = {[styles.button, styles.resetButton]}
      onPress={() => setScore(0)}>

      <Text style = {styles.buttonText}>Reset Match</Text>

      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'black',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#61DBFB',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 25,
    marginBottom: 20,
  },
  resetButton: {
    backgroundColor: '#FF4C4C',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default SixerScreen;
