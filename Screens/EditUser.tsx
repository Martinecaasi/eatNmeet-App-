import { StyleSheet, Text, View, TextInput, Button, Switch, ImageBackground, TouchableOpacity, Platform, ScrollView, FlatList, Image } from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import { user, Address } from '../Types/User';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Dimensions } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useNavigation } from '@react-navigation/native';
import { MainContext } from '../Context/MainContext';

const { width, height } = Dimensions.get('window');

export default function EditUser() {
  const { EditUser, currentUser } = useContext<any>(MainContext);
  const [query, setQuery] = useState('');
  const [cities, setCities] = useState<any[]>([]);
  const [filteredCities, setFilteredCities] = useState<any[]>([]);
  const [showPicker, setShowPicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  
  let userId = currentUser?._id;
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
  });

  const [address, setAddress] = useState<any>({
    city: 'City',
    street_Name: 'Street Name',
    street_Num: 'Street Number',
    appartment_Num: 'Appartment Number',
    appartment_Floor: 'Floor',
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

  const handleDateChange = (event: any, date: Date | undefined) => {
    setShowPicker(false);
    setSelectedDate(date);
    setUser((prevUser: any) => ({ ...prevUser, user_birthdate: date }));
  };

  const handleChange = (name: string, value: any) => {
    setUser({ ...user, [name]: value });
  };

  const handleAddressChange = (name: string, value: any) => {
    setAddress({ ...address, [name]: value });
  };

  const handleSubmitEditedUser = async () => {
    address.street_Num = Number(address.street_Num);
    address.appartment_Num = Number(address.appartment_Num);
    address.appartment_Floor = Number(address.appartment_Floor);

    const EditedUser = {
      ...user,
      user_address: address,
    };

    try {
      EditUser(userId, EditedUser).then(() => {
        console.log('User info updated in db', EditedUser);
        navigation.navigate('UserScreens', {
          screen: 'Profile',
        });
      });
    } catch (error) {
      console.error(error);
    }
  };

  const handleCancel = () => {
    navigation.navigate('UserScreens', {
      screen: 'Profile',
    });
  };

  const image = require('../Images/background.jpg');
  const navigation = useNavigation();

  return (
    <ImageBackground source={image} style={styles.image}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollViewContent}>
          <View style={styles.container}>
            <Text style={styles.title}>Edit Info</Text>

            <Image
              source={{ uri: currentUser?.user_image }} 
              style={styles.profileImage}
            />
            <TextInput
              style={styles.input}
              placeholder="Profile image URL"
              placeholderTextColor="black"
              value={user.user_image}
              onChangeText={(uri) => setUser({ ...user, user_image: uri })}
            />
            
            <TextInput
              style={styles.input}
              placeholder={currentUser?.user_firstName}
              value={user.user_firstName}
              onChangeText={(text) => handleChange('user_firstName', text)}
            />
            <TextInput
              style={styles.input}
              placeholder={currentUser?.user_lastName}
              value={user.user_lstName}
              onChangeText={(text) => handleChange('user_lastName', text)}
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
              value={query}
              onChangeText={handleSearch}
            />
            <TextInput
              style={styles.input}
              placeholder={currentUser?.user_address.street_Name}
              value={user.user_address.street_Name}
              onChangeText={(text) => handleAddressChange('street_Name', text)}
            />
            <TextInput
              style={styles.input}
              placeholder={currentUser?.user_address.street_Num.toString()}
              value={user.user_address.street_Num}
              onChangeText={(text) => handleAddressChange('street_Num', text)}
            />
            <TextInput
              style={styles.input}
              placeholder={currentUser?.user_address.appartment_Num.toString()}
              value={user.user_address.appartment_Num}
              onChangeText={(text) => handleAddressChange('appartment_Num', text)}
            />
            <TextInput
              style={styles.input}
              placeholder={currentUser?.user_address.appartment_Floor.toString()}
              value={user.user_address.appartment_Floor}
              onChangeText={(text) => handleAddressChange('appartment_Floor', text)}
            />
            <TextInput
              style={styles.input}
              placeholder={currentUser?.user_email}
              value={user.user_email}
              onChangeText={(text) => handleChange('user_email', text)}
            />
            <TextInput
              style={styles.input}
              placeholder={currentUser?.user_phoneNumber}
              value={user.user_phoneNumber}
              onChangeText={(text) => handleChange('user_phoneNumber', text)}
            />
            <TextInput
              style={styles.input}
              placeholder={currentUser?.user_allergies}
              value={user.user_allergies}
              onChangeText={(text) => handleChange('user_allergies', text)}
            />

            <View style={styles.switchContainer}>
              <Text style={styles.kosher}>Kosher</Text>
              <Switch
                trackColor={{ false: 'grey', true: 'white' }}
                thumbColor={user.kosher ? '#49e36f' : 'grey'}
                value={user.kosher}
                onValueChange={(value) => handleChange('kosher', value)}
              />
            </View>

            <View style={styles.buttonsContainer}>
              <TouchableOpacity style={styles.button} onPress={handleCancel}>
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={handleSubmitEditedUser}>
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
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: height * 0.02,
    marginLeft: 10,
  },
});
