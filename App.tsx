import React, { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationContainer } from '@react-navigation/native';

import AppNavigator from './navigation/AppNavigator';

export default function App() {
  const [registeredUser, setRegisteredUser] = useState(null);
  const [loggedIn, setLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const savedUser = await AsyncStorage.getItem('registeredUser');
        const savedLoginStatus = await AsyncStorage.getItem('isLoggedIn');

        if (savedUser) {
          setRegisteredUser(JSON.parse(savedUser));
        }

        setLoggedIn(savedLoginStatus === 'true');
      } catch (error) {
        console.error('Error loading user data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadUserData();
  }, []);

  if (loading) return null; // or replace with loading spinner

  return (
    <NavigationContainer>
      <AppNavigator
        registeredUser={registeredUser}
        setRegisteredUser={setRegisteredUser}
        loggedIn={loggedIn}
        setLoggedIn={setLoggedIn}
      />
    </NavigationContainer>
  );
}
