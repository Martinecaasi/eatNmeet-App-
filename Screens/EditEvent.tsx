import React, { useContext, useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  ImageBackground,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useNavigation, useRoute } from '@react-navigation/native';
import { MainContext } from '../Context/MainContext';

const { width, height } = Dimensions.get('window');
const image = require('../Images/background.jpg');

export default function EditEvent() {
  const { EditEvent } = useContext<any>(MainContext);
  const navigation = useNavigation();
  const route = useRoute();
  const { event }: any = route.params;

  const [originalEvent, setOriginalEvent] = useState(event || {}); // הערכים המקוריים של האירוע
  const [editedEvent, setEditedEvent] = useState(event || {}); // הערכים המעודכנים
  const [selectedTime, setSelectedTime] = useState(new Date(event.event_date || new Date()));
  const [errors, setErrors] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const handleGoBack = () => {
    navigation.navigate('Profile');
  };

  const handleChange = (name: keyof typeof editedEvent, value: any) => {
    setEditedEvent((prev) => ({ ...prev, [name]: value }));
  };

  const handleDateChange = (_event: any, selectedDate: Date | undefined) => {
    if (selectedDate) {
      setSelectedTime(selectedDate);
      handleChange('event_date', selectedDate);
    }
  };

  const handleTimeChange = (_event: any, selectedTime: Date | undefined) => {
    if (selectedTime) {
      setSelectedTime(selectedTime);
      handleChange('event_time', selectedTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }
  };

  const getUpdatedFields = () => {
    const updatedFields: Partial<typeof editedEvent> = {};
    for (const key in editedEvent) {
      if (editedEvent[key] !== originalEvent[key]) {
        updatedFields[key] = editedEvent[key];
      }
    }
    return updatedFields;
  };

  const handleUpdateEvent = async () => {
    const updatedFields = getUpdatedFields();
    console.log('Fields to Update:', updatedFields);
  
    if (Object.keys(updatedFields).length === 0) {
      alert('No changes made to the event.');
      return;
    }
  
    setLoading(true);
    setErrors([]);
    try {
      console.log('ID:', event._id); // בדיקה של ה-ID
      const response = await EditEvent({ _id: event._id, ...updatedFields });
      console.log('Server Response:', response); // הדפסת תגובת השרת
      if (response?.success) {
        alert('Event Updated Successfully!');
        navigation.navigate('Profile');
      } else {
        const errorMessage = response?.message || 'Failed to update event.';
        alert(errorMessage);
        console.error('Server Error:', errorMessage);
        setErrors((prev) => [...prev, errorMessage]);
      }
    } catch (error: any) {
      console.error('Error updating event:', error.message || error);
      setErrors((prev) => [...prev, error.message || 'Unexpected error occurred.']);
    } finally {
      setLoading(false);
    }
  };
  


  useEffect(() => {
    console.log('Original Event:', originalEvent);
    console.log('Edited Event:', editedEvent);
  }, [originalEvent, editedEvent]);

  return (
    <ImageBackground source={image} style={styles.image}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView style={styles.scrollView}>
          <View style={styles.container}>
            <View style={styles.inputs}>
              <Text style={styles.title}>Edit Event</Text>

              {errors.length > 0 &&
                errors.map((error, index) => (
                  <Text key={index} style={styles.error}>
                    {error}
                  </Text>
                ))}

              <Text style={styles.label}>What Time?</Text>
              <DateTimePicker
                value={selectedTime}
                mode="time"
                display="default"
                is24Hour={true}
                onChange={handleTimeChange}
              />

              <TextInput
                style={styles.input}
                placeholder="Event Name"
                value={editedEvent.event_name || ''}
                onChangeText={(text) => handleChange('event_name', text)}
              />

              <TextInput
                style={styles.input}
                placeholder="Food Type"
                value={editedEvent.event_foodType || ''}
                onChangeText={(text) => handleChange('event_foodType', text)}
              />

              <TextInput
                style={styles.input}
                placeholder="Description"
                value={editedEvent.event_description || ''}
                onChangeText={(text) => handleChange('event_description', text)}
              />

              <TouchableOpacity style={styles.button} onPress={handleUpdateEvent} disabled={loading}>
                {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Update Event</Text>}
              </TouchableOpacity>

              <TouchableOpacity style={styles.button} onPress={handleGoBack}>
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  inputs: {
    alignItems: 'center',
    padding: 20,
    margin: 20,
  },
  image: {
    width: width,
    height: height,
    resizeMode: 'cover',
    justifyContent: 'center',
    alignItems: 'center',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  scrollView: {
    flex: 1,
  },
  container: {
    paddingHorizontal: 10,
    margin: 20,
    alignItems: 'center',
    flex: 1,
  },
  title: {
    width: '100%',
    fontSize: 43,
    fontWeight: 'bold',
  },
  input: {
    fontSize: 18,
    width: 300,
    height: 40,
    margin: 10,
    borderBottomWidth: 2,
    borderColor: 'white',
  },
  label: {
    marginVertical: 10,
    fontSize: 18,
  },
  button: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 15,
    marginVertical: 10,
    alignItems: 'center',
    width: '100%',
  },
  buttonText: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 16,
  },
  error: {
    color: 'red',
    marginBottom: 10,
  },
});
