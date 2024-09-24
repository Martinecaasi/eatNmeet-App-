import { StyleSheet, Text, View, TextInput, Button, Switch, ImageBackground, TouchableOpacity, Platform, ScrollView } from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import { user, Address } from '../Types/User';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Dimensions } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useNavigation } from '@react-navigation/native';
import { MainContext } from '../Context/MainContext';

const { width, height } = Dimensions.get('window');

export default function Register() {
  const { userRegister } = useContext<any>(MainContext);
  const {currentUser} = useContext<any>(MainContext);

  const [user, setUser] = useState<any>({
    costumerNum: '',
    user_id: '',
    user_lstName: '',
    user_firstName: '',
    user_address: '',
    user_email: '',
    user_password: '',
    user_birthdate: new Date(),
    user_image: '',
    user_phoneNumber: '',
    user_allergies: '',
    user_kosher: '',
    user_reviews: ''
  });

  const [address, setAddress] = useState<any>({
    city: 'City',
    street_Name: 'Street Name',
    street_Num: 'Street Number',
    appartment_Num: 'Appartment Number',
    appartment_Floor: 'Floor',
  });

  useEffect(() => {
    if (!(user.user_birthdate instanceof Date)) {
      console.log("user_birthdate is not a Date, setting it to a valid Date.");
      setUser((prevUser: user) => ({ ...prevUser, user_birthdate: new Date() }));
    }
  }, []);

  const handleChange = (name: string, value: any) => {
    setUser({ ...user, [name]: value });
  };

  const handleAddressChange = (name: string, value: any) => {
    setAddress({ ...address, [name]: value });
  };

  const handleAddUser = () => {
    address.street_Num = Number(address.street_Num);
    address.appartment_Num = Number(address.appartment_Num);
    address.appartment_Floor = Number(address.appartment_Floor);

    const newUser = {
      ...user,
      user_address: address,
    };

    console.log(newUser);
    userRegister(newUser).then(() => {
      console.log('User added to db');
      //navigation.navigate('Home');
    });
  };
  
  const handleDateChange = (event: any, selectedDate: any | undefined) => {
    if (selectedDate) {
      handleChange('user_birthdate', selectedDate);
    }
  };

  const image = require('../Images/background.jpg');
  const navigation = useNavigation();

  return (
    <ImageBackground source={image} style={styles.image}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollViewContent}>
          <View style={styles.container}>
            <Text style={styles.title}>Register</Text>
            <TextInput
              style={styles.input}
              placeholder="First Name"
              value={user.user_firstName}
              onChangeText={(text) => handleChange('user_firstName', text)}
            />
            <TextInput
              style={styles.input}
              placeholder="Last Name"
              value={user.user_lstName}
              onChangeText={(text) => handleChange('user_lstName', text)}
            />
              <TouchableOpacity style={styles.datePicker}>
              <DateTimePicker
                value={user.user_birthdate}
                mode="date"
                textColor='black'
                display="spinner"
                maximumDate={new Date( 2006, 12, 31)}
                minimumDate={new Date(1960, 1, 1)}
                onChange={handleDateChange}
              />
            </TouchableOpacity>

            <TextInput
              style={styles.input}
              placeholder="City"
              value={user.user_address.city}
              onChangeText={(text) => handleAddressChange('user_address.city', text)}
            />
            <TextInput
              style={styles.input}
              placeholder="Street Name"
              value={user.user_address.street_Name}
              onChangeText={(text) => handleAddressChange('user_address.street_Name', text)}
            />
            <TextInput
              style={styles.input}
              placeholder="Street Number"
              value={user.user_address.street_Num}
              onChangeText={(text) => handleAddressChange('user_address.street_Num', text)}
            />
            <TextInput
              style={styles.input}
              placeholder="Appartment Number"
              value={user.user_address.appartment_Num}
              onChangeText={(text) => handleAddressChange('user_address.appartment_Num', text)}
            />
            <TextInput
              style={styles.input}
              placeholder="Floor"
              value={user.user_address.appartment_Floor}
              onChangeText={(text) => handleAddressChange('user_address.appartment_Floor', text)}
            />
            <TextInput
              style={styles.input}
              placeholder="Email"
              value={user.user_email}
              onChangeText={(text) => handleChange('user_email', text)}
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              secureTextEntry={true}
              value={user.user_password}
              onChangeText={(text) => handleChange('user_password', text)}
            />

            <TextInput
              style={styles.input}
              placeholder="Phone Number"
              value={user.user_phoneNumber}
              onChangeText={(text) => handleChange('user_phoneNumber', text)}
            />
            <TextInput
              style={styles.input}
              placeholder="Allergies"
              value={user.user_allergies}
              onChangeText={(text) => handleChange('user_allergies', text)}
            />
            <View style={styles.switchContainer}>
              <Text>Kosher </Text>
              <Switch
                value={user.user_kosher}
                onValueChange={(value) => handleChange('user_kosher', value)}
              />
            </View>
            <View style={styles.buttonsContainer}>
              <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Home')}>
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={handleAddUser}>
                <Text style={styles.buttonText}>Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    marginTop: 20,
  },
  scrollViewContent: {
    paddingBottom: 130, 
  },
  image: {
    flex: 1,
    width: width,
    height: height,
  },
  datePicker: {
    marginBottom: 20,
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 8,
    opacity: 0.9,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  button: {
    backgroundColor: 'white',
    borderRadius: 25,
    paddingVertical: 20,
    width: width * 0.3,
    paddingHorizontal: 15,
    margin:20,
    alignItems: 'center',
  },
  buttonText: {
    color: 'black',
    fontSize: 14,
    fontWeight: 'bold',
  },
  container: {
    flex: 1,
    padding: width * 0.05,
    justifyContent: 'center',
  },
  title: {
    fontSize: width * 0.12,
    fontWeight: 'bold',
    marginBottom: height * 0.03,
    textAlign: 'center',
    color: 'white',
  },
  input: {
    height: height * 0.08,
    borderColor: 'pink',
    borderWidth: 1,
    marginBottom: height * 0.02,
    paddingLeft: width * 0.02,
    backgroundColor: 'white',
    opacity: 0.8,
    borderRadius: 8,
    marginTop:10,
  },
  switchContainer: {
    marginLeft: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: height * 0.02,
  },
});
