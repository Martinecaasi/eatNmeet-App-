import { Image, StyleSheet, Text, View, TextInput, Button, Switch, ImageBackground, TouchableOpacity, Platform, ScrollView, FlatList } from 'react-native';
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
    user.user_address.city = city;
    setFilteredCities([]);
  };

  useEffect(() => {
    if (!(user.user_birthdate instanceof Date)) {
      console.log("user_birthdate is not a Date, setting it to a valid Date.");
      setUser((prevUser: user) => ({ ...prevUser, user_birthdate: new Date() }));
    }
  }, []);

  const handleChange = (name: string, value: any) => {
    if (name.startsWith('user_address.')) {
      const addressField = name.split('.')[1]; 
      setUser((prevUser: any) => ({
        ...prevUser,
        user_address: {
          ...prevUser.user_address,
          [addressField]: value,
        },
      }));
    } else {
      setUser({ ...user, [name]: value });
    }
  };
  
  
  const handleAddUser = async () => {
  
    if(!user.user_image) {
      user.user_image = 'https://i.pinimg.com/474x/bd/76/c9/bd76c95ebd9fbfa54e4a818f0c0caf63.jpg';
    }
    const newUser = {
      ...user
    };
    delete newUser.kosher;

    console.log(newUser);
    try {
      console.log(newUser);
      let User = await userRegister(newUser);
      console.log(User);
      if (User) {
        navigation.navigate('UserScreens', {
          screen: 'Events'
        });
      }
    }
    catch (error) {
      console.error(error)
    }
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
            <View>
            <Image source={{ uri: user.user_image || 'https://i.pinimg.com/474x/bd/76/c9/bd76c95ebd9fbfa54e4a818f0c0caf63.jpg' }} style={styles.profileImage} />
              <TextInput
                style={styles.input}
                placeholder="Profile image URL"
                value={user.user_image}
                onChangeText={(uri) => handleChange('user_image', uri)}
              />
            </View>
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
              onChangeText={(text) => handleChange('user_lastName', text)}
            />
              <TextInput
              style={styles.input}
              placeholder="User Id"
              value={user.user_id}
              keyboardType="numeric"
              maxLength={9}
              onChangeText={(text) => handleChange('user_id', text)}
            />
            <TouchableOpacity style={styles.datePicker}>
              <DateTimePicker
                value={user.user_birthdate}
                mode="date"
                textColor='black'
                display="spinner"
                maximumDate={new Date(2006, 12, 31)}
                minimumDate={new Date(1960, 1, 1)}
                onChange={handleDateChange}
              />
            </TouchableOpacity>

            <View>
              <TextInput
                style={styles.suggestionsInput}
                placeholder="City"
                value={query}
                onChangeText={(text) => handleSearch(text)}
              />
             <FlatList
    data={filteredCities}
    keyExtractor={(item, index) => index.toString()}
    renderItem={({ item }) => (
      <TouchableOpacity onPress={() => handleSelectCity(item)}>
        <Text style={styles.suggestion}>{item}</Text>
      </TouchableOpacity>
    )}
    style={styles.suggestionsContainer}
    nestedScrollEnabled={true} // מאפשר גלילה מקוננת
  />
            </View>

            <TextInput
              style={styles.input}
              placeholder="Street Name"
              value={user.user_address.street_Name}
              onChangeText={(text) => handleChange('user_address.street_Name', text)}
            />
            <TextInput
              style={styles.input}
              placeholder="Street Number"
              keyboardType="numeric"
              maxLength={3}
              value={user.user_address.street_Num}
              onChangeText={(text) => handleChange('user_address.street_Num', text)}
            />
            <TextInput
              style={styles.input}
              maxLength={2}
              keyboardType="numeric"
              placeholder="Appartment Number"
              value={user.user_address.appartment_Num}
              onChangeText={(text) => handleChange('user_address.appartment_Num', text)}
            />
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              placeholder="Floor"
              maxLength={2}
              value={user.user_address.appartment_Floor}
              onChangeText={(text) => handleChange('user_address.appartment_Floor', text)}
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
              keyboardType="numeric"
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
              <Text style={styles.kosher}>Kosher </Text>
              <Switch style={styles.kosherSwitch}
                ios_backgroundColor={'white'}
                trackColor={{ false: 'grey', true: 'white' }}
                thumbColor={user.user_kosher ? '#49e36f' : 'grey'}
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
  kosher: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black', 
  },
  kosherSwitch: {
    marginLeft: 10,
    borderColor:'black',
    borderWidth: 1,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    marginBottom: height * 0.02,
    borderRadius: 8,
    width:150,
    padding:5,
    backgroundColor: 'white',
  },
  suggestionsInput: {
    marginBottom: 13,
    paddingLeft: 10,
    height: height * 0.08,
    backgroundColor: 'white',
    opacity: 0.8,
    borderRadius: 8,
    marginTop: 10,
    fontSize: 16,
  },
  suggestionsContainer: {
    backgroundColor: 'white',
    opacity: 0.9,
    borderRadius: 12,
    marginBottom: 20,
    maxHeight: 150,
  },
  suggestion: {
    padding: 10,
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
    margin: 20,
    alignItems: 'center',
    borderColor:'white',
    borderWidth: 3,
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
    color: 'black',
  },
  input: {
    height: height * 0.08,
    color: 'black',
    fontSize: 16,
    marginBottom: height * 0.02,
    paddingLeft: width * 0.02,
    backgroundColor: 'white',
    opacity: 0.8,
    borderRadius: 8,
    marginTop: 10,
  },
}); 