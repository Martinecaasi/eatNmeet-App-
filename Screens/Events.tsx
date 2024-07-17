import { StyleSheet, Text, View, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Event } from '../Types/Event';
import { Dimensions, ImageBackground, SafeAreaView } from 'react-native';
const { width, height } = Dimensions.get('window');

export default function Events() {

  const [events, setEvents] = useState<Event[]>([])
  const image = require('../Images/background.jpg');
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    //load events from db
    setEvents([
      {
        event_hostLName: 'Last Name',
        event_hostFName: 'First Name',
        event_date: new Date(),
        event_time: 'Time',
        event_kosher: true,
        event_foodType:'Italian',
        event_location: 'Location',
        event_price: 0,
        event_warning: 'Warning'
      },
      {
        event_hostLName: 'Last Name',
        event_hostFName: 'First Name',
        event_date: new Date(),
        event_time: 'Time',
        event_kosher: true,
        event_foodType:'Italian',
        event_location: 'Location',
        event_price: 0,
        event_warning: 'Warning'
      },
      {
        event_hostLName: 'Last Name',
        event_hostFName: 'First Name',
        event_date: new Date(),
        event_time: 'Time',
        event_kosher: true,
        event_foodType:'Italian',
        event_location: 'Location',
        event_price: 0,
        event_warning: 'Warning'
      },
      {
        event_hostLName: 'Last Name',
        event_hostFName: 'First Name',
        event_date: new Date(),
        event_time: 'Time',
        event_kosher: true,
        event_foodType:'Italian',
        event_location: 'Location',
        event_price: 0,
        event_warning: 'Warning'
      },
      {
        event_hostLName: 'Last Name',
        event_hostFName: 'First Name',
        event_date: new Date(),
        event_time: 'Time',
        event_kosher: true,
        event_foodType:'Italian',
        event_location: 'Location',
        event_price: 0,
        event_warning: 'Warning'
      }
    ])
  }, []);

  if (events.length == 0)
    return (
      <>
        <ImageBackground source={image} style={styles.image}>
          <SafeAreaView>
            <View>
              <Text> No events found </Text>
              <Text> Be a host and create one ! </Text>
            </View>
          </SafeAreaView>
        </ImageBackground>

      </>
    )

  return (
    <ImageBackground source={image} style={styles.image}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          {/* use FlatList */}
          {events.map((event, index) => (
            <View style={styles.mainview} key={index}>
              <Text style={styles.titleText}>Event Host:{event.event_hostFName} {event.event_hostLName} </Text>
              <Text style={styles.titleText}>Date:{event.event_date.toLocaleDateString()}</Text>
              <Text style={styles.titleText}>Time:{event.event_time}</Text>
              <Text style={styles.titleText}>Location:{event.event_location}</Text>
              <Text style={styles.titleText}>Price:{event.event_price}</Text>
              <Text style={styles.titleText}>Warning:{event.event_warning}</Text>
              <Text style={styles.titleText}>Kosher:{event.event_kosher}</Text>
              <Text style={styles.titleText}>FoodType:{event.event_foodType}</Text>
            </View>
          ))}
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  mainview: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 10
  },
  safeArea: {
    flex: 1,
    marginTop: 20,
  },
  titleText: {
    fontSize: 25,
    color: 'black'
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
});