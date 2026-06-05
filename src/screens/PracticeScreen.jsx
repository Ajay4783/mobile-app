import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Switch,
  ActivityIndicator,
  Button,
  Alert,
  Image,
  FlatList,
  Modal,
  StatusBar,
  RefreshControl,
  ScrollView,
  TextInput,
  ImageBackground,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  Linking,
  Vibration,
  Share,
} from 'react-native';

const PracticeScreen = () => {
  // navigation props theva illai
  const [isToggled, setIsToggled] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [inputText, setInputText] = useState('');

  const myFriends = [
    { id: '1', name: 'Ajay' },
    { id: '2', name: 'Vijay' },
    { id: '3', name: 'Surya' },
    { id: '4', name: 'Ajay' },
    { id: '5', name: 'Vijay' },
    { id: '6', name: 'Surya' },
  ];

  const showAlert = () =>
    Alert.alert('Success', 'You have learned core components!');
  const onRefreshAction = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  };
  const openWebsite = () => Linking.openURL('https://reactnative.dev/');
  const shareApp = async () => {
    try {
      await Share.share({ message: 'Hey! I am React Native' });
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };
  const vibratePhone = () => Vibration.vibrate(500);

  const bgColor = isToggled ? '#FFFFFF' : '#1E1E1E';
  const textColor = isToggled ? '#000000' : '#FFFFFF';
  const boxColor = isToggled ? '#F0F0F0' : '#333333';

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: bgColor }}
    >
      <StatusBar
        barStyle={isToggled ? 'dark-content' : 'light-content'}
        backgroundColor={bgColor}
      />
      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={{ paddingBottom: 80 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefreshAction} />
        }
      >
        <Text
          style={[styles.title, { color: isToggled ? '#000000' : '#61DBFB' }]}
        >
          All Components Practice
        </Text>

        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalBackground}>
            <View style={styles.modalBox}>
              <Text style={styles.modalText}>Hello! I'm The Modal Popup!</Text>
              <Button
                title="Close Modal"
                color="#FF4C4C"
                onPress={() => setModalVisible(false)}
              />
            </View>
          </View>
        </Modal>

        <View style={styles.spacing}>
          <Button
            title="Open Popup Modal"
            color="#4CAF50"
            onPress={() => setModalVisible(true)}
          />
        </View>

        <ImageBackground
          source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
          style={styles.imageBg}
          imageStyle={{ opacity: 0.2 }}
        >
          <Text style={[styles.text, { color: textColor, fontWeight: 'bold' }]}>
            Image Background Text!
          </Text>
        </ImageBackground>

        <Image
          source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
          style={styles.logo}
        />

        <View style={[styles.row, { backgroundColor: boxColor }]}>
          <Text style={[styles.text, { color: textColor }]}>
            {isToggled ? 'Light Mode ON ☀️' : 'Dark Mode ON 🌙'}
          </Text>
          <Switch value={isToggled} onValueChange={setIsToggled} />
        </View>

        <View style={styles.spacing}>
          <Text
            style={[styles.subtitle, { color: isToggled ? '#333' : '#FFD700' }]}
          >
            Text Input:
          </Text>
          <TextInput
            style={[
              styles.inputBox,
              { color: textColor, borderColor: textColor },
            ]}
            placeholder="Type something here.."
            placeholderTextColor="#888"
            value={inputText}
            onChangeText={setInputText}
          />
          <Text style={{ color: textColor, marginTop: 5 }}>
            You typed: {inputText}
          </Text>
        </View>

        <View style={styles.spacing}>
          <Pressable
            onPress={showAlert}
            style={({ pressed }) => [
              styles.customButton,
              { backgroundColor: pressed ? 'white' : '#61DBFB' },
            ]}
          >
            <Text style={styles.customButtonText}>
              Advanced Pressable Button
            </Text>
          </Pressable>
        </View>

        <Text
          style={[styles.subtitle, { color: isToggled ? '#333' : '#FFD700' }]}
        >
          Horizontal FlatList (Swipe Left/Right 👉):
        </Text>

        <View
          style={[
            styles.listContainer,
            { backgroundColor: isToggled ? '#FFFFFF' : '#1E1E1E' },
          ]}
        >
          <FlatList
            data={myFriends}
            keyExtractor={item => item.id}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <View
                style={[
                  styles.horizontalCard,
                  { backgroundColor: isToggled ? '#ddd' : '#555' },
                ]}
              >
                <Text style={[styles.listText, { color: textColor }]}>
                  {item.id}. {item.name}
                </Text>
              </View>
            )}
          />
        </View>

        <Text
          style={[styles.subtitle, { color: isToggled ? '#333' : '#FFD700' }]}
        >
          Device Magic (Api) :
        </Text>

        <View
          style={[
            styles.listContainer,
            { backgroundColor: boxColor, height: 'auto', paddingBottom: 15 },
          ]}
        >
          <View style={styles.spacing}>
            <Button
              title="Open Website"
              color="#2196F3"
              onPress={openWebsite}
            />
          </View>
          <View style={{ marginBottom: 15 }}>
            <Button
              title="Share with Friends"
              color="#E91E63"
              onPress={shareApp}
            />
          </View>
          <Button
            title="Vibrate Phone"
            color="#9C27B0"
            onPress={vibratePhone}
          />
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: { padding: 20 },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 30,
  },
  subtitle: {
    fontSize: 18,
    marginTop: 10,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  imageBg: {
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#444',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  text: { fontSize: 16, fontWeight: '500' },
  spacing: { marginTop: 15, marginBottom: 15 },
  inputBox: { borderWidth: 1, padding: 12, borderRadius: 8, fontSize: 16 },
  customButton: { padding: 15, borderRadius: 8, alignItems: 'center' },
  customButtonText: { fontSize: 16, fontWeight: 'bold', color: '#000' },
  listContainer: { height: 50, marginBottom: 20 },
  horizontalCard: {
    width: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#555',
  },
  listText: { fontSize: 16, fontWeight: 'bold' },
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalBox: {
    width: 300,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    alignItems: 'center',
  },
  modalText: {
    fontSize: 18,
    marginBottom: 20,
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'center',
  },
});

export default PracticeScreen;
