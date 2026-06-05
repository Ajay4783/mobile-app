import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  PermissionsAndroid,
  Platform,
  Alert,
  Image,
  ScrollView,
  TextInput,
} from 'react-native';

import auth, { GoogleAuthProvider } from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import Geolocation from 'react-native-geolocation-service';
import notifee, { AuthorizationStatus } from '@notifee/react-native';
import Sound from 'react-native-nitro-sound';
import Contacts from 'react-native-contacts';
import { pick, types } from '@react-native-documents/picker';

const PermissionScreen = () => {
  const [photoUri, setPhotoUri] = useState(null);
  const [location, setLocation] = useState(null);
  const [address, setAddress] = useState(null);

  const [recordTime, setRecordTime] = useState('00:00:00');
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioPath, setAudioPath] = useState('');

  const [myContacts, setMyContacts] = useState([]);
  const [pickedFile, setPickedFile] = useState(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    GoogleSignin.configure({
      webClientId:
        '306373668798-3qbfk2695r0cvl9u34urcknu7tiq9t8v.apps.googleusercontent.com',
    });
  }, []);

  const openCamera = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'Camera Permission',
            message: 'App needs camera access to take photos',
            buttonPositive: 'OK',
            buttonNegative: 'Cancel',
          },
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log('Camera permission granted');
          launchCamera(
            { mediaType: 'photo', saveToPhotos: false },
            response => {
              if (response.didCancel) {
                console.log('User cancelled camera');
              } else if (response.errorCode) {
                console.log('Camera Error: ', response.errorMessage);
              } else if (response.assets && response.assets.length > 0) {
                setPhotoUri(response.assets[0].uri);
              }
            },
          );
        } else {
          Alert.alert('Denied', 'Camera permission was denied');
        }
      } catch (err) {
        console.warn(err);
      }
    }
  };

  const openGallery = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
          {
            title: 'Gallery Permission',
            message: 'App needs access to your photos to upload an image.',
            buttonPositive: 'OK',
            buttonNegative: 'Cancel',
          },
        );

        if (
          granted === PermissionsAndroid.RESULTS.GRANTED ||
          granted === 'never_ask_again'
        ) {
          launchImageLibrary({ mediaType: 'photo' }, response => {
            if (response.didCancel) {
              console.log('User cancelled image picker');
            } else if (response.errorCode) {
              console.log('ImagePicker Error: ', response.errorMessage);
            } else if (response.assets && response.assets.length > 0) {
              setPhotoUri(response.assets[0].uri);
            }
          });
        } else {
          Alert.alert('Denied', 'Gallery permission was denied');
        }
      } catch (err) {
        console.warn(err);
      }
    }
  };

  const getLocation = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Location Permission',
            message: 'We need your location to show your coordinates.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          Geolocation.getCurrentPosition(
            async position => {
              const lat = position.coords.latitude;
              const lon = position.coords.longitude;

              setLocation({ latitude: lat, longitude: lon });

              try {
                const response = await fetch(
                  `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`,
                  {
                    headers: {
                      'User-Agent': 'MyReactNativeApp/1.0',
                      'Accept-Language': 'en-US,en;q=0.9',
                    },
                  },
                );
                const data = await response.json();

                if (data.address) {
                  setAddress({
                    area:
                      data.address.suburb ||
                      data.address.neighbourhood ||
                      data.address.village ||
                      'Unknown Area',
                    city:
                      data.address.city ||
                      data.address.town ||
                      data.address.county ||
                      data.address.state_district ||
                      'Unknown City',
                    state: data.address.state || 'Unknown State',
                  });
                } else {
                  Alert.alert('Map Error', 'Server did not return an address.');
                }
              } catch (apiError) {
                Alert.alert(
                  'Network Error',
                  'Could not connect to the map server. Check Wi-Fi.',
                );
                console.log('Geocoding Error: ', apiError);
              }
            },
            error => {
              Alert.alert('Error', error.message);
            },
            { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
          );
        } else {
          Alert.alert('Denied', 'Location permission was denied');
        }
      } catch (err) {
        console.warn(err);
      }
    }
  };

  const sendNotification = async () => {
    try {
      const settings = await notifee.requestPermission();

      if (settings.authorizationStatus >= AuthorizationStatus.AUTHORIZED) {
        const channelId = await notifee.createChannel({
          id: 'default',
          name: 'Default Channel',
        });

        await notifee.displayNotification({
          title: 'Mission Accomplished! ',
          body: 'Ajay, your push notification is working perfectly.',
          android: {
            channelId,
            pressAction: {
              id: 'default',
            },
          },
        });
      } else {
        Alert.alert('Denied', 'User denied notication');
      }
    } catch (error) {
      console.warn(error);
    }
  };

  const onStartRecord = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
          {
            title: 'Microphone Permission',
            message: 'App needs to record your voice.',
            buttonPositive: 'OK',
          },
        );

        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          setIsRecording(true);
          const result = await Sound.startRecorder();
          setAudioPath(result);

          Sound.addRecordBackListener(e => {
            setRecordTime(Sound.mmssss(Math.floor(e.currentPosition)));
          });
        } else {
          Alert.alert('Denied', 'Microphone permission denied');
        }
      } catch (err) {
        console.warn(err);
      }
    }
  };

  const onStopRecord = async () => {
    setIsRecording(false);
    await Sound.stopRecorder();
    Sound.removeRecordBackListener();
  };

  const onStartPlay = async () => {
    if (!audioPath) {
      Alert.alert('No Audio', 'Please record a voice note first!');
      return;
    }
    setIsPlaying(true);
    await Sound.startPlayer(audioPath);

    Sound.addPlayBackListener(e => {
      if (e.currentPosition === e.duration) {
        Sound.stopPlayer();
        setIsPlaying(false);
      }
    });
  };

  const onStopPlay = async () => {
    setIsPlaying(false);
    await Sound.stopPlayer();
    Sound.removePlayBackListener();
  };

  // --- 6. CONTACTS ---

  const fetchContacts = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.READ_CONTACTS,
          {
            title: 'Contacts Permission',
            message: 'App needs to view your phonebook.',
            buttonPositive: 'OK',
          },
        );

        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          const contactsList = await Contacts.getAll();

          if (contactsList.length > 0) {
            const top10 = contactsList.slice(0, 10);
            setMyContacts(top10);
          } else {
            Alert.alert('Empty', 'Your phonebook has no contacts!');
          }
        } else {
          Alert.alert('Denied', 'Contacts permission denied');
        }
      } catch (err) {
        console.warn(err);
      }
    }
  };

  const openDocumentPicker = async () => {
    try {
      const [result] = await pick({
        presentationStyle: 'fullScreen',
        type: [types.pdf, types.docx, types.doc],
        mode: 'import',
      });

      setPickedFile(result);
      console.log('File Picked', result);
    } catch (err) {
      if (err.code === 'DOCUMENT_PICKER_CANCELED') {
        console.log('User cancelled document picker');
      } else {
        Alert.alert('Error', 'Could not open file manager');
        console.warn(err);
      }
    }
  };

  const handleSignup = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }
    try {
      const userCredential = await auth().createUserWithEmailAndPassword(
        email,
        password,
      );
      setUser(userCredential.user);
      Alert.alert('Success', 'Account created in firebase');
    } catch (error) {
      Alert.alert('Sign up failed', error.message);
    }
  };

  const handleLogin = async () => {
    if (!email || !password) return;

    try {
      const userCredential = await auth().signInWithEmailAndPassword(
        email,
        password,
      );
      setUser(userCredential.user);
      Alert.alert('Success', `Logged in as ${userCredential.user.email}`);
    } catch (error) {
      Alert.alert('Login Failed', error.message);
    }
  };

  const handleLogout = async () => {
    try {
      await auth().signOut();
      setUser(null);
      setEmail('');
      setPassword('');
      Alert.alert('Logged Out', 'You have been securely signed out');
    } catch (error) {
      console.warn(error);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await GoogleSignin.hasPlayServices({
        showPlayServicesUpdateDialog: true,
      });
      const { idToken } = await GoogleSignin.signIn();
      const googleCredential = auth.GoogleAuthProvider.credential(idToken);
      const userCredential = await auth.signInWithCredential(googleCredential);

      setUser(userCredential.user);
      Alert.alert('Success', `Google login ${userCredential.user.email}`);
    } catch (error) {
      console.warn(error);
      Alert.alert('Google Login Failed', error.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.headerText}>Android Permissions</Text>

      <View style={styles.imageContainer}>
        {photoUri ? (
          <Image source={{ uri: photoUri }} style={styles.imagePreview} />
        ) : (
          <Text style={styles.placeholderText}>No Photo Selected</Text>
        )}
      </View>

      <View style={styles.card}>
        <TouchableOpacity style={styles.button} onPress={openCamera}>
          <Text style={styles.buttonText}>Open Camera</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#1FAF38', marginTop: 15 }]}
          onPress={openGallery}
        >
          <Text style={styles.buttonText}>Open Gallery</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        {location ? (
          <View style={{ marginBottom: 15, alignItems: 'center' }}>
            <Text style={{ fontSize: 16, fontWeight: 'bold' }}>
              📍 Your Location:
            </Text>

            {address && (
              <View style={{ alignItems: 'center', marginVertical: 8 }}>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: '600',
                    color: '#1FAF38',
                  }}
                >
                  {address.area}
                </Text>
                <Text style={{ fontSize: 15, color: '#1E1A19' }}>
                  {address.city}, {address.state}
                </Text>
              </View>
            )}

            <Text style={{ fontSize: 13, color: '#7F8C8D', marginTop: 5 }}>
              Lat: {location.latitude}
            </Text>
            <Text style={{ fontSize: 13, color: '#7F8C8D' }}>
              Lon: {location.longitude}
            </Text>
          </View>
        ) : (
          <Text
            style={[
              styles.placeholderText,
              { textAlign: 'center', marginBottom: 15 },
            ]}
          >
            No Location Data
          </Text>
        )}

        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#007BFF' }]}
          onPress={getLocation}
        >
          <Text style={styles.buttonText}>Get My location</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.card, { marginBottom: 40 }]}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#FF9800' }]}
          onPress={sendNotification}
        >
          <Text style={styles.buttonText}>Test Push Notification</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.card, { marginBottom: 40 }]}>
        <Text
          style={{
            fontSize: 24,
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: 15,
            color: isRecording ? '#E74C3C' : '#1E1A19',
          }}
        >
          {' '}
          🎙️ {recordTime}
        </Text>

        {isRecording ? (
          <TouchableOpacity
            style={[styles.button, { backgroundColor: '#E74C3C' }]}
            onPress={onStopRecord}
          >
            <Text style={styles.buttonText}>Stop Recording</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.button, { backgroundColor: '#1E1A19' }]}
            onPress={onStartRecord}
          >
            <Text style={styles.buttonText}>Start Recording</Text>
          </TouchableOpacity>
        )}

        {isPlaying ? (
          <TouchableOpacity
            style={[
              styles.button,
              { backgroundColor: '#95A5A6', marginTop: 15 },
            ]}
            onPress={onStopPlay}
          >
            <Text style={styles.buttonText}>Stop Playback</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[
              styles.button,
              { backgroundColor: '#1FAF38', marginTop: 15 },
            ]}
            onPress={onStartPlay}
          >
            <Text style={styles.buttonText}>Play Audio</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* CONTACTS UI */}
      <View style={styles.card}>
        <Text
          style={{
            fontSize: 18,
            fontWeight: 'bold',
            marginBottom: 15,
            textAlign: 'center',
          }}
        >
          📱 My Top 10 Contacts
        </Text>

        {myContacts.length > 0 ? (
          myContacts.map((contact, index) => (
            <View
              key={contact.recordID || index}
              style={{
                marginBottom: 10,
                paddingBottom: 10,
                borderBottomWidth: 1,
                borderColor: '#EAECEE',
              }}
            >
              {/* Changed: Displaying the name using 'contact' */}
              <Text
                style={{ fontSize: 16, fontWeight: '600', color: '#1FAF38' }}
              >
                {contact.displayName}
              </Text>

              {/* Changed: Checking phone numbers using 'contact' */}
              {contact.phoneNumbers && contact.phoneNumbers.length > 0 && (
                <Text style={{ fontSize: 15, color: '#1E1A19', marginTop: 5 }}>
                  📞 {contact.phoneNumbers[0].number}
                </Text>
              )}
            </View>
          ))
        ) : (
          <Text
            style={[
              styles.placeholderText,
              { textAlign: 'center', marginBottom: 15 },
            ]}
          >
            No Contacts Loaded
          </Text>
        )}

        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#8E44AD' }]}
          onPress={fetchContacts}
        >
          <Text style={styles.buttonText}>Read My Contacts</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        {pickedFile ? (
          <View style={{ marginBottom: 15, alignItems: 'center' }}>
            <Text style={{ fontSize: 16, fontWeight: 'bold' }}>
              📄 File Selected:
            </Text>
            <Text
              style={{
                fontSize: 16,
                fontWeight: '600',
                color: '#1FAF38',
                marginTop: 5,
                textAlign: 'center',
              }}
            >
              {pickedFile.name}
            </Text>
            <Text style={{ fontSize: 14, color: '#7F8C8D', marginTop: 5 }}>
              Size: {(pickedFile.size / 1024 / 1024).toFixed(2)} MB
            </Text>
          </View>
        ) : (
          <Text
            style={[
              styles.placeholderText,
              { textAlign: 'center', marginBottom: 15 },
            ]}
          >
            No Document Selected
          </Text>
        )}

        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#2980B9' }]}
          onPress={openDocumentPicker}
        >
          <Text style={styles.buttonText}>Upload Resume / PDF</Text>
        </TouchableOpacity>
      </View>

      {/* FIREBASE AUTH UI */}
      <View style={styles.card}>
        <Text
          style={{
            fontSize: 18,
            fontWeight: 'bold',
            marginBottom: 15,
            textAlign: 'center',
          }}
        >
          🔐 Firebase Authentication
        </Text>

        {user ? (
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 16, color: '#1FAF38', marginBottom: 10 }}>
              Logged in as: {user.email}
            </Text>
            <TouchableOpacity
              style={[
                styles.button,
                { backgroundColor: '#E74C3C', width: '100%' },
              ]}
              onPress={handleLogout}
            >
              <Text style={styles.buttonText}>Log Out</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: '#EAECEE',
                borderRadius: 8,
                padding: 10,
                marginBottom: 10,
                color: '#1E1A19',
              }}
              placeholder="Email Address"
              placeholderTextColor="#7F8C8D"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: '#EAECEE',
                borderRadius: 8,
                padding: 10,
                marginBottom: 15,
                color: '#1E1A19',
              }}
              placeholder="Password"
              placeholderTextColor="#7F8C8D"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between' }}
            >
              <TouchableOpacity
                style={[
                  styles.button,
                  { backgroundColor: '#3498DB', flex: 0.48 },
                ]}
                onPress={handleLogin}
              >
                <Text style={styles.buttonText}>Log In</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.button,
                  { backgroundColor: '#2ECC71', flex: 0.48 },
                ]}
                onPress={handleSignup}
              >
                <Text style={styles.buttonText}>Sign Up</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[
                styles.button,
                { backgroundColor: '#DB4437', marginTop: 15 },
              ]}
              onPress={handleGoogleLogin}
            >
              <Text style={styles.buttonText}>Sign in with Google 🔴</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F4F6F9',
    padding: 20,
    justifyContent: 'center',
  },
  headerText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E1A19',
    textAlign: 'center',
    marginBottom: 20,
  },
  imageContainer: {
    height: 150,
    width: '100%',
    backgroundColor: '#EAECEE',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    overflow: 'hidden',
  },
  imagePreview: { width: '100%', height: '100%', resizeMode: 'cover' },
  placeholderText: { color: '#7F8C8D', fontSize: 14 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    elevation: 3,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#1E1A19',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
});

export default PermissionScreen;
