import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ImageBackground,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { launchImageLibrary } from 'react-native-image-picker';

const backgroundImage = require('../assets/profilebg.jpg');

export default function ProfileScreen() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profileImage, setProfileImage] = useState(null);

  useEffect(() => {
    const loadUserAndFetchProfile = async () => {
      try {
        setLoading(true);

        // Load user from AsyncStorage first
        const storedUser = await AsyncStorage.getItem('registeredUser');
        const storedImage = await AsyncStorage.getItem('profileImage');

        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
        if (storedImage) {
          setProfileImage(storedImage);
        }

        // Fetch fresh user profile from backend API
        if (storedUser) {
          const userObj = JSON.parse(storedUser);

          const response = await fetch(
            `http://192.168.1.172/myapp/api/profile.php?user_id=${userObj.id}`,
            {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
              },
            }
          );

          const data = await response.json();

          if (data.success && data.user) {
            setUser(data.user);
            await AsyncStorage.setItem('registeredUser', JSON.stringify(data.user));
          } else {
            Alert.alert('Profile Load Failed', data.message || 'Failed to fetch user profile');
          }
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
        Alert.alert('Error', 'Unable to load profile. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    loadUserAndFetchProfile();
  }, []);

  const pickImage = async () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 1,
      },
      async (response) => {
        if (response.didCancel) {
          return;
        } else if (response.errorCode) {
          Alert.alert('Error', response.errorMessage);
        } else if (response.assets && response.assets.length > 0) {
          const uri = response.assets[0].uri;
          setProfileImage(uri);
          await AsyncStorage.setItem('profileImage', uri);
        }
      }
    );
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Loading profile...</Text>
      </View>
    );
  }

  if (!user) {
    return (
      <View style={styles.container}>
        <Text style={styles.noUserText}>No user data found.</Text>
      </View>
    );
  }

  return (
    <ImageBackground
      source={backgroundImage}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <TouchableOpacity onPress={pickImage} style={styles.imageContainer}>
          {profileImage ? (
            <Image source={{ uri: profileImage }} style={styles.profileImage} />
          ) : (
            <View style={styles.placeholderImage}>
              <Text style={styles.placeholderText}>Tap to upload</Text>
            </View>
          )}
        </TouchableOpacity>

        <Text style={styles.info}>
          Name: {user.first_name} {user.last_name}
        </Text>
        <Text style={styles.info}>Phone: {user.phone}</Text>
        <Text style={styles.info}>Email: {user.email}</Text>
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
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
  },
  noUserText: {
    fontSize: 18,
    color: '#555',
  },
  info: {
    fontSize: 18,
    color: '#fff',
    marginTop: 10,
  },
  imageContainer: {
    marginBottom: 20,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#fff',
  },
  placeholderImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#333',
  },
});
