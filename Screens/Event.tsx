import React, { useContext, useEffect, useState } from 'react';
import { Dimensions, ImageBackground, StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { MainContext } from '../Context/MainContext';

const { width, height } = Dimensions.get('window');
const image = require('../Images/background.jpg');

export default function Event() {
  const { FetchEventById, FetchUserById, AddParticipantToEventId, currentUser } = useContext<any>(MainContext);
  const [hostUser, setHostUser] = useState(null);
  const route = useRoute();
  const navigation = useNavigation();
  const { event }: any = route.params;

  // useEffect(() => {

  //   const fetchEventData = async () => {
  //     try {
  //       console.log('Fetching event data...');
  //       console.log(eventId);
  //       const data = await FetchEventById(eventId);
  //       console.log(data);
  //       setEventData(data);
  //       const user = await FetchUserById(data.event_userId);
  //       console.log(user);
  //       setHostUser(user);
  //     } catch (error) {
  //       console.error('Error fetching event data:', error);
  //     }
  //   };

  //   fetchEventData();
  // }, [eventId]);
  const handleRegister = async () => {
    if (currentUser._id === event.event_userId) {
      alert("You cannot register for an event you created.");
      return;
    }

    try {
      const res = await AddParticipantToEventId(event._id, currentUser._id);

      if (res && res.success) {
        alert(res.message); // הצלחה
        navigation.navigate('Calendar');
      } else {
        const errorMessage = res?.message || 'Failed to register for the event.';
        alert(`Error: ${errorMessage}`);
      }
    } catch (error) {
      console.error('Error while registering for the event:', error.message);
      alert('An unexpected error occurred. Please try again later.');
    }
  };




  return (
    <ImageBackground source={image} style={styles.image}>
      <SafeAreaView>
        <View>
          <Text style={styles.text}>Event Details</Text>
          <View style={styles.eventInfo}>
            <Text>
              {event.event_name},
              <Text style={styles.profileImg}>
                <Image source={{ uri: hostUser?.user_image }} style={styles.pImg} />
              </Text>
              {event.event_hostFName} {event.event_hostLName}
              <Text> host about - {hostUser?.user_about}</Text>
              {hostUser?.user_email},
              {hostUser?.user_phoneNumber},
              {event.event_description},
              event location - {event.event_location.city},
              event street - {event.event_location.street_Name} {event.event_location.street_Num},
              appartment - {event.event_location.appartment_Num} ,
              floor -{event.event_location.appartment_Floor},
              price - {event.event_price},
              {event?.event_warning},
            </Text>
            <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
              <Text style={styles.registerButtonText}>Register to Event</Text>
            </TouchableOpacity>
          </View>

          {/* <View style={styles.eventInfo}>
            {eventData ? (
              <>
                <Text style={styles.profileImg}>
                  <Image source={{ uri: hostUser?.user_image }} style={styles.pImg} />
                </Text>
                <View style={styles.textHost}>
                  <Text> Meet the host - {hostUser?.user_firstName} {hostUser?.user_lastName}</Text>
                  <Text> Email : {hostUser?.user_email}</Text>
                  <Text> Phone Number : {hostUser?.user_phoneNumber}</Text>
                  <Text> {hostUser?.user_about}</Text>
                </View>
                <View style={styles.info}>
                  <Text style={styles.textsize}> a little about the event  -{eventData.event_description}</Text>
                  <Text style={styles.textsize}>{eventData.event_name}</Text>
                  <Text style={styles.textsize}>
                    what Date ? {new Date(eventData.event_date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                  </Text>
                  <Text style={styles.textsize}> what time ? {eventData.event_time}</Text>
                  {eventData.event_location && (
                    <Text style={styles.textsize}>
                      where ?
                      {eventData.event_location.city ? ` ${eventData.event_location.city},` : ''}
                      {eventData.event_location.street_Name ? ` ${eventData.event_location.street_Name}` : ''}
                      {eventData.event_location.street_Num ? ` ${eventData.event_location.street_Num},` : ''}
                      {eventData.event_location.appartment_Num ? ` Apartment: ${eventData.event_location.appartment_Num},` : ''}
                      {eventData.event_location.appartment_Floor ? ` Floor: ${eventData.event_location.appartment_Floor}` : ''}
                    </Text>
                  )}
                  <Text style={styles.textsize}> type of event ? {eventData.event_foodType}</Text>
                  <Text style={styles.textsize}> price ? {eventData.event_price}</Text>
                  <Text style={styles.textsize}> how many people ? {eventData.maxParticipants}</Text>
                  <Text style={styles.textsize}> kosher ? {eventData.event_kosher ? 'yes' : 'no'}</Text>
                  <Text style={styles.textsize}> open seats ? {eventData.maxParticipants - eventData.event_Participants.length}</Text>
                </View>
              </>
            ) : (
              <Text style={styles.textInfo}>Loading event details...</Text>
            )}
          </View> */}
        </View>
      </SafeAreaView>
    </ImageBackground>
  );

}

const styles = StyleSheet.create({
  profileImg: {
    justifyContent: 'center',
    marginTop: 20,
    bottom: 20,
  },
  registerButton: {
    backgroundColor: '#F9C194', // צבע הכפתור
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginTop: 20,
    alignSelf: 'center',
    shadowColor: 'black',
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
  },
  registerButtonText: {
    fontSize: 18,
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  info: {
    color: 'black',
    backgroundColor: 'white',
    width: 300,
    padding: 10,
    height: 300,
    borderRadius: 10,
    borderWidth: 5,
    borderColor: '#EFD1DF',
  },
  textsize: {
    fontSize: 17,
    color: 'black',
  },
  textHost: {
    marginBottom: 30,
    padding: 10,
    fontSize: 20,
    width: 300,
    backgroundColor: 'white',
    borderRadius: 10,
    color: 'black',
    fontWeight: 'bold',
    textAlign: 'center',
    shadowColor: 'black',
    shadowOpacity: 0.3,
    shadowRadius: 12,
    borderColor: '#8EDAD9',
    borderWidth: 5,
  },
  pImg: {
    width: 150,
    height: 150,
    borderRadius: 75,
    alignSelf: 'center',
    justifyContent: 'center',
    borderColor: 'pink',
    borderWidth: 5,
  },
  text: {
    marginTop: 40,
    marginBottom: 40,
    color: 'white',
    fontSize: 35,
    fontWeight: 'bold',
    textAlign: 'center',
    shadowColor: 'black',
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  textInfo: {
    fontSize: 20,
    color: 'black',
  },
  eventInfo: {
    backgroundColor: 'transparent',
    flex: 1,
    padding: 20,
    borderRadius: 15,
    borderWidth: 5,
    width: width - 40,
    alignItems: 'center',
    borderColor: '#F9C194',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
    justifyContent: 'center',
  },
  image: {

    width: width,
    height: height,
    resizeMode: 'cover',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
// orange: #F9C194 LightPink: #EFD1DF Torquise: #8EDAD9 yellow: #F7ECD1 DarkPink: #F598B6