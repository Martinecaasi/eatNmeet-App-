import { Dimensions, ImageBackground, StyleSheet, Text, View, Button } from 'react-native';
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { TextInput } from 'react-native';


const { width, height } = Dimensions.get('window');
const image = require('../Images/background.jpg');
import { useNavigation } from '@react-navigation/native';

export default function Event(event:Event) {
  const navigation = useNavigation();
  return (
  <SafeAreaView>
     <ImageBackground source={image} style={styles.image}>
     <View>
      <Text style={styles.text}>Login</Text>
      <View style={styles.container}>
          <Text>event info</Text>
      </View>
     </View>
     </ImageBackground>
  </SafeAreaView>
  )
}

const styles = StyleSheet.create({
text: {
   fontSize: 24,
   color: 'black',
   marginBottom: 20,
   textAlign:'center',
},
container: {
    flex: 1,
    padding: width * 0.05,
    justifyContent: 'center',
},
  image: {
    width: width,
    height: height,
    resizeMode: 'cover',
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
          height: height * 0.05,
          borderColor: 'gray',
          borderWidth: 1,
          marginBottom: height * 0.02,
          paddingLeft: width * 0.02,
          backgroundColor: 'white',
          opacity: 0.8,
        },
})