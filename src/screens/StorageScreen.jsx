import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  Pressable,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

const StorageScreen = ({ navigation }) => {
  const [inputText, setInputText] = useState('');
  const [savedData, setSavedData] = useState('Nothing saved yet');

  useEffect(() => {
    loadData();
  }, []);

  const saveData = async () => {
    try {
      await AsyncStorage.setItem('MY_SECRET_NOTE', inputText);
      setSavedData(inputText);
      Alert.alert('Success! 🎉', 'Your data is saved permanently!');
    } catch (error) {
      Alert.alert('Error', 'Could not save data');
    }
  };

  const loadData = async () => {
    try {
      const value = await AsyncStorage.getItem('MY_SECRET_NOTE');
      if (value !== null) {
        setSavedData(value);
      }
    } catch (error) {
      Alert.alert('Error', 'Could not load data');
    }
  };

  const clearData = async () => {
    try {
      await AsyncStorage.removeItem('MY_SECRET_NOTE');
      setSavedData('Nothing saved yet');
      setInputText('');
      Alert.alert('Deleted 🗑️', 'Your data has been wiped out!');
    } catch (error) {
      Alert.alert('Error', 'Could not delete data');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💾 Async Storage</Text>
      <Text style={styles.subtitle}>Save data even after closing the app!</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Currently Saved in Phone:</Text>
        <Text style={styles.savedText}>{savedData}</Text>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Type something to save..."
        placeholderTextColor="#888"
        value={inputText}
        onChangeText={setInputText}
      />

      <View style={styles.buttonRow}>
        <View style={{ flex: 1, marginRight: 5 }}>
          <Button title="💾 Save" color="#4CAF50" onPress={saveData} />
        </View>
        <View style={{ flex: 1, marginLeft: 5 }}>
          <Button title="🗑️ Clear" color="#F44336" onPress={clearData} />
        </View>
      </View>


      <View style={styles.navRow}>
        <View style={{ flex: 1, marginRight: 10 }}>
          <Button title="⬅️ Go Back" color="#FF9800" onPress= {() => navigation.navigate('Home')} />
        </View>
        <View style={{ flex: 1, marginLeft: 10 }}>
          <Button 
            title="Finish 🏆" 
            color="#2196F3" 
            onPress={() => Alert.alert('Congratulations!', 'You completed the core React Native training!')} 
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#61DBFB',
    textAlign: 'center',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#aaa',
    textAlign: 'center',
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#333',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: 'center',
  },
  label: {
    fontSize: 14,
    color: '#888',
    marginBottom: 10,
  },
  savedText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFD700',
  },
  input: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 8,
    fontSize: 16,
    marginBottom: 20,
    color: '#000',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  navRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export default StorageScreen;
