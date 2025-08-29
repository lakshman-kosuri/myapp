// navigation/AppNavigator.js

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import RegisterScreen from '../screens/RegisterScreen';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';


const Stack = createNativeStackNavigator();

export default function AppNavigator({ registeredUser, setRegisteredUser, loggedIn, setLoggedIn }) {
  return (
    <Stack.Navigator
      initialRouteName={
        registeredUser
          ? loggedIn
            ? 'Home'
            : 'Login'
          : 'Login'
      }
    >
      <Stack.Screen name="Register">
        {props => (
          <RegisterScreen
            {...props}
            setRegisteredUser={setRegisteredUser}
            setLoggedIn={setLoggedIn}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="Login">
        {props => (
          <LoginScreen
            {...props}
            registeredUser={registeredUser}
            setLoggedIn={setLoggedIn}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="Home">
        {props => (
          <HomeScreen
            {...props}
            registeredUser={registeredUser}
            setLoggedIn={setLoggedIn}
            setRegisteredUser={setRegisteredUser}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="Profile" component={ProfileScreen} />
     
    </Stack.Navigator>
  );
}
