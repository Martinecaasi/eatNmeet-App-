import { Dimensions, StyleSheet, Text, View, TouchableOpacity, Alert, ImageBackground } from 'react-native';
import React, { useState, useContext } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MainContext } from '../Context/MainContext';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function Login() {
  const { login } = useContext<any>(MainContext);
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async () => {
    try {
      let res = await login(email, password);
      if (res) {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Events', params: { screen: 'Profile' } }],
        });
      }
    } catch (error) {
      Alert.alert('Error', 'Invalid email or password');
    }
  };
  

  return (
    <ImageBackground source={require('../Images/background.jpg')} style={styles.image} resizeMode="cover">
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Text style={styles.loginText}>Login</Text>
          <TextInput 
            style={styles.input} 
            placeholder='Email' 
            placeholderTextColor="black"
            onChangeText={(t) => setEmail(t)} 
          />
          <TextInput 
            style={styles.input} 
            placeholder='Password' 
            placeholderTextColor="black"
            secureTextEntry={true}
            onChangeText={(t) => setPassword(t)} 
          />
          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>

          <View style={styles.socialIcons}>
            <TouchableOpacity onPress={() => console.log('Facebook')}>
              <Ionicons name="logo-facebook" size={30} color="black" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => console.log('Instagram')}>
              <Ionicons name="logo-instagram" size={30} color="black" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => console.log('Twitter')}>
              <Ionicons name="logo-twitter" size={30} color="black" />
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: width * 0.8,
    alignItems: 'center',
  },
  loginText: {
    fontSize: 45,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 50,
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: 'black',
    borderWidth: 1,
    borderRadius: 25,
    paddingHorizontal: 15,
    marginBottom: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  button: {
    width: '100%',
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderWidth: 1,
    borderColor: 'black',

  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  socialIcons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '60%',
    marginTop: 40, 
  },
});
