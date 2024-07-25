import React, { useState } from 'react';
import { Event } from '../Types/Event';
import { StyleSheet, Text, View, TextInput, Button, Switch, ImageBackground, TouchableOpacity, Platform, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Dimensions } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useNavigation } from '@react-navigation/native';


const { width, height } = Dimensions.get('window');

export default function CreateEvent() {
  const [event, setEvent] = useState<Event>({
    event_hostLName: '',
    event_hostFName: '',
    event_date: new Date(),
    event_time: '',
    event_kosher: false,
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



  const [showDatePicker, setShowDatePicker] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const handleChange = (name: keyof Event, value: any) => {
    setEvent((prevEvent: any) => ({
      ...prevEvent,
      [name]: value,
    }));
  };

  const handleDateChange = (event: any, selectedDate: Date | undefined) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      handleChange('event_date', selectedDate);
    }
  };
  const handleAddEvent = () => {
    console.log('event added to database')
    console.log(event)
    navigation.navigate('Events');
  };
  const navigation = useNavigation();
  const image = require('../Images/background.jpg');

  return (
    <ImageBackground source={image} style={styles.image}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView>
          <View>
          <View style={styles.container}>
            <Text style={styles.title}>Add Event</Text>
            <TextInput
              style={styles.input}
              placeholder="Host Last Name"
              value={event.event_hostLName}
              onChangeText={(text) => handleChange('event_hostLName', text)}
            />
            {errors ? <Text style={styles.error}>{errors}</Text> : null}
            <TextInput
              style={styles.input}
              placeholder="Host First Name"
              value={event.event_hostFName}
              onChangeText={(text) => handleChange('event_hostFName', text)}
            />
            <TouchableOpacity onPress={() => setShowDatePicker(true)}>
              <TextInput
                style={styles.input}
                placeholder="Host Last Name"
                value={event.event_hostLName}
                onChangeText={(text) => handleChange('event_hostLName', text)}
              />
              <TextInput
                style={styles.input}
                placeholder="Host First Name"
                value={event.event_hostFName}
                onChangeText={(text) => handleChange('event_hostFName', text)}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowDatePicker(true)}>
              <TextInput
                style={styles.input}
                placeholder="Event Date"
                value={event.event_date.toDateString()}
                editable={false}
              />
            </TouchableOpacity>
            {showDatePicker && (
              <DateTimePicker
                value={event.event_date}
                mode="date"
                display="default"
                onChange={handleDateChange}
              />
            )}
            <TextInput
              style={styles.input}
              placeholder="Event Time"
              value={event.event_time}
              onChangeText={(text) => handleChange('event_time', text)}
            />
            <View style={styles.switchContainer}>
              <Text>Kosher </Text>
              <Switch
                value={event.event_kosher}
                onValueChange={(value) => handleChange('event_kosher', value)}
              />
            </View>
            <Text style={styles.food}> Enter The Food Type </Text>
            <Picker
              selectedValue={event.event_foodType}
              onValueChange={(value: any) => handleChange('event_foodType', value)}
            >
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
            <TextInput
              style={styles.input}
              placeholder="City"
              value={event.event_location.city}
              onChangeText={(text) => handleChange('event_location', { ...event.event_location, city: text })}
            />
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
              value={event.event_location.street_Num.toString()}
              onChangeText={(text) => handleChange('event_location', { ...event.event_location, street_Num: parseInt(text) })}
            />
            <TextInput
              style={styles.input}
              placeholder="Apartment Number"
              keyboardType="numeric"
              value={event.event_location.appartment_Num.toString()}
              onChangeText={(text) => handleChange('event_location', { ...event.event_location, appartment_Num: parseInt(text) })}
            />
            <TextInput
              style={styles.input}
              placeholder="Apartment Floor"
              keyboardType="numeric"
              value={event.event_location.appartment_Floor.toString()}
              onChangeText={(text) => handleChange('event_location', { ...event.event_location, appartment_Floor: parseInt(text) })}
            />
            <TextInput
              style={styles.input}
              placeholder="Price"
              keyboardType="numeric"
              value={event.event_price.toString()}
              onChangeText={(text) => handleChange('event_price', parseFloat(text))}
            />
            <TextInput
              style={styles.input}
              placeholder="Warning"
              value={event.event_warning}
              onChangeText={(text) => handleChange('event_warning', text)}
            />
          </View>
          <View style={styles.buttonsContainer}>
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Events')}>
              <Text style={styles.buttonText}>Go Back</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={handleAddEvent}>
              <Text style={styles.buttonText} >Add Event</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.food}> Enter The Food Type </Text>
          <Picker
            selectedValue={event.event_foodType}
            onValueChange={(value: any) => handleChange('event_foodType', value)}
          >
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
          <TextInput
            style={styles.input}
            placeholder="City"
            value={event.event_location.city}
            onChangeText={(text) => handleChange('event_location', { ...event.event_location, city: text })}
          />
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
            value={event.event_location.street_Num.toString()}
            onChangeText={(text) => handleChange('event_location', { ...event.event_location, street_Num: parseInt(text) })}
          />
          <TextInput
            style={styles.input}
            placeholder="Apartment Number"
            keyboardType="numeric"
            value={event.event_location.appartment_Num.toString()}
            onChangeText={(text) => handleChange('event_location', { ...event.event_location, appartment_Num: parseInt(text) })}
          />
          <TextInput
            style={styles.input}
            placeholder="Apartment Floor"
            keyboardType="numeric"
            value={event.event_location.appartment_Floor.toString()}
            onChangeText={(text) => handleChange('event_location', { ...event.event_location, appartment_Floor: parseInt(text) })}
          />
          <TextInput
            style={styles.input}
            placeholder="Price"
            keyboardType="numeric"
            value={event.event_price.toString()}
            onChangeText={(text) => handleChange('event_price', parseFloat(text))}
          />
          <TextInput
            style={styles.input}
            placeholder="Warning"
            value={event.event_warning}
            onChangeText={(text) => handleChange('event_warning', text)}
          />
        </View>
        <View style={styles.buttonsContainer}>
          <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Events')}>
            <Text style={styles.buttonText}>Go Back</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={handleAddEvent}>
            <Text style={styles.buttonText}>Add Event</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
    </ImageBackground >
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    marginTop: 20,
  },
  food: {
    color: 'white',
    fontSize: 18,
    marginLeft: 70,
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
    fontSize: width * 0.08,
    fontWeight: 'bold',
    marginBottom: height * 0.03,
    textAlign: 'center',
    color: 'white',
  },
  input: {
    height: height * 0.067,
    borderColor: 'pink',
    borderWidth: 1,
    marginBottom: height * 0.02,
    paddingLeft: width * 0.02,
    backgroundColor: 'white',
    opacity: 0.8,
    borderRadius: 8,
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
});
