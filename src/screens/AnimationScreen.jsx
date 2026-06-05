import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated, Pressable } from 'react-native';

const AnimationScreen = () => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const bounceAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleBounce = () => {
    Animated.sequence([
      Animated.timing(bounceAnim, {
        toValue: 0.8,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(bounceAnim, {
        toValue: 1,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <View style={styles.container}>
      <Animated.View style={{ opacity: fadeAnim, marginBottom: 50 }}>
        <Text style={styles.title}>Welcome to UI Magic!</Text>
        <Text style={styles.subtitle}>I'm come in after 2 seconds</Text>
      </Animated.View>

      <Animated.View style={{ transform: [{ scale: bounceAnim }] }}>
        <Pressable onPress={handleBounce} style={styles.bounceButton}>
          <Text style={styles.buttonText}>Click to Bounce</Text>
        </Pressable>
      </Animated.View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFD700',
    textAlign: 'center',
  },
  subtitle: { fontSize: 16, color: '#FFF', textAlign: 'center', marginTop: 10 },
  bounceButton: {
    backgroundColor: '#61DBFB',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    elevation: 5,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
  },
});

export default AnimationScreen;
