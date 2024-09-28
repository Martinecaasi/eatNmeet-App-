import React, { useEffect, useState } from 'react';
import { Dimensions, ImageBackground, StyleSheet, View, TouchableOpacity, Text, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

const logoImages = [
  require('../Images/logos/logo1.png'),
  require('../Images/logos/logo2.png'),
  require('../Images/logos/logo3.png'),
  require('../Images/logos/logo4.png'),
  require('../Images/logos/logo5.png')
];

const { width, height } = Dimensions.get('window');


export default function HomeScreen() {
  const navigation = useNavigation();
  const [currentLogo, setCurrentLogo] = useState(null);

  useEffect(() => {
    const randomLogo = logoImages[Math.floor(Math.random() * logoImages.length)];
    setCurrentLogo(randomLogo);
  }, []);

  return (
  
    <SafeAreaView style={styles.container}>
    <View style={styles.logoContainer}>
      <Text style={styles.heading}>WELCOME TO</Text>
      {currentLogo && <Image source={currentLogo} style={styles.logoImage} />}
    </View>

    <View style={styles.buttonContainer}>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Register")}>
        <Text style={styles.buttonText}>New User</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Login")}>
        <Text style={styles.buttonText}>Already A User</Text>
      </TouchableOpacity>
    </View>
  </SafeAreaView>
 
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center', // Center the content vertically
    alignItems: 'center', // Center the content horizontally
  },
  image: {
    width: width,
    height: height,
    resizeMode: 'cover',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20, // Reduced spacing between text and logo
  },
  logoImage: {
    width: 250,
    height: 70,
    resizeMode: 'contain',
    marginTop: 1, 
  },
  heading: {
    fontSize: 40,
    color: '#000',
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 1, 
    letterSpacing: 2,  
  },
  buttonContainer: {
    flexDirection: 'column',
    marginTop: 1, 
  },
  button: {
    backgroundColor: '#FFD5EA', 
    padding: 15,
    marginVertical: 8, 
    borderRadius: 25,
    width: 250,
    alignItems: 'center',
    borderColor: '#000',
    borderWidth: 1,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
});