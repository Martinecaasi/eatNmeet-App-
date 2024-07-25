
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Selfie from './Screens/Camera';
import Map from './Components/Map';
import AddEvent from './Screens/CreateEvent';
import CreateEvent from './Screens/CreateEvent';
import Calendar from './Screens/Calendar';
import HomeScreen from './Screens/HomeScreen';
import Register from './Screens/Register';
import Login from './Screens/Login';
import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import FaceR from './Components/face-ai';
import FaceReco from './Components/face-ai';
import 'react-native-gesture-handler';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import Profile from './Screens/Profile';
import Events from './Screens/Events';
import Search from './Screens/Search';
import ChatBot from './Screens/ChatBot';
import  Camera  from './Screens/Camera';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
function UserScreens() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Events" component={Events}
        options={{
          headerShown: false,
          tabBarLabel: 'All Events',
          tabBarIcon: () => (<MaterialCommunityIcons name="image-area" size={35} color="purple" />)
        }} />
      <Tab.Screen name="Profile" component={Profile}
        options={{
          headerShown: false,
          tabBarLabel: 'user Profile',
          tabBarIcon: () => (<MaterialCommunityIcons name="compass" size={35} color="red" />)
        }} />           
        <Tab.Screen name="Create Event" component={CreateEvent}
        options={{
          headerShown: false,
          tabBarLabel: 'Create Event',
          tabBarIcon: () => (<MaterialCommunityIcons name="image-area" size={35} color="purple" />)
        }} />
       <Tab.Screen name="ChatBot" component={ChatBot}
        options={{
          headerShown: false,
          tabBarLabel: 'ChatBot',
          tabBarIcon: () => (<MaterialCommunityIcons name="image-area" size={35} color="purple" />)
        }} />
        <Tab.Screen name="Calendar" component={Calendar}
        options={{
          headerShown: false,
          tabBarLabel: 'Calendar',
          tabBarIcon: () => (<MaterialCommunityIcons name="image-area" size={35} color="purple" />)
        }} />
         {/* <Tab.Screen name="Camera" component={Camera}
        options={{
          headerShown: false,
          tabBarLabel: 'Camera',
          tabBarIcon: () => (<MaterialCommunityIcons name="image-area" size={35} color="purple" />)
        }} /> */}
       
    </Tab.Navigator>
  )
}
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
        {/* <Stack.Screen 
          name="Onboarding" 
          component={SwiperComponent} 
          options={{ title: 'Onboarding' }} 
        /> */}
        <Stack.Screen name="Register" component={Register} options={{ title: 'Registration Form' }}/>
        <Stack.Screen name="Login" component={Login} options={{ title: 'Login Form' }}/>
        <Stack.Screen name="Home" component={HomeScreen} options={{title: 'HomeScreen'}}/>
        <Stack.Screen name="Camera" component={Camera} options={{title: 'Camera'}}/>

        <Stack.Screen name="UserScreens" component={UserScreens} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingVertical: 25,
    paddingHorizontal: 20,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: '#ccc',
  },
  iconContainer: {
    alignItems: 'center',
  },
  iconText: {
    fontSize: 12,
    marginTop: 5,
  },
});
