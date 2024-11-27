import React, { useCallback, useContext, useState } from 'react';
import { ImageBackground, Text, TouchableOpacity, View, Image, FlatList } from 'react-native';
import { StyleSheet } from 'react-native';
import { MainContext } from '../Context/MainContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

export default function Profile() {
  const image = require('../Images/background.jpg');
  const { currentUser, logout, registeredEvents, SearchFilteredEvents } = useContext(MainContext);
  const [events, setEvents] = useState([]);
  const [eventsUserMade, setEventsUserMade] = useState([]);
  const [showReceipts, setShowReceipts] = useState(false); // משתנה להצגת הרשימה

  const navigation = useNavigation();

  function handleLogout() {
    logout();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home', params: { screen: 'HomeScreen' } }],
    });
  }

  function handleEdit() {
    navigation.navigate('EditUser');
  }

  async function loadEvents() {
    const fetchedEvents = await registeredEvents(currentUser._id);
    setEvents(fetchedEvents);
  }
  async function eventMadeByTheUser() {
    console.log('Fetching events created by the user...');
    // try {
    //   const fetchedEvents = await SearchFilteredEvents(currentUser._id);
    //   console.log('Events created by the user:', fetchedEvents);
    //   setEventsUserMade(fetchedEvents || []);
    // } catch (error) {
    //   console.error('Error fetching user-created events:', error);
    // }
  }


  useFocusEffect(
    useCallback(() => {
      loadEvents();
      eventMadeByTheUser();
    }, [])
  );

  const renderEvent = ({ item }) => (
    <View style={styles.eventContainer}>
      <TouchableOpacity onPress={() => navigation.navigate('Event', { event: item })}>
        <Text style={styles.eventDate}>
          {new Date(item.event_date).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
          })}
        </Text>
        <Text style={styles.eventDate}>{item.event_time}</Text>
        <Text style={styles.eventDate}>{item.event_location.city}</Text>
      </TouchableOpacity>

    </View>
  );
  

  return (
    <ImageBackground source={image} style={styles.image}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.profileContainer}>
          <Image source={{ uri: currentUser?.user_image }} style={styles.pImg} />
          <Text style={styles.name}>
            {currentUser?.user_lastName} {currentUser?.user_firstName}
          </Text>
        </View>

        <View style={styles.info}>
          <TouchableOpacity onPress={() => setShowReceipts(!showReceipts)}>
            <Text style={styles.buttonText}>{showReceipts ? 'Hide Receipts' : 'Show Receipts'}</Text>
          </TouchableOpacity>
          {showReceipts && (
            <View style={styles.receiptsContainer}>
              {events.length === 0 ? (
                <Text style={styles.noEventsText}>No events found for this user</Text>
              ) : (
                <FlatList
                  data={events}
                  renderItem={renderEvent}
                  keyExtractor={(item) => item._id.toString()}
                />
              )}
            </View>
          )}
          <TouchableOpacity onPress={() => eventMadeByTheUser()}>
            <Text style={styles.buttonText}>Events I Made</Text>
          </TouchableOpacity>
          
          <TouchableOpacity onPress={handleEdit}>
            <Text style={styles.buttonText}>Edit User</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleLogout}>
            <Text style={styles.buttonText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  pImg: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
    borderColor: 'white',
    borderWidth: 3,
  },
  name: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    shadowColor: 'black',
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  info: {
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    width: 350,
  },
  buttonText: {
    color: 'pink',
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    margin: 10,
    borderRadius: 13,
  },
  receiptsContainer: {
    marginTop: 20,
    width: '100%',
  },
  noEventsText: {
    textAlign: 'center',
    color: 'gray',
  },
  eventContainer: {
    backgroundColor: '#f9f9f9',
    padding: 10,
    marginVertical: 5,
    borderRadius: 10,
  },
  eventDate: {
    fontSize: 16,
    color: '#333',
  },
  image: {
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
  },
});
