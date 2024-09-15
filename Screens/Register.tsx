import { StyleSheet, Text, View, TextInput, Button, Switch, ImageBackground, TouchableOpacity, Platform } from 'react-native';
import React, { useState } from 'react';
import {user,Address} from '../Types/User';
import { Picker } from '@react-native-picker/picker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Dimensions } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');
export default function Register() {
  const [user, setUser] = useState<any>({
          costumerNum:'',
          user_id:'',
          user_lstName:'',
          user_firstName:'',
          user_address:'',
          user_email:'',
          user_password:'',
          user_birthdate:new Date(),
          user_image:'',
          user_phoneNumber:'',
          user_allergies:'',
          user_kosher:'',
          user_reviews:'',
          user_eventCounter:0,
          user_cancellationCounter:0,
          user_hostingCounter:0
  });
  const [address, setAddress] = useState<any>({
    city:'City',
    street_Name:'Street Name',
    street_Num:'Street Number',
    appartment_Num:'Appartment Number',
    appartment_Floor:'Floor'
  })

  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleChange = (name: string, value: any) => {
    setUser({ ...user, [name]: value });
  };

  const handleAddUser= () => {
    //TODO: data validation
    //TODO: call registerUser from MainContext 
    console.log('user added to db');
    //navigation.navigate('Home');
  };
  const handleDateChange = (event: any, selectedDate: any) => {
    const currentDate = selectedDate || user.user_birthdate;
    setShowDatePicker(false);
    handleChange('user_birthdate', currentDate);
  };
  const image = require('../Images/background.jpg'); 
  const navigation = useNavigation();
  return (
    <ImageBackground source={image} style={styles.image}>
      <SafeAreaView style={styles.safeArea}>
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
          <TextInput
            style={styles.input}
            placeholder="Address"
            value={user.user_address}
            onChangeText={(text) => handleChange('user_address', text)}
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
          <TouchableOpacity onPress={() => setShowDatePicker(true)}>
            <TextInput
              style={styles.input}
              placeholder="Birthdate"
              value={user.user_birthdate.toDateString()}
              editable={false}
            />
          </TouchableOpacity>
          {showDatePicker && (
            <DateTimePicker
              value={user.user_birthdate}
              mode="date"
              display="default"
              onChange={handleDateChange}
            />
          )}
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
      </SafeAreaView>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    marginTop: 20,
  },
  image: {
    flex: 1,
    width: width,
    height: height,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  button: {
    backgroundColor: 'white',
    borderRadius: 25,
    paddingVertical: 20,
    paddingHorizontal: 15,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: 'grey',
    fontSize: 14,
    fontWeight: 'bold',
  },
  container: {
    flex: 1,
    padding: width * 0.05,
    justifyContent: 'center',
  },
  title: {
    fontSize: width * 0.08,
    fontWeight: 'bold',
    marginBottom: height * 0.03,
    textAlign: 'center',
    color: 'white',
  },
  input: {
    height: height * 0.06,
    borderColor: 'pink',
    borderWidth: 1,
    marginBottom: height * 0.02,
    paddingLeft: width * 0.02,
    backgroundColor: 'white',
    opacity: 0.8,
    borderRadius: 8,
  },
  switchContainer: {
    marginLeft:10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: height * 0.02,
  },
  picker: {
    height: 50,
    width: '100%',
    marginBottom: 20,
    backgroundColor: '#fafafa',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
  },
});