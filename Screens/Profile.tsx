import React, { useContext, useState, useEffect } from 'react';
import { ImageBackground, Text, TouchableOpacity, View, Image } from 'react-native';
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
    navigation.navigate('UserScreens', {
      screen: 'Home'
    });
  }
  function fetchRegisteredEvents() {
    registeredEvents(currentUser?._id);
  }
  function handleEdit() {
    //עמוד או קומפוננטה?
  }
  function handleRecipes() {
    //..עמוד או קומפוננטה ?
  }
  function handleEventsMadeByUser() {
    //עמוד או קומפוננטה?

  }
  const navigation = useNavigation();

  return (
    <ImageBackground source={image} style={styles.image}>
      <SafeAreaView>
        <Text style={styles.profileImg}>
          <Image source={{ uri: currentUser?.user_image }} style={styles.pImg} />
        </Text>
        <Text style={styles.name}>{currentUser?.user_lastName} {currentUser?.user_firstName}</Text>
        <View style={styles.info}>
          <Text style={styles.buttonText} >Recipes</Text>
          <Text style={styles.buttonText} onPress={fetchRegisteredEvents}>Events I Made</Text>
          <Text style={styles.buttonText} onPress={handleEdit}>Edit User</Text>
          <Text style={styles.buttonText} onPress={handleLogout}>Logout</Text>
        </View>
        
      </SafeAreaView>
    </ImageBackground>
  )
}
const styles = StyleSheet.create({
  profileImg: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pImg:{
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
    alignSelf: 'center',
    justifyContent: 'center',
    borderColor: 'white',
    borderWidth: 3,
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
    resizeMode: "cover",
    justifyContent: "center"
  },
  name: {
    color: 'white',
    fontSize: 30,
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
    height: 240,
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
