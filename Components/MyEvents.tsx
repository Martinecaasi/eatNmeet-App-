import React, { useState, useEffect, useCallback, useContext } from 'react';
import { TouchableOpacity, Dimensions, ImageBackground, SafeAreaView, StyleSheet, Text, View, FlatList } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { MainContext } from '../Context/MainContext';
const { width, height } = Dimensions.get('window');
const image = require('../Images/background.jpg');


export default function MyEvents() {
  const { registeredEvents,DeleteEventLogicById,GetParticipantsOfEvent,currentUser,SearchEvent} = useContext<any>(MainContext);
  const [events, setEvents] = useState([]);
  const [eventId, setEventId] = useState('');

  const navigation = useNavigation();

  async function loadEvents() {
    const fetchedEvents = await SearchEvent(currentUser._id);
    setEvents(fetchedEvents);
  }

  useFocusEffect(useCallback(() => {
    loadEvents();
  }, []));
  
  const renderEvent = ({ item }) => (
    <View style={styles.eventContainer}>
      <TouchableOpacity>
        <Text style={styles.eventTitle}>{item.title}</Text>
        <Text style={styles.eventDate}>{item.date}</Text>
        <Text style={styles.eventDate}>{item.location}</Text>
      </TouchableOpacity>
    </View>
  );
  return (
    <ImageBackground source={image} style={styles.image}>
      <SafeAreaView style={styles.container}>
        <View style={styles.container}>
          <Text style={styles.header}>Events I Made</Text>
          <FlatList
            data={events}
            renderItem={renderEvent}
            keyExtractor={item => item.id}
          />
        </View>
        <View style={styles.footer}>

        </View>
        <View style={styles.footer}>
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
    width: 100,
    height: 50,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'orange',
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
  footer: {
    alignItems: 'center',
    backgroundColor: 'white',
    position: 'absolute',
    bottom: 53,
    width: '100%',
    height: 62,
    borderRadius: 26,
    right: -29,
  },
  eventContainer: {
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
    shadowRadius: 3.80,
    elevation: 5,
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
  iconContainer: {
    alignItems: 'center',
  },
  iconText: {
    fontSize: 12,
    marginTop: 5,
  },
});