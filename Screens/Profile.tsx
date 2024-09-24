import React, { useContext, useState, useEffect } from 'react';
import { ImageBackground, Text, View } from 'react-native';
import { StyleSheet } from 'react-native';
import { MainContext } from '../Context/MainContext'
import { ScrollView } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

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
    EditUser(currentUser?._id, data);
  }
  return (
    <ImageBackground source={image} style={styles.image}>
      <SafeAreaView>
        <View>
          <Text style={styles.profileImg}><Ionicons name="person-circle" size={160} color="black" /></Text>
          <Text>{currentUser?.user_firstName} {currentUser?.user_lstName}'s Profile</Text>
          <Text onPress={fetchRegisteredEvents}>registered events</Text>
          <Text>recipes</Text>
          <Text onPress={handleEdit}>edit user information </Text>
          <Text onPress={handleLogout}>logout</Text>
        </View>
        <View style={styles.footer}>
        </View>
      </SafeAreaView>
    </ImageBackground>
  )
}
const styles = StyleSheet.create({
  image: {
    flex: 1,
    resizeMode: "cover",
    justifyContent: "center"
  },
  profileImg: {
    alignItems: 'center',

    marginBottom: 160,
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
    bottom: -349,
    width: '100%',
    height: 85,
    borderRadius: 26,
  },
});
