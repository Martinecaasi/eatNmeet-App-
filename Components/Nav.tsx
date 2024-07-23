import { StyleSheet, Text, FlatList, View } from 'react-native'
import React from 'react'
import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import SwiperComponent from '../Screens/onBording'; // Import SwiperComponent
import Cart from './Cart';
import Register from '../Screens/Register';
import Login from '../Screens/Login';
import Calendar from '../Screens/Calendar';
import Events from '../Screens/Events';
import Camera from '../Screens/Camera';
import HomeScreen from '../Screens/HomeScreen';
import Event from '../Screens/Event';
import Search from '../Screens/Search';
import ChatBot from '../Screens/ChatBot';
import CreateEvent from '../Screens/CreateEvent';
import Profile from '../Screens/Profile';

const Stack = createStackNavigator();

export default function Nav() {
  return (
    
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
        {/* <Stack.Screen 
          name="Onboarding" 
          component={SwiperComponent} 
          options={{ title: 'Onboarding' }} 
        /> */}
        <Stack.Screen 
          name="Register" 
          component={Register} 
          options={{ title: 'Registration Form' }} 
        />
        <Stack.Screen 
          name="Login" 
          component={Login} 
          options={{ title: 'Login Form' }}
        />
        <Stack.Screen 
          name="Home"
          component={HomeScreen}
          options={{title: 'HomeScreen'}}
        />
        <Stack.Screen 
          name="Calendar" 
          component={Calendar} 
          options={{ title: 'All the events the user signed up for' }}
        />
        <Stack.Screen 
          name="Camera" 
          component={Camera}
          options={{ title: 'Camera for picture to review events' }}
        />
        <Stack.Screen 
          name="Events" 
          component={Events}
          options={{ title: 'All the events the user signed up for' }}
        />
        <Stack.Screen 
          name="Search" 
          component={Search}
          options={{ title: 'Search for event' }}
        />
        <Stack.Screen 
          name="ChatBot" 
          component={ChatBot}
          options={{ title: 'Enter ChatBot' }}
        />
        <Stack.Screen 
          name="CreateEvent" 
          component={CreateEvent}
          options={{ title: 'Create New Event' }}
        />  
        <Stack.Screen 
          name="Profile" 
          component={Profile}
          options={{ title: 'Profile' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  )
}