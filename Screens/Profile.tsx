import React, { useCallback, useContext, useEffect, useState } from 'react';
import { ImageBackground, Text, TouchableOpacity, View, Image, FlatList } from 'react-native';
import { StyleSheet } from 'react-native';
import { MainContext } from '../Context/MainContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

export default function Profile() {
  const image = require('../Images/background.jpg');
  const { currentUser, logout, registeredEvents, SearchFilteredEvents } = useContext(MainContext);
  const [events, setEvents] = useState([]);
  const [eventsUserMade, setEventsUserMade] = useState<any[]>([]);
  const [showReceipts, setShowReceipts] = useState(false);
  const [showCreatedEvents, setShowCreatedEvents] = useState(false); // מצב חדש למצבים של הצגת האירועים שהמשתמש יצר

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
    try {
      const fetchedEvents = await registeredEvents(currentUser._id);
      setEvents(fetchedEvents);
    } catch (error) {
      console.error('Error loading registered events:', error);
    }
  }

  async function eventMadeByTheUser() {
    console.log('Fetching events created by the user...');
    try {
      const filters = { event_userId: currentUser._id };
      console.log('Filters being sent:', filters);

      const fetchedEvents = await SearchFilteredEvents(filters);

      if (!fetchedEvents) {
        console.error('No data received from the server.');
        return setEventsUserMade([]);
      }

      console.log('Server response raw data:', fetchedEvents);

      // פריסת הנתונים באופן נכון
      const validEvents = fetchedEvents.map(event => ({
        _id: event._id,
        event_name: event.event_name || 'Unnamed Event',
        event_date: event.event_date || 'Unknown Date',
        event_location: event.event_location?.city || 'Unknown Location',
      }));

      console.log('Filtered valid events:', validEvents);

      setEventsUserMade(validEvents);
    } catch (error) {
      console.error('Error fetching user-created events:', error);
      setEventsUserMade([]); // עדכון למערך ריק במקרה של שגיאה
    }
  }

  useFocusEffect(
    useCallback(() => {
      loadEvents();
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

          {/* כפתור להצגת האירועים שהמשתמש יצר */}
          <TouchableOpacity onPress={() => {
            setShowCreatedEvents(!showCreatedEvents);  // משנה את המצב של הצגת האירועים שהמשתמש יצר
            if (!showCreatedEvents) {
              eventMadeByTheUser(); // טוען את האירועים אם לא מוצגים כרגע
            }
          }}>
            <Text style={styles.buttonText}>{showCreatedEvents ? 'Hide Events I Made' : 'Show Events I Made'}</Text>
          </TouchableOpacity>

          {/* הצגת האירועים שהמשתמש יצר */}
          {showCreatedEvents && (
            <FlatList
              data={eventsUserMade}
              renderItem={({ item }) => (
                <View style={styles.eventContainer}>
                  <Text>{item.event_name}</Text>
                  <Text>{new Date(item.event_date).toLocaleDateString('en-GB')}</Text>
                  <Text>{item.event_location.city}</Text>   
                  <Text onPress={handleEdit}>edit event</Text>               
                </View>
                
              )}
              keyExtractor={(item) => item._id.toString()}
            />
          )}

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
