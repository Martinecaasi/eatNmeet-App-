import React, { useState } from 'react';
import { Image, StyleSheet, Text, View, TextInput, Switch, ImageBackground, TouchableOpacity, ScrollView, FlatList, Modal } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Register() {
  const [query, setQuery] = useState('');
  const [cities, setCities] = useState<any[]>([]);
  const [filteredCities, setFilteredCities] = useState<any[]>([]);
  const [user, setUser] = useState<any>({
    user_id: '',
    user_lstName: '',
    user_firstName: '',
    user_email: '',
    user_password: '',
    user_birthdate: new Date(),
    user_image: '',
    user_phoneNumber: '',
    user_allergies: '',
    user_kosher: '',
    user_address: {
      city: '',
      street_Name: '',
      street_Num: '',
      appartment_Num: '',
      appartment_Floor: '',
    },
  });
  const [showPicker, setShowPicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);

  const handleDateChange = (event: any, date: Date | undefined) => {
    setShowPicker(false);
    setSelectedDate(date);
    setUser((prevUser: any) => ({ ...prevUser, user_birthdate: date }));
  };

  const handleAddUser = () => {
    // פונקציה שמטפלת בהוספת משתמש
    console.log('User added:', user);
  };

  return (
    <ImageBackground source={require('../Images/background.jpg')} style={styles.image} resizeMode="cover">
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollViewContent}>
          <View style={styles.container}>
            <Text style={styles.title}>Register</Text>
            <View>
              <Image
                source={{ uri: user.user_image || 'https://i.pinimg.com/474x/bd/76/c9/bd76c95ebd9fbfa54e4a818f0c0caf63.jpg' }}
                style={styles.profileImage}
              />
              <TextInput
                style={styles.input}
                placeholder="Profile image URL"
                placeholderTextColor="black"
                value={user.user_image}
                onChangeText={(uri) => setUser({ ...user, user_image: uri })}
              />
            </View>
            <TextInput
              style={styles.input}
              placeholder="First Name"
              placeholderTextColor="black"
              value={user.user_firstName}
              onChangeText={(text) => setUser({ ...user, user_firstName: text })}
            />
            <TextInput
              style={styles.input}
              placeholder="Last Name"
              placeholderTextColor="black"
              value={user.user_lstName}
              onChangeText={(text) => setUser({ ...user, user_lastName: text })}
            />
            <TextInput
              style={styles.input}
              placeholder="User Id"
              placeholderTextColor="black"
              value={user.user_id}
              keyboardType="numeric"
              maxLength={9}
              onChangeText={(text) => setUser({ ...user, user_id: text })}
            />

         
<TouchableOpacity style={styles.dateInput} onPress={() => setShowPicker(true)}>
  <View style={styles.dateContainer}>
    <Text style={styles.dateText}>
      {selectedDate ? selectedDate.toDateString() : 'Select Date'}
    </Text>
  </View>
</TouchableOpacity>

            {showPicker && (
              <DateTimePicker
                value={user.user_birthdate}
                mode="date"
                display="spinner"
                maximumDate={new Date(2006, 12, 31)}
                minimumDate={new Date(1960, 1, 1)}
                onChange={handleDateChange}
              />
            )}

            <TextInput
              style={styles.input}
              placeholder="City"
              placeholderTextColor="black"
              value={query}
              onChangeText={(text) => setQuery(text)}
            />
            <TextInput
              style={styles.input}
              placeholder="Street Name"
              placeholderTextColor="black"
              value={user.user_address.street_Name}
              onChangeText={(text) => setUser({ ...user, user_address: { ...user.user_address, street_Name: text } })}
            />
            <TextInput
              style={styles.input}
              placeholder="Street Number"
              keyboardType="numeric"
              maxLength={3}
              placeholderTextColor="black"
              value={user.user_address.street_Num}
              onChangeText={(text) => setUser({ ...user, user_address: { ...user.user_address, street_Num: text } })}
            />
            <TextInput
              style={styles.input}
              maxLength={2}
              keyboardType="numeric"
              placeholder="Appartment Number"
              placeholderTextColor="black"
              value={user.user_address.appartment_Num}
              onChangeText={(text) => setUser({ ...user, user_address: { ...user.user_address, appartment_Num: text } })}
            />
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              placeholder="Floor"
              placeholderTextColor="black"
              maxLength={2}
              value={user.user_address.appartment_Floor}
              onChangeText={(text) => setUser({ ...user, user_address: { ...user.user_address, appartment_Floor: text } })}
            />

            <View style={styles.buttonsContainer}>
              <TouchableOpacity style={styles.button} onPress={() => console.log('Cancel')}>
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
  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
    alignSelf: 'center',
    borderColor: 'black',
    borderWidth: 3,
  },
  safeArea: {
    flex: 1,
    marginTop: 20,
  },
  scrollViewContent: {
    paddingBottom: 130,
    alignItems: 'center',
  },
  image: {
    flex: 1,
    width: '100%',
    height: '100%',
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
    color: 'black',
  },
  input: {
    height: height * 0.08,
    width: width * 0.9, 
    color: 'black',
    fontSize: 18,
    marginBottom: height * 0.02,
    paddingLeft: width * 0.02,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    opacity: 0.8,
    borderRadius: 50,
    marginTop: 10,
    borderColor: 'black',
    borderWidth: 2,
    textAlign: 'left', 
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  button: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 25,
    paddingVertical: 15,
    width: width * 0.3,
    paddingHorizontal: 15,
    alignItems: 'center',
    borderColor: 'black',
    borderWidth: 2,
  },
  buttonText: {
    color: 'black',
    fontSize: 16,
    fontWeight: 'bold',
  },
  dateInput: {
    height: 50,
    width: width * 0.9, 
    borderRadius: 25,
    borderWidth: 2,
    borderColor: 'black',
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  dateContainer: {
    width: '100%', 
    justifyContent: 'center', 
    alignItems: 'center', 
    flex: 1, 
  },
  dateText: {
    fontSize: 18,
    color: 'black',
    textAlign: 'left', 
    paddingLeft: 10,
    width: '100%', 
  },

});
