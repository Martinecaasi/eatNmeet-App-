import { StyleSheet, Text, View, TextInput, Button, Switch, ImageBackground, TouchableOpacity, Platform, ScrollView, FlatList, Image } from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Dimensions } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useNavigation } from '@react-navigation/native';
import { MainContext } from '../Context/MainContext';
import { Picker } from '@react-native-picker/picker';
import { user } from '../Types/User';
const { width, height } = Dimensions.get('window');

export default function EditUser() {
  const { EditUser, currentUser } = useContext<any>(MainContext);
  const [query, setQuery] = useState('');
  const [cities, setCities] = useState<any[]>([]);
  const [filteredCities, setFilteredCities] = useState<any[]>([]);
  const [showPicker, setShowPicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
 const [userId, setUserId] = useState<any>('');
 //useEffect(() =>{ setUserId(currentUser.user_id); }, [currentUser]);
  // const [user, setUser] = useState<any>({
  //   user_id: '',
  //   user_lstName: '',
  //   user_firstName: '',
  //   user_address: '',
  //   user_email: '',
  //   user_password: '',
  //   user_birthdate: new Date(),
  //   user_image: '',
  //   user_phoneNumber: '',
  //   user_allergies: '',
  //   user_kosher: '',
  // });

  const [user, setUser]  = useState<user>(currentUser);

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
    setAddress({ ...user, user_address: { ...user.user_address, [name]: value } });
  };

  const handleSubmitEditedUser = async () => {
    /*address.street_Num = Number(address.street_Num) ;
    address.appartment_Num = Number(address.appartment_Num) ;
    address.appartment_Floor = Number(address.appartment_Floor) ;
    address.city = user.user_address.city || currentUser.user_address.city ; 
    address.street_Name= user.user_address.name || currentUser.user_address.name ;
    const EditedUser = {
      user_image: user.user_image || currentUser?.user_image,
      user_firstName: user.user_firstName || currentUser?.user_firstName,
      user_lastName: user.user_lastName || currentUser?.user_lastName,
      user_email: user.user_email || currentUser?.user_email,
      user_password: user.user_password || currentUser?.user_password,
      user_kosher: user.user_kosher !== undefined ? user.user_kosher : currentUser?.user_kosher,
      user_allergies: user.user_allergies || currentUser?.user_allergies,
      user_phoneNumber: user.user_phoneNumber || currentUser?.user_phoneNumber,
      user_birthdate: user.user_birthdate || currentUser?.user_birthdate,
      user_id: user.user_id || currentUser?.user_id,
      user_about: user.user_about || currentUser?.user_about,
      user_address: address , 
    };*/
    const EditedUser = user;
    console.log('EditedUser ==>>', EditedUser);
  
    try {
      let data = await EditUser(currentUser._id, EditedUser);
      console.log('kuku ==> ',data);
      
      if (data && data.result.modifiedCount === 1) {  
        alert('User updated successfully!');
        navigation.reset({
          index: 0,
          routes: [{ name: 'Users', params: { screen: 'Profile' } }],
        });
      } else {
        alert('User update failed. Please try again!');
      }
    } catch (error) {
      console.error('Error updating user:', error);
      alert('An error occurred. Please try again!');
    }
  };
  

  const handleCancel = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Users', params: { screen: 'Profile' } }],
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

            <Text style={styles.label}>Profile Image</Text>
            <TextInput
              style={styles.input}
              placeholder="Profile image URL"
              placeholderTextColor="black"
              value={user.user_image}
              onChangeText={(uri) => setUser({ ...user, user_image: uri })}
            />

            <Text style={styles.label}>First Name</Text>
            <TextInput
              style={styles.input}
              placeholder={currentUser?.user_firstName}
              value={user.user_firstName}
              onChangeText={(text) => handleChange('user_firstName', text)}
            />

            <Text style={styles.label}>Last Name</Text>
            <TextInput
              style={styles.input}
              placeholder={currentUser?.user_lastName}
              value={user.user_lastName}
              onChangeText={(text) => handleChange('user_lastName', text)}
            />

            <Text style={styles.labeldate}>Birthdate</Text>
            <TouchableOpacity style={styles.dateInput} onPress={() => setShowPicker(true)}>
              <View style={styles.dateContainer}>
                <Text style={styles.dateText}>
                  {selectedDate ? selectedDate.toDateString() : 'Select Date'}
                </Text>
              </View>
            </TouchableOpacity>

            {showPicker && (
              <DateTimePicker
                value={new Date(user.user_birthdate)}
                mode="date"
                display="spinner"
                maximumDate={new Date(2006, 12, 31)}
                minimumDate={new Date(1960, 1, 1)}
                onChange={handleDateChange}
              />
            )}

            <Text style={styles.label}>City</Text>
            <TextInput
              style={styles.input}
              placeholder={currentUser?.user_address.city}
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

            <Text style={styles.label}>Street Name</Text>
            <TextInput
              style={styles.input}
              placeholder={currentUser?.user_address.street_Name}
              value={user.user_address.street_Name}
              onChangeText={(text) => handleAddressChange('street_Name', text)}
            />

          <Text style={styles.label}>Street Number</Text>
          <TextInput
          keyboardType="numeric"
            style={styles.input}
            placeholder={currentUser?.user_address.street_Num.toString()}
            value={user.user_address.street_Num?.toString() || ''}
            onChangeText={(text) => handleAddressChange('street_Num', parseInt(text, 10) || 0)}
          />
          <Text style={styles.label}>Appartment Number</Text>
          <TextInput
          keyboardType="numeric"
            style={styles.input}
            placeholder={currentUser?.user_address.appartment_Num.toString()}
            value={user.user_address.appartment_Num?.toString() || ''}
            onChangeText={(text) => handleAddressChange('appartment_Num', parseInt(text, 10) || 0)}
          />

          <Text style={styles.label}>Floor</Text>
          <TextInput
          keyboardType="numeric"
            style={styles.input}
            placeholder={currentUser?.user_address.appartment_Floor.toString()}
            value={user.user_address.appartment_Floor?.toString() || ''}
            onChangeText={(text) => handleAddressChange('appartment_Floor', parseInt(text, 10) || 0)}
          />

            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder={currentUser?.user_email}
              value={user.user_email}
              onChangeText={(text) => handleChange('user_email', text)}
            />

            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              style={styles.input}
              placeholder={currentUser?.user_phoneNumber}
              value={user.user_phoneNumber}
              onChangeText={(text) => handleChange('user_phoneNumber', text)}
            />

            <Text style={styles.label}>Allergies</Text>
            <TextInput
              style={styles.input}
              placeholder={currentUser?.user_allergies}
              value={user.user_allergies}
              onChangeText={(text) => handleChange('user_allergies', text)}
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
 labeldate:{
  marginBottom: 10,
  fontWeight: 'bold',
  fontSize: 16,
  marginLeft: 10,
 },
  label:{
    fontWeight: 'bold',
    fontSize: 16,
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
