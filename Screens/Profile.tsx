import React, { useContext, useState } from 'react';
import { ImageBackground, Text, TouchableOpacity, View, Image } from 'react-native';
import { StyleSheet } from 'react-native';
import { MainContext } from '../Context/MainContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

export default function Profile() {
  const image = require('../Images/background.jpg');
  const { currentUser, logout, registeredEvents } = useContext<any>(MainContext);
  const [data, setData] = useState({
    user_firstName: '',
    user_lastName: '',
    user_email: '',
    user_birthdate: '',
    user_password: '',
    user_image: '',
    user_phoneNumber: '',
    user_allergies: '',
    user_kosher: '',
    user_about: '',
  });

  const navigation = useNavigation();

  function handleLogout() {
    logout();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home', params: { screen: 'HomeScreen' } }],
    });
  }

  function fetchRegisteredEvents() {
    registeredEvents(currentUser?._id);
  }

  function handleEdit() {
    navigation.navigate('EditUser');
  }

  return (
    <ImageBackground source={image} style={styles.image}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.profileContainer}>
          <Image source={{ uri: currentUser?.user_image }} style={styles.pImg} />
          <Text style={styles.name}>{currentUser?.user_lastName} {currentUser?.user_firstName}</Text>
        </View>
        
        <View style={styles.info}>
          {/* <TouchableOpacity onPress={() => console.log('Recipes pressed')}>
            <Text style={styles.buttonText} >Recipes</Text>
          </TouchableOpacity> */}
          {/* <TouchableOpacity onPress={fetchRegisteredEvents}>
            <Text style={styles.buttonText}>Events I Made</Text>
          </TouchableOpacity> */}
          <TouchableOpacity onPress={handleEdit}>
            <Text style={styles.buttonText}>Edit User</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleLogout}>
            <Text style={styles.buttonText}>Logout</Text>
          </TouchableOpacity>
          
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  pImg: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
    borderColor: 'white',
    borderWidth: 3,
  },
  name: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    shadowColor: 'black',
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  info: {
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    width: 350,
  },
  buttonText: {
    color: 'pink',
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    margin: 10,
    borderRadius: 13,
  },
  image: {
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
  },
});
