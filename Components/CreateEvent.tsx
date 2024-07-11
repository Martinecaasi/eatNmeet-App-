import React, { useState } from 'react';
import { Event } from '../Types/Event';
import { StyleSheet, Text, View, TextInput, Button, Switch, ImageBackground, TouchableOpacity, Platform } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Dimensions } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

const { width, height } = Dimensions.get('window');

export default function CreateEvent() {
  const [event, setEvent] = useState<any>({
    event_hostLName: '',
    event_hostFName: '',
    event_date: new Date(),
    event_time: '',
    event_kosher: false,
    event_foodType: [],
    event_location: '',
    event_price: 0,
    event_warning: '',
  });

  const [showDatePicker, setShowDatePicker] = useState(false);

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

  const image = require('/Users/martinecaasi/Documents/GitHub/eatNmeet-App/Images/background.jpg'); 

  return (
    <ImageBackground source={image} style={styles.image}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Text style={styles.title}>Add Event</Text>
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
            <Text>Kosher</Text>
            <Switch
              value={event.event_kosher}
              onValueChange={(value) => handleChange('event_kosher', value)}
            />
          </View>
          <Picker
            selectedValue={event.event_foodType}
            onValueChange={(value: any) => handleChange('event_foodType', value)}
          >
            <Picker.Item label="Italian" value="Italian" />
            <Picker.Item label="American" value="American" />
            <Picker.Item label="Thai" value="Thai" />
            <Picker.Item label="Japanese" value="Japanese" />
            <Picker.Item label="Israeli" value="Israeli" />
          </Picker>
          <TextInput
            style={styles.input}
            placeholder="Location"
            value={event.event_location}
            onChangeText={(text) => handleChange('event_location', text)}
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
          <Button title="Add Event" onPress={() => console.log(event)} />
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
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
  container: {
    flex: 1,
    padding: width * 0.05,
    justifyContent: 'center',
  },
  title: {
    fontSize: width * 0.06,
    fontWeight: 'bold',
    marginBottom: height * 0.03,
    textAlign: 'center',
    color: 'white',
  },
  input: {
    height: height * 0.05,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: height * 0.02,
    paddingLeft: width * 0.02,
    backgroundColor: 'white',
    opacity: 0.8,
  },
  switchContainer: {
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
