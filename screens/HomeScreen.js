import React, { useLayoutEffect } from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';


import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const backgroundImage = require('../assets/wallpaper.jpg');
const profileIcon = require('../assets/Profile.jpg');

export default function HomeScreen({ navigation, registeredUser, setLoggedIn, setRegisteredUser }) {
  // Logout function
  const handleLogout = async () => {
    try {
      await AsyncStorage.setItem('isLoggedIn', 'false');
      setLoggedIn(false);
      setRegisteredUser(null);
      navigation.replace('Login');
    } catch (error) {
      Alert.alert('Error', 'Failed to logout');
      console.error(error);
    }
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={styles.headerRightContainer}>

          {/* Profile Icon */}
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('Profile', {
                firstName: registeredUser?.firstName,
                lastName: registeredUser?.lastName,
                phoneNumber: registeredUser?.phoneNumber,
                email: registeredUser?.email,
              })
            }
            style={styles.iconButton}
          >
            <Image source={profileIcon} style={styles.profileImage} />
          </TouchableOpacity>

          {/* Logout Icon */}
          <TouchableOpacity onPress={handleLogout} style={styles.iconButton}>
            {/* You can replace this Text with an Image/Icon */}
            <Text style={styles.logoutIcon}>⎋</Text>
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation, registeredUser]);

  return (
    <ImageBackground
      source={backgroundImage}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>Welcome to Home Screen!</Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  title: {
    fontSize: 24,
    color: '#fff',
    marginBottom: 20,
  },
  headerRightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  iconButton: {
    marginLeft: 12,
    padding: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  createIcon: {
    fontSize: 26,
    color: '#007BFF',
  },
  profileImage: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  logoutIcon: {
    fontSize: 22,
    color: '#FF4136', // red-ish color for logout
  },
});
