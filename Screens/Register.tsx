import React, { useContext, useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View, TextInput, Switch, ImageBackground, TouchableOpacity, ScrollView, FlatList, Modal } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MainContext } from '../Context/MainContext';
import { string } from '@tensorflow/tfjs';

const { width, height } = Dimensions.get('window');

export default function Register() {
  const { userRegister } = useContext<any>(MainContext);
  const navigation = useNavigation();
  const [query, setQuery] = useState('');
  const [cities, setCities] = useState<any[]>([]);
  const [filteredCities, setFilteredCities] = useState<any[]>([]);
  const [user, setUser] = useState<any>({
    user_id: '',
    user_lastName: '',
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


  useEffect(() => {
    const fetchCities = async () => {
      try {
        const response = await fetch('https://data.gov.il/api/3/action/datastore_search?resource_id=e9701dcb-9f1c-43bb-bd44-eb380ade542f&limit=100000');
        const data = await response.json();
        const cityNames = Array.from(new Set(data.result.records.map((record: any) => record.name_in_english)));
        setCities(cityNames);
      } catch (error) {
        console.error('Error fetching cities:', error);
      }
    };
    fetchCities();
  }, []);
  const handleSearch = (text: string) => {
    setQuery(text);
    if (text) {
      const filtered = cities.filter((city) =>
        city.toLowerCase().startsWith(text.toLowerCase())
      );
      setFilteredCities(filtered);
    } else {
      setFilteredCities([]);
    }
  };

  const handleSelectCity = (city: string) => {
    setQuery(city);
    setFilteredCities([]);
    setUser({ ...user, user_address: { ...user.user_address, city: city } })
  };
  const handleDateChange = (event: any, date: Date | undefined) => {
    setShowPicker(false);
    setSelectedDate(date);
    setUser((prevUser: any) => ({ ...prevUser, user_birthdate: date }));
  };
  const handleCancel = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home', params: { screen: 'HomeScreen' } }],
    });
  }
  const handleAddUser = async () => {
    if (user.user_image === '') {
      user.user_image = 'https://i.pinimg.com/736x/ee/79/2b/ee792b23230f5071ba8a105cddc592af.jpg';
    }
    if (user.user_allergies === '') {
      user.user_allergies = 'None';
    }
    if (user.user_kosher === '') {
      user.user_kosher = 'Non Kosher'; 
    }
    console.log('before api call', user);
    try {
      let res = await userRegister(user);
      console.log('after api call', res);
  
      if (res && res.status === 200) {  
        alert('User created successfully!');
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login', params: { screen: 'Login' } }],
        });

        setUser(
          {
            user_id: '',
            user_lastName: '',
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
            }           
          }
        )

        alert('User created successfully!');
        // Clear inputs by resetting user state
        setUser({
          user_id: '',
          user_lastName: '',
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
        setSelectedDate(undefined); 
        setQuery(''); 
      }
    } catch (error) {
      console.error(error);
      alert('User Registration failed. Please try again.');
    }
  };
  


  return (
    <ImageBackground source={require('../Images/background.jpg')} style={styles.image} resizeMode="cover">
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollViewContent}>
          <View style={styles.container}>
            <Text style={styles.title}>Register</Text>
            <View>
              <Image
                source={{ uri: user.user_image || 'https://i.pinimg.com/736x/ee/79/2b/ee792b23230f5071ba8a105cddc592af.jpg' }}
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
              placeholder="Email"
              placeholderTextColor="black"
              value={user.user_email}
              onChangeText={(text) => setUser({ ...user, user_email: text })}
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="black"
              value={user.user_password}
              onChangeText={(text) => setUser({ ...user, user_password: text })}
            />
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
              value={user.user_lastName}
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
            <TextInput
              style={styles.input}
              placeholder="Phone Number"
              placeholderTextColor="black"
              value={user.user_phoneNumber}
              keyboardType="numeric"
              maxLength={10}
              onChangeText={(text) => setUser({ ...user, user_phoneNumber: text })}
            />
            <TouchableOpacity style={styles.dateInput} onPress={() => setShowPicker(true)}>
              <View style={styles.dateContainer}>
                <Text style={styles.dateText}>
                  {selectedDate ? selectedDate.toDateString() : 'Enter Birthdate'}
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
              onChangeText={handleSearch}
            />
            {filteredCities.length > 0 && (
              <ScrollView style={styles.cityList}>
                {filteredCities.map((city) => (
                  <TouchableOpacity key={city} onPress={() => handleSelectCity(city)}>
                    <Text style={styles.cityItem}>{city}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            )}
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
            <TextInput
              style={styles.input}
              placeholder="Allergies ?"
              placeholderTextColor="black"
              value={user.user_allergies}
              onChangeText={(text) => setUser({ ...user, user_allergies: text })}
            />
<View style={styles.switchContainerKosher}>
  <Text style={styles.labelKo}>
    {user.user_kosher === 'true' ? 'Kosher' : 'Non-Kosher'}
  </Text>
  <Switch
    trackColor={{ false: 'grey', true: 'white' }}
    thumbColor={user.user_kosher === 'true' ? '#49e36f' : 'grey'}
    value={user.user_kosher === 'true'} 
    onValueChange={(value) => 
      setUser({ ...user, user_kosher: value ? 'true' : 'false' }) 
    }
  />
</View>


            <View style={styles.buttonsContainer}>
              <TouchableOpacity style={styles.button} onPress={handleCancel}>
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
  switchContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    opacity: 0.8,
    borderRadius: 50,
    width: 120,
    borderColor: 'black',
    borderWidth: 2,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: height * 0.02,
    marginLeft: 10,
  },
  cityList: {
    maxHeight: 200,
    width: 350,
    backgroundColor: 'white',
    borderRadius: 10,
    marginTop: 10,
  },
  cityItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    fontSize: 16,
  },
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
    height: 70,
    width: width * 0.9,
    borderRadius: 50,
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
  switchContainerKosher: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
  },
  labelKo: {
    fontSize: 16,
  },

});
