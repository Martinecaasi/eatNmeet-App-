import React, { useContext, useEffect, useState } from 'react';
import { Event } from '../Types/Event';
import { StyleSheet, Text, View, TextInput, Button, Switch, ImageBackground, TouchableOpacity, Platform, ScrollView, FlatList } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Dimensions } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useNavigation } from '@react-navigation/native';
import { MainContext } from '../Context/MainContext';

const { width, height } = Dimensions.get('window');

export default function CreateEvent() {
  const { EventMaker, currentUser } = useContext<any>(MainContext);
  const [selectedTime, setSelectedTime] = useState(new Date());
  const [errors, setErrors] = useState<string[]>([]);
  const [query, setQuery] = useState('');
  const [cities, setCities] = useState<any[]>([]);
  const [filteredCities, setFilteredCities] = useState<any[]>([]);
  const [event, setEvent] = useState<Event>({
    event_description: '',
    event_name: '',
    event_Participants: [],
    _id: '',
    maxParticipants: '',
    event_hostLName: currentUser?.user_lastName,
    event_hostFName: currentUser?.user_firstName,
    event_userId: currentUser?._id,
    event_date: new Date(),
    event_time: '',
    event_kosher: '',
    event_foodType: '',
    event_location: {
      city: '',
      street_Name: '',
      street_Num: '',
      appartment_Num: '',
      appartment_Floor: '',
    },
    event_price: '',
    event_warning: '',
  });
  const resetEventFields = () => {
    setEvent({
      event_description: '',
      event_name: '',
      event_Participants: [],
      _id: '',
      maxParticipants: '',
      event_hostLName: currentUser?.user_lastName,
      event_hostFName: currentUser?.user_firstName,
      event_userId: currentUser?._id,
      event_date: new Date(),
      event_time: '',
      event_kosher: '',
      event_foodType: '',
      event_location: {
        city: '',
        street_Name: '',
        street_Num: '',
        appartment_Num: '',
        appartment_Floor: '',
      },
      event_price: '',
      event_warning: '',
    });
    setQuery('');
    setFilteredCities([]);
  };
  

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
    if (text.length > 2) {
      const filtered = cities.filter((city) =>
        city.toLowerCase().startsWith(text.toLowerCase())
      );
      setFilteredCities(filtered.slice(0, 10));
    } else {
      setFilteredCities([]);
    }
  };

  const handleSelectCity = (city: string) => {
    setQuery(city);
    setEvent((prevEvent) => ({
      ...prevEvent,
      event_location: { ...prevEvent.event_location, city },
    }));
    setFilteredCities([]);
  };

  const handleChange = (name: keyof Event, value: any) => {
    setEvent((prevEvent: any) => ({
      ...prevEvent,
      [name]: value,
    }));
  };

  const handleDateChange = (event: any, selectedDate: Date | undefined) => {
    if (selectedDate) {
      handleChange('event_date', selectedDate);
    }
  };
  const handleTimeChange = (event: any, selectedTime: Date | undefined) => {
    if (selectedTime) {
      console.log('Selected time:', selectedTime);
      setSelectedTime(selectedTime);
      const formattedTime = selectedTime.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });

      console.log('Formatted time:', formattedTime);
      handleChange('event_time', formattedTime);
    }
  };



  const handleAddEvent = async () => {
    try {
      console.log(event);
      let e = await EventMaker(event);
      if (e.success === false) {
        alert('Failed to create event');
      }
      console.log(e)
      if (e) {
        alert('Event created successfully');
        navigation.navigate('Users', { screen: 'Events' });
      }
      resetEventFields();
    }
    catch (error) {
      console.error(error)
    }
  };
  const navigation = useNavigation();
  const image = require('../Images/background.jpg');

  return (
    <ImageBackground source={image} style={styles.image}>
      <ScrollView style={styles.scrollViewContent}>
        <SafeAreaView style={styles.safeArea}>
          <View>
            <View style={styles.container}>
              <Text style={styles.title}>Create Event</Text>

              <View>
                <Text style={styles.label}>Event Date</Text>
                <TouchableOpacity style={styles.datePicker}>
                  <DateTimePicker
                    value={event.event_date}
                    mode="date"
                    display="default"
                    maximumDate={new Date(new Date().setMonth(new Date().getMonth() + 3))}
                    minimumDate={new Date(Date.now())}
                    onChange={handleDateChange}
                  />
                </TouchableOpacity>
              </View>
              <Text style={styles.label}>Event Time</Text>
              <TouchableOpacity style={styles.datePicker}>
                <DateTimePicker
                  value={selectedTime}
                  mode="time"
                  display="default"
                  onChange={handleTimeChange}
                />

              </TouchableOpacity>
              <Text style={styles.food}> Event Food Type </Text>
              <Picker
                style={styles.foodPicker}
                selectedValue={event.event_foodType || 'party snacks'}
                onValueChange={(value: any) => handleChange('event_foodType', value)}
              >
                <Picker.Item label="party snacks" value="party snacks" />
                <Picker.Item label="Afghan" value="Afghan" />
                <Picker.Item label="Albanian" value="Albanian" />
                <Picker.Item label="American" value="American" />
                <Picker.Item label="Armenian" value="Armenian" />
                <Picker.Item label="Asian" value="Asian" />
                <Picker.Item label="Austrian" value="Austrian" />
                <Picker.Item label="Azerbaijani" value="Azerbaijani" />
                <Picker.Item label="Bangladeshi" value="Bangladeshi" />
                <Picker.Item label="Belgian" value="Belgian" />
                <Picker.Item label="Belarusian" value="Belarusian" />
                <Picker.Item label="Bolivian" value="Bolivian" />
                <Picker.Item label="Bosnian" value="Bosnian" />
                <Picker.Item label="Brazilian" value="Brazilian" />
                <Picker.Item label="Bulgarian" value="Bulgarian" />
                <Picker.Item label="Caribbean" value="Caribbean" />
                <Picker.Item label="Chilean" value="Chilean" />
                <Picker.Item label="Chinese" value="Chinese" />
                <Picker.Item label="Colombian" value="Colombian" />
                <Picker.Item label="Croatian" value="Croatian" />
                <Picker.Item label="Czech" value="Czech" />
                <Picker.Item label="Danish" value="Danish" />
                <Picker.Item label="Dominican" value="Dominican" />
                <Picker.Item label="Dutch" value="Dutch" />
                <Picker.Item label="Egyptian" value="Egyptian" />
                <Picker.Item label="Emirati" value="Emirati" />
                <Picker.Item label="Eritrean" value="Eritrean" />
                <Picker.Item label="Estonian" value="Estonian" />
                <Picker.Item label="Ethiopian" value="Ethiopian" />
                <Picker.Item label="Filipino" value="Filipino" />
                <Picker.Item label="Finnish" value="Finnish" />
                <Picker.Item label="French" value="French" />
                <Picker.Item label="Georgian" value="Georgian" />
                <Picker.Item label="German" value="German" />
                <Picker.Item label="Greek" value="Greek" />
                <Picker.Item label="Haitian" value="Haitian" />
                <Picker.Item label="Hungarian" value="Hungarian" />
                <Picker.Item label="Icelandic" value="Icelandic" />
                <Picker.Item label="Indian" value="Indian" />
                <Picker.Item label="Indonesian" value="Indonesian" />
                <Picker.Item label="Iranian" value="Iranian" />
                <Picker.Item label="Iraqi" value="Iraqi" />
                <Picker.Item label="Irish" value="Irish" />
                <Picker.Item label="Israeli" value="Israeli" />
                <Picker.Item label="Italian" value="Italian" />
                <Picker.Item label="Japanese" value="Japanese" />
                <Picker.Item label="Jordanian" value="Jordanian" />
                <Picker.Item label="Kazakh" value="Kazakh" />
                <Picker.Item label="Korean" value="Korean" />
                <Picker.Item label="Latvian" value="Latvian" />
                <Picker.Item label="Lebanese" value="Lebanese" />
                <Picker.Item label="Lithuanian" value="Lithuanian" />
                <Picker.Item label="Malaysian" value="Malaysian" />
                <Picker.Item label="Mexican" value="Mexican" />
                <Picker.Item label="Moldovan" value="Moldovan" />
                <Picker.Item label="Mongolian" value="Mongolian" />
                <Picker.Item label="Moroccan" value="Moroccan" />
                <Picker.Item label="Nepalese" value="Nepalese" />
                <Picker.Item label="Norwegian" value="Norwegian" />
                <Picker.Item label="Omani" value="Omani" />
                <Picker.Item label="Pakistani" value="Pakistani" />
                <Picker.Item label="Palestinian" value="Palestinian" />
                <Picker.Item label="Paraguayan" value="Paraguayan" />
                <Picker.Item label="Peruvian" value="Peruvian" />
                <Picker.Item label="Polish" value="Polish" />
                <Picker.Item label="Portuguese" value="Portuguese" />
                <Picker.Item label="Puerto Rican" value="Puerto Rican" />
                <Picker.Item label="Qatari" value="Qatari" />
                <Picker.Item label="Romanian" value="Romanian" />
                <Picker.Item label="Russian" value="Russian" />
                <Picker.Item label="Saudi Arabian" value="Saudi Arabian" />
                <Picker.Item label="Scottish" value="Scottish" />
                <Picker.Item label="Serbian" value="Serbian" />
                <Picker.Item label="Slovak" value="Slovak" />
                <Picker.Item label="Spanish" value="Spanish" />
                <Picker.Item label="Sri Lankan" value="Sri Lankan" />
                <Picker.Item label="Sudanese" value="Sudanese" />
                <Picker.Item label="Swedish" value="Swedish" />
                <Picker.Item label="Swiss" value="Swiss" />
                <Picker.Item label="Syrian" value="Syrian" />
                <Picker.Item label="Thai" value="Thai" />
                <Picker.Item label="Tibetan" value="Tibetan" />
                <Picker.Item label="Tunisian" value="Tunisian" />
                <Picker.Item label="Turkish" value="Turkish" />
                <Picker.Item label="Ukrainian" value="Ukrainian" />
                <Picker.Item label="Uruguayan" value="Uruguayan" />
                <Picker.Item label="Uzbek" value="Uzbek" />
                <Picker.Item label="Venezuelan" value="Venezuelan" />
                <Picker.Item label="Vietnamese" value="Vietnamese" />
                <Picker.Item label="Welsh" value="Welsh" />
                <Picker.Item label="Yemeni" value="Yemeni" />
              </Picker>
              <View style={styles.switchContainerKosher}>
                <Text style={styles.labelKo}>
                  {event.event_kosher === 'true' ? 'Kosher' : 'Non-Kosher'}
                </Text>
                <Switch
                  trackColor={{ false: 'grey', true: 'white' }}
                  thumbColor={event.event_kosher === 'true' ? '#49e36f' : 'grey'}
                  value={event.event_kosher === 'true'}
                  onValueChange={(value) =>
                    setEvent({ ...event, event_kosher: value ? 'true' : 'false' })
                  }
                />
              </View>
              <TextInput
                style={styles.input}
                placeholder="Event Name"
                value={event.event_name}
                onChangeText={(text) => handleChange('event_name', text)}
              />
              <TextInput
                style={styles.input}
                placeholder="City"
                value={query}
                onChangeText={handleSearch}
              />
              {filteredCities.length > 0 && (
                <FlatList
                  data={filteredCities}
                  scrollEnabled={false}
                  keyExtractor={(item, index) => index.toString()}
                  renderItem={({ item }) => (
                    <TouchableOpacity onPress={() => handleSelectCity(item)}>
                      <Text style={styles.suggestion}>{item}</Text>
                    </TouchableOpacity>
                  )}
                  style={styles.suggestionsContainer}
                  nestedScrollEnabled={true}
                />
              )}

              <TextInput
                style={styles.input}
                placeholder="Street Name"
                value={event.event_location.street_Name}
                onChangeText={(text) => handleChange('event_location', { ...event.event_location, street_Name: text })}
              />
              <TextInput
                style={styles.input}
                placeholder="Street Number"
                keyboardType="numeric"
                maxLength={3}
                value={event.event_location.street_Num.toString()}
                onChangeText={(text) => handleChange('event_location', { ...event.event_location, street_Num: (text) })}
              />
              <TextInput
                style={styles.input}
                placeholder="Apartment Number"
                keyboardType="numeric"
                maxLength={2}
                value={event.event_location.appartment_Num.toString()}
                onChangeText={(text) => handleChange('event_location', { ...event.event_location, appartment_Num: (text) })}
              />
              <TextInput
                style={styles.input}
                placeholder="Apartment Floor"
                maxLength={2}
                keyboardType="numeric"
                value={event.event_location.appartment_Floor.toString()}
                onChangeText={(text) => handleChange('event_location', { ...event.event_location, appartment_Floor: (text) })}
              />
              <TextInput
                style={styles.input}
                placeholder="Price"
                maxLength={3}
                keyboardType="numeric"
                value={event.event_price.toString()}
                onChangeText={(text) => handleChange('event_price', (text))}
              />
              <TextInput
                style={styles.input}
                placeholder="how many people ?"
                maxLength={3}
                keyboardType="numeric"
                value={event.maxParticipants ? event.maxParticipants.toString() : ''}
                onChangeText={(text) => handleChange('maxParticipants', text)}
              />

              <TextInput
                style={styles.input}
                placeholder="tell us about the event!"
                maxLength={100}
                value={event.event_description}
                onChangeText={(text) => handleChange('event_description', text)}
              />
              <TextInput
                style={styles.input}
                placeholder="Warning"
                maxLength={50}
                value={event.event_warning}
                onChangeText={(text) => handleChange('event_warning', text)}
              />
            </View>
          </View>
          <View style={styles.buttonsContainer}>
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Events')}>
              <Text style={styles.buttonText}>Go Back</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={handleAddEvent}>
              <Text style={styles.buttonText}>Add Event</Text>
            </TouchableOpacity>
          </View>

        </SafeAreaView>
      </ScrollView>
    </ImageBackground >
  );
}
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    marginTop: 20,
  },
  scrollViewContent: {
    marginTop: 50,
  },
  label: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 115,
  },
  suggestionsInput: {
    marginBottom: 13,
    paddingLeft: 10,
    height: height * 0.08,
    borderColor: 'pink',
    borderWidth: 1,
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
    borderColor: 'pink',
    borderWidth: 1,
  },
  SafeAreaView: {
  },
  foodPicker: {
    backgroundColor: 'white',
    opacity: 0.7,
    borderRadius: 25,
    marginBottom: 20,
    marginTop: 20,
    borderColor: 'pink',
    borderWidth: 1.5,
  },
  dataPickerfont: {
    marginLeft: 130,
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
  },
  kosher: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  kosherSwitch: {
    marginLeft: 10,
  },
  datePicker: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 70,
    width: 200,
    marginLeft: 72,
    opacity: 0.7,
    borderRadius: 25,
  },
  food: {
    marginTop: 20,
    color: 'white',
    fontSize: 18,
    marginLeft: 100,
    fontWeight: 'bold',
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
    borderColor: 'pink',
    borderWidth: 1.5,
  },
  buttonText: {
    color: 'black',
    fontSize: 14,
    fontWeight: 'bold',
  },
  image: {
    flex: 1,
    width: width,
    height: height,
  },
  container: {
    flex: 1,
    padding: width * 0.05,
    justifyContent: 'center',
  },
  title: {
    fontSize: 37,
    shadowOpacity: 0.3,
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
    marginTop: 10,
    fontSize: 16,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: height * 0.02,
    marginLeft: 10,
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
  error: {
    color: 'red',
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