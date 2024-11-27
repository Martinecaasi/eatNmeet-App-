import React, { useState, useEffect, useCallback, useContext } from 'react';
import { TouchableOpacity, Dimensions, ImageBackground, SafeAreaView, StyleSheet, Text, View, FlatList } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { MainContext } from '../Context/MainContext';

const { width, height } = Dimensions.get('window');
const image = require('../Images/background.jpg');

export default function Calendar() {
  const { registeredEvents, RemoveUserFromEvent, currentUser } = useContext<any>(MainContext);
  const [events, setEvents] = useState([]);
  const [eventId, setEventId] = useState('');
  const navigation = useNavigation();

  async function loadEvents() {
    const fetchedEvents = await registeredEvents(currentUser._id);

    console.log("Fetched Events:", fetchedEvents);

    if (!Array.isArray(fetchedEvents)) {
      console.error("Expected an array, but received:", fetchedEvents);
      setEvents([]); // אפס את הרשימה אם אין אירועים
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (fetchedEvents.length === 0) {
      setEvents([]);
    }
    else {
      const upcomingEvents = fetchedEvents.filter((event: any) => {
        const eventDate = new Date(event.event_date);
        return eventDate >= today;
      });

      console.log("Upcoming Events:", upcomingEvents);
      setEvents(upcomingEvents);
    }
  }



  useFocusEffect(
    useCallback(() => {
      loadEvents();
    }, [])
  );

  const HandleRemoveUserFromEvent = async (eventId: string) => {
    console.log("Attempting to remove user from event:", eventId, currentUser._id);
    try {
      const response = await RemoveUserFromEvent(eventId, currentUser._id);

      if (response.success) {
        alert(response.msg || "User removed from event successfully!");
        await loadEvents();
      } else {
        console.error("Server returned error:", response.msg);
        alert(`Failed to remove user from event: ${response.msg}`);
      }
    } catch (error: any) {
      console.error("Error while removing user:", error);
      alert(`Failed to remove user from event: ${error.message || "Unknown error"}`);
    }
  };




  const renderEvent = ({ item }: any) => (
    <View style={styles.eventContainer}>
      <TouchableOpacity onPress={() => navigation.navigate('Event', { event: item })}>
        <Text style={styles.eventDate}>
          {new Date(item.event_date).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
          })}
        </Text>
        <Text style={styles.eventDate}>{item.event_time} </Text>
        <Text style={styles.eventDate}>{item.event_location.city}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => HandleRemoveUserFromEvent(item._id)}>
        <Text>Not Coming?</Text>
      </TouchableOpacity>
    </View>
  );



  return (
    <ImageBackground source={image} style={styles.image}>
      <SafeAreaView style={styles.container}>
        <View style={styles.container}>
          <Text style={styles.header}>Event Planner</Text>

          {events.length === 0 ? (
            <View style={styles.noEventsView}>
              <Text style={styles.noEventsText}>No events found for this user</Text>
            </View>
          ) : (
            <FlatList
              data={events}
              renderItem={renderEvent}
              keyExtractor={(item) => item._id.toString()}
            />
          )}
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  button: {
    borderColor: 'black',
    borderWidth: 1,
    marginTop: 30,
    width: 110,
    height: 50,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  header: {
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
  noEventsView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noEventsText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: 'black',
    width: 300,
    textAlign: 'center',
  },
  eventContainer: {
    paddingTop: 10,
    borderColor: 'pink',
    borderWidth: 3,
    padding: 16,
    width: 300,
    height: 100,
    marginVertical: 8,
    marginHorizontal: 16,
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 10,
      height: 8,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.8,
    elevation: 5,
    marginBottom: 60,
    marginTop: 20,
  },
  eventTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4f4f4f',
  },
  eventDate: {
    fontSize: 16,
    color: '#757575',
    marginTop: 4,
  },
  image: {
    width: width,
    height: height,
    resizeMode: 'cover',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
