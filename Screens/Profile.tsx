import React, { useContext, useState, useEffect } from 'react';
import { ImageBackground, Text, TouchableOpacity, View } from 'react-native';
import { StyleSheet } from 'react-native';
import { MainContext } from '../Context/MainContext'
import { ScrollView } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { EditUser } from '../Context/MainContext'

export default function Profile() {
  const image = require('../Images/background.jpg');
  const { currentUser } = useContext<any>(MainContext);
  const { logout } = useContext<any>(MainContext);
  const { registeredEvents } = useContext<any>(MainContext);
  const { EditUser } = useContext<any>(MainContext);
  const [data, setData] = useState({
    user_firstName: '',
    user_lstName: '',
    user_email: '',
    user_birthdate: '',
    user_password: '',
    user_image: '',
    user_phoneNumber: '',
    user_allergies: '',
    user_kosher: '',
    user_reviews: ''
  });
  function handleLogout() {
    logout();
  }
  function fetchRegisteredEvents() {
    registeredEvents(currentUser?._id);
  }
  function handleEdit() {
    <EditUser />
  }
  const navigation = useNavigation();
  function handleCalenderPress() {
    navigation.navigate('UserScreens', {
      screen: 'Calendar'
    });
  }
  return (
    <ImageBackground source={image} style={styles.image}>
      <SafeAreaView>
        <Text style={styles.profileImg}><Ionicons name="person-circle" size={160} color="white" /></Text>
        <Text style={styles.name}>{currentUser?.user_firstName} {currentUser?.user_lstName}'s Profile</Text>
        <View style={styles.info}>
          <Text style={styles.buttonText} >Recipes</Text>
          <Text style={styles.buttonText} onPress={handleEdit}>Edit User  </Text>
          <Text style={styles.buttonText} onPress={handleLogout}>Logout</Text>
        </View>
        <View style={styles.footer}>
        </View>
      </SafeAreaView>
    </ImageBackground>
  )
}
const styles = StyleSheet.create({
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
    resizeMode: "cover",
    justifyContent: "center"
  },
  name: {
    color: 'white',
    fontSize: 35,
    fontWeight: 'bold',
    textAlign: 'center',
    shadowColor: 'black',
    shadowOpacity: 0.3,
    shadowRadius: 12,
    bottom: 170,
  },
  info: {
    alignItems: 'center',
    backgroundColor: 'white',
    position: 'absolute',
    borderRadius: 12,
    padding: 20,
    height: 210,
    width: 350,
    bottom: -60,
    marginLeft: 20,
  },
  profileImg: {
    alignItems: 'center',
    bottom: 100,
    marginBottom: 100,
    color: 'white',
    fontSize: 35,
    fontWeight: 'bold',
    textAlign: 'center',
    shadowColor: 'black',
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  footer: {
    alignItems: 'center',
    backgroundColor: 'white',
    position: 'absolute',
    bottom: -225,
    width: '100%',
    height: 70,
    borderRadius: 26,
  },
});
