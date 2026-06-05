import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

const HomeScreen = () => {
  const [goal, setGoal] = useState('');
  const [goalList, setGoalList] = useState([]);

  const addGoal = () => {
    if (goal.length > 0) {
      setGoalList([...goalList, goal]);
      setGoal('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Daily Goals </Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter your goal..."
          placeholderTextColor="#888"
          value={goal}
          onChangeText={text => setGoal(text)}
        />

        <TouchableOpacity style={styles.addButton} onPress={addGoal}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.listContainer}>
        {goalList.map((item, index) => (
          <View key={index} style={styles.goalItem}>
            <Text style={styles.goalText}>
              {index + 1}. {item}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
    backgroundColor: 'black',
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#555',
    backgroundColor: '#222',
    color: 'white',
    paddingHorizontal: 15,
    borderRadius: 10,
    fontSize: 16,
    marginRight: 10,
  },
  addButton: {
    backgroundColor: '#61DBFB',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  addButtonText: { color: 'black', fontWeight: 'bold', fontSize: 16 },
  listContainer: { flex: 1 },
  goalItem: {
    backgroundColor: '#333',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  goalText: { color: 'white', fontSize: 18 },
});

export default HomeScreen;