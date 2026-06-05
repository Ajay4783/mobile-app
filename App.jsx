import React from 'react';
import { View } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

import SixerScreen from './src/screens/SixerScreen';
import HomeScreen from './src/screens/HomeScreen';
import PracticeScreen from './src/screens/PracticeScreen';
import AnimationScreen from './src/screens/AnimationScreen';
import StorageScreen from './src/screens/StorageScreen';
import PermissionScreen from './src/screens/PermissionScreen';

const Tab = createMaterialTopTabNavigator();

const InitialScreen = ({ navigation }) => {
  return (
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <View style={{ flex: 1 }}>
        <SixerScreen />
      </View>
      <View style={{ flex: 1 }}>
        <HomeScreen />
      </View>
    </View>
  );
};

const App = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        tabBarPosition="bottom"
        screenOptions={{
          swipeEnabled: true,
          tabBarActiveTintColor: '#61DBFB',
          tabBarInactiveTintColor: '#888',
          tabBarStyle: { backgroundColor: '#1E1E1E', paddingBottom: 15 },

          tabBarScrollEnabled: true,
          tabBarItemStyle: { width: 'auto', marginHorizontal: 19},
          tabBarContentContainerStyle: { justifyContent: 'center' },

          tabBarIndicatorStyle: {
            backgroundColor: '#61DBFB',
            height: 4,
            borderRadius: 5,
            marginBottom: 15,
          },

          tabBarLabelStyle: { fontSize: 13, fontWeight: 'bold' },
        }}
      >
        <Tab.Screen name="Home" component={InitialScreen} />
        <Tab.Screen name="Practice" component={PracticeScreen} />
        <Tab.Screen name="Animation" component={AnimationScreen} />
        <Tab.Screen name="Storage" component={StorageScreen} />
        <Tab.Screen name="Permissions" component={PermissionScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default App;
