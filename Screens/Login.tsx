import { Dimensions, ImageBackground, StyleSheet, Text, View, Button, ScrollView, TouchableOpacity, Alert } from 'react-native';
import React, { Component, useContext, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TextInput } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { MainContext } from '../Context/MainContext';
import { user } from '../Types/User';

const { width, height } = Dimensions.get('window');
const image = require('../Images/background.jpg');

export default function Login() {
  const { login } = useContext<any>(MainContext);
  const { setCurrentUser } = useContext<any>(MainContext);
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const handleSubmit = async () => {
    try {
      console.log(email, password);
      let res = await login(email, password);
      if (res) {
        navigation.navigate('UserScreens', {
          screen: 'Events'
        } );
      }
    } catch (error) {
      Alert.alert('Error', 'Invalid email or password');
      console.error('Error logging in:', error);
    }
  };


  return (
    <ImageBackground source={image} style={styles.image}>
      <SafeAreaView style={styles.safeArea}>

        <View style={styles.formContainer}>
          <Text style={styles.text}>eatNmeat</Text>
          <View style={styles.container}>
            <TextInput onChangeText={(t) => setEmail(t)} style={styles.input} placeholder='Email' />
            <TextInput onChangeText={(t) => setPassword(t)} style={styles.input} placeholder='Password' />
          </View>
          <View style={styles.button}>
            <TouchableOpacity onPress={handleSubmit}>
              <Text style={styles.buttonText}>Log in</Text>
            </TouchableOpacity>
          </View>
        </View>


        <View style={styles.footer}>
          <Text style={styles.followText}>Lets Be Friends !</Text>
          <View style={styles.iconRow}>
            <TouchableOpacity style={styles.iconContainer} onPress={() => console.log('Instagram')}>
              <Ionicons name="logo-instagram" size={30} color="black" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconContainer} onPress={() => console.log('Email')}>
              <Ionicons name="logo-twitter" size={30} color="black" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconContainer} onPress={() => console.log('TikTok')}>
              <Ionicons name="logo-tiktok" size={30} color="black" />
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}


const styles = StyleSheet.create({
  text: {
    paddingTop: 50,
    fontSize: 45,
    color: 'white',
    shadowColor: 'black',
    shadowOpacity: 0.3,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
    marginTop: 100,
    marginBottom: 100,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: 'white',
    width: 81,
    height: 61,
    borderRadius: 25,
    paddingVertical: 20,
    paddingHorizontal: 15,
    marginLeft: 135,
    alignItems: 'center',
    borderColor: 'pink',
    borderWidth: 1,
    fontWeight: 'bold',
  },
  buttonText: {
    color: 'grey',
    fontSize: 16,
    fontWeight: 'bold',
  },
  container: {
    padding: width * 0.05,
    justifyContent: 'center',
    paddingBottom: height * 0.05,
  },
  image: {
    width: width,
    height: height,
    resizeMode: 'cover',
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    height: height * 0.085,
    width: width * 0.8,
    borderColor: 'pink',
    borderWidth: 1,
    marginBottom: height * 0.02,
    paddingLeft: width * 0.02,
    backgroundColor: 'white',
    opacity: 0.8,
    borderRadius: 8,
  },
  footer: {
    backgroundColor: 'white',
    paddingVertical: 15,
    paddingHorizontal: 15,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    alignItems: 'center',
    borderRadius: 26,
    paddingBottom: 30,
    right: -19,
  },
  followText: {
    fontSize: 20,
    marginBottom: 15,
    fontWeight: 'bold',
    color: '#F598B6',
  },
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '100%',
  },
  iconContainer: {
    alignItems: 'center',
  },
  iconHome: {
    position: 'absolute',
    top: 15,
    left: 0,
  },
  iconText: {
    fontSize: 12,
    marginTop: 5,
  },
  safeArea: {
    flex: 1,
  },
  scrollViewContainer: {
    flexGrow: 1,
  },
  formContainer: {
    flex: 1,
  },
});
