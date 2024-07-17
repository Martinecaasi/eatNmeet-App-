import React from 'react';
import { Dimensions, ImageBackground, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');
const image = require('../Images/background.jpg');
//onPress={() => navigation.navigate("About")}
export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground source={image} style={styles.image}>
        <View>
          <Text style={styles.text}>WELCOME TO eatNmeet</Text>
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText} onPress={() => navigation.navigate("Register")}>New User</Text>
            </TouchableOpacity>           
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText} onPress={() => navigation.navigate("Login")}>Already A User</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    width: width,
    height: height,
    resizeMode: 'cover',
    justifyContent: 'center',
    alignItems: 'center',
  },

  text: {
    fontSize: 24,
    color: 'black',
    marginBottom: 20,
    textAlign:'center',
  },
  buttonContainer: {
    flexDirection: 'row',
  },
  button: {
    backgroundColor: '#F598B6',
    padding: 10,
    marginHorizontal: 10,
    borderRadius: 5,
    alignItems:'center'
  },
  buttonText: {
    fontSize: 16,
    color: 'white',
  },
});

// orange: #F9C194 LightPink: #EFD1DF Torquise: #8EDAD9 yellow: #F7ECD1 DarkPink: #F598B6