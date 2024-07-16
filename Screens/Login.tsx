import { Dimensions, ImageBackground, StyleSheet, Text, View } from 'react-native';
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { TextInput } from 'react-native';


const { width, height } = Dimensions.get('window');
const image = require('/Users/martinecaasi/Documents/GitHub/eatNmeet-App/Images/background.jpg');

export default function Login() {
  
  return (
  <SafeAreaView>
     <ImageBackground source={image} style={styles.image}>
     <View>
      <Text style={styles.text}>Login</Text>
      <View style={styles.container}>
          <TextInput style={styles.input} placeholder='Email'/>
          <TextInput style={styles.input} placeholder='Password'/>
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