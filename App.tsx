import { Camera } from 'expo-camera';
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
import Nav from './Components/Nav';
import FaceR from './Components/face-ai';
import FaceReco from './Components/face-ai';
import 'react-native-gesture-handler';
// import SwiperComponent from './Screens/onBording';


export default function App() {
  return (
     /*<View style={styles.container}>
      <HomeScreen/>
      <StatusBar style="auto" />
     </View>*/
     //<Nav />
    // <CreateEvent/>
    <Nav/>
    // <SwiperComponent/>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
