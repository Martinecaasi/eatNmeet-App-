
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
import Camera from './Screens/Camera';
import Event from './Screens/Event';
import MainContextProvider from './Context/MainContext';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Footer } from 'react-native-onboard/lib/OnboardFlow/Footer';
import EditEvent from './Components/EditEvent';
import OnBoarding from './Screens/onBording';
import EditUser from './Screens/EditUser';


const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
function UserScreens() {
  return (

    <Tab.Navigator >
      <Tab.Screen name="Events" component={Events}
        options={{
          tabBarStyle: {
            backgroundColor: 'white',
            borderTopWidth: 0,
          },
          tabBarLabel: ({ focused }) => (
            <Text style={{ color: focused ? 'black' : 'gray', fontSize: 11 }}>
              Find Event
            </Text>
          ),
          headerShown: false,
          tabBarIcon: () => (<Ionicons name="search" size={35} color="black" />)
        }} />
      <Tab.Screen name="Profile" component={Profile}
        options={{
          tabBarStyle: {
            backgroundColor: 'white',
            borderTopWidth: 0,
          },
          tabBarLabel: ({ focused }) => (
            <Text style={{ color: focused ? 'black' : 'gray', fontSize: 11 }}>
              Profile
            </Text>
          ),
          headerShown: false,
          tabBarIcon: () => (<Ionicons name="person-circle" size={35} color="black" />)
        }} />
      <Tab.Screen name="Create Event" component={CreateEvent}
        options={{
          tabBarStyle: {
            display: 'none',
            backgroundColor: 'white',
            borderTopWidth: 0,
          },
          tabBarLabel: ({ focused }) => (
            <Text style={{ color: focused ? 'black' : 'gray', fontSize: 11 }}>
              Creat Event
            </Text>
          ),
          headerShown: false,
          tabBarIcon: () => (<MaterialCommunityIcons name="plus-box" size={35} color="black" />)
        }} />
      <Tab.Screen name="ChatBot" component={ChatBot}
        options={{
          tabBarStyle: {
            backgroundColor: 'white',
            borderTopWidth: 0,
          },
          tabBarLabel: ({ focused }) => (
            <Text style={{ color: focused ? 'black' : 'gray', fontSize: 11 }}>
              ChatBot
            </Text>
          ),
          headerShown: false,
          tabBarIcon: () => (<MaterialCommunityIcons name="fridge" size={35} color="black" />)
        }} />
      <Tab.Screen name="Calendar" component={Calendar}
        options={{
          tabBarStyle: {
            backgroundColor: 'white',
            borderTopWidth: 0,
          },
          tabBarLabel: ({ focused }) => (
            <Text style={{ color: focused ? 'black' : 'gray', fontSize: 11 }}>
              My Events
            </Text>
          ),
          headerShown: false,
          tabBarIcon: () => (<MaterialCommunityIcons name="calendar-check" size={35} color="black" />)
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

     /*<View style={styles.container}>
      <HomeScreen/>
      <StatusBar style="auto" />
     </View>*/
     //<Nav />
    // <CreateEvent/>
    //<Nav/>
    //<SwiperComponent/>
    //<Selfie/>

    <MainContextProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="OnBoarding" screenOptions={{ headerShown: false }} >
          <Stack.Screen name="OnBoarding" component={OnBoarding} />
          <Stack.Screen name="Register" component={Register} options={{ title: 'Registration Form' }} />
          <Stack.Screen name="Login" component={Login} options={{ title: 'Login Form' }} />
          <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'HomeScreen' }} />
          <Stack.Screen name="Camera" component={Camera} options={{ title: 'Camera' }} />
          <Stack.Screen name="Event" component={Event} options={{ title: 'Event Details' }} />
          <Stack.Screen name="EventsIMade" component={ChatBot} options={{ title: 'Events I Made' }} />
          <Stack.Screen name="EditEvent" component={EditEvent} options={{ title: 'Edit Event' }} />
          <Stack.Screen name="EditUser" component={EditUser} />
          <Stack.Screen name="Profile" component={Profile} />
          <Stack.Screen name="Events" component={UserScreens} />
        </Stack.Navigator>
      </NavigationContainer>
    </MainContextProvider>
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
    borderRadius: 25,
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
