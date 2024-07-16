import { Camera } from 'expo-camera';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Selfie from './Screens/Camera';
import Map from './Components/Map';
import AddEvent from './Components/CreateEvent';
import CreateEvent from './Components/CreateEvent';
import Calendar from './Screens/Calendar';
import HomeScreen from './Screens/HomeScreen';
import Register from './Components/Register';
import Login from './Screens/Login';

export default function App() {
  return (
    <View style={styles.container}>
     <HomeScreen/>
      <StatusBar style="auto" />
    </View>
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
