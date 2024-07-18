import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, FlatList, Dimensions, ImageBackground, SafeAreaView, Linking, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function Events() {

  const [events, setEvents] = useState<Event[]>([]);
  const image = require('../Images/background.jpg');

  useEffect(() => {
    // Load events from db
    setEvents([
      {
        event_hostLName: 'Hazam',
        event_hostFName: 'Yael ',
        event_date: new Date(),
        event_time: '6:00 PM',
        event_kosher: true,
        event_foodType: 'Italian',
        event_location: '123 Main St, City',
        event_price: 20,
        event_warning: 'Food With Gluten'
      },
      {
        event_hostLName: 'Butten ',
        event_hostFName: 'Hagar ',
        event_date: new Date(),
        event_time: '6:00 PM',
        event_kosher: true,
        event_foodType: 'Italian',
        event_location: '123 Main St, City',
        event_price: 20,
        event_warning: 'Food With Gluten'
      },
      {
        event_hostLName: 'Dan',
        event_hostFName: 'Hadar',
        event_date: new Date(),
        event_time: '6:00 PM',
        event_kosher: true,
        event_foodType: 'Italian',
        event_location: '123 Main St, City',
        event_price: 20,
        event_warning: 'Food With Gluten'
      },
      {
        event_hostLName: 'Casi',
        event_hostFName: 'Martine',
        event_date: new Date(),
        event_time: '7:30 PM',
        event_kosher: false,
        event_foodType: 'Mexican',
        event_location: '456 Elm St, City',
        event_price: 12,
        event_warning: 'Spicy Food'
      },
      {
        event_hostLName: 'Arnon',
        event_hostFName: 'Tomer',
        event_date: new Date(),
        event_time: '9:00 PM',
        event_kosher: false,
        event_foodType: 'Asian',
        event_location: '56 aro St, City',
        event_price: 23,
        event_warning: 'Using Peanuts'
      },
      {
        event_hostLName: 'Makmel',
        event_hostFName: 'Adir',
        event_date: new Date(),
        event_time: '7:00 PM',
        event_kosher: true,
        event_foodType: 'Mexican',
        event_location: '12 Tel Aviv, City',
        event_price: 15,
        event_warning: 'Dairy Food'
      }
    ]);
  }, []);

  const handleEventPress = () => {
    // Handle event screen navigation or action
    console.log("Navigate to Events screen");
    // Example: navigation.navigate('Events');
  };

  const handleSearchPress = () => {
    // Handle search action
    console.log("Navigate to Search screen");
    // Example: navigation.navigate('Search');
  };

  const handleAddEventPress = () => {
    // Handle add event action
    console.log("Navigate to Add Event screen");
    // Example: navigation.navigate('AddEvent');
  };

  const handleDiaryPress = () => {
    // Handle diary action
    console.log("Navigate to Diary screen");
    // Example: navigation.navigate('Diary');
  };

  const handleMealPress = () => {
    // Handle meal action
    console.log("Navigate to Meal screen");
    // Example: navigation.navigate('Meal');
  };

  if (events.length === 0)
    return (
      <ImageBackground source={image} style={styles.image}>
        <SafeAreaView>
          <View style={styles.noEventsView}>
            <Text style={styles.noEventsText}>No events found</Text>
            <Text style={styles.noEventsText}>Be a host and create one!</Text>
          </View>
        </SafeAreaView>
      </ImageBackground>
    );

  return (
    <ImageBackground source={image} style={styles.image}>
      <SafeAreaView style={styles.safeArea}>
        <FlatList
          data={events}
          renderItem={({ item }) => (
            <View style={styles.mainview}>
              <Text style={styles.titleText}> {item.event_hostFName} {item.event_hostLName}'s Event</Text>
              <Text style={styles.infoText}><Ionicons name="calendar" size={16} color="black" /> Date: {item.event_date.toLocaleDateString()}</Text>
              <Text style={styles.infoText}><Ionicons name="time" size={16} color="black" /> Time: {item.event_time}</Text>
              <Text style={styles.infoText}><Ionicons name="location" size={16} color="black" /> Location: {item.event_location}</Text>
              <Text style={styles.infoText}><Ionicons name="pricetag" size={16} color="black" /> Price: ${item.event_price}</Text>
              <Text style={styles.infoText}><Ionicons name="alert-circle" size={16} color="black" /> Warning: {item.event_warning}</Text>
              <Text style={styles.infoText}><Ionicons name="checkmark-circle" size={16} color={item.event_kosher ? "green" : "red"} /> Kosher: {item.event_kosher ? 'Yes' : 'No'}</Text>
              <Text style={styles.infoText}><Ionicons name="restaurant" size={16} color="black" /> Food Type: {item.event_foodType}</Text>
            </View>
          )}
          keyExtractor={(item, index) => index.toString()}
        />
      </SafeAreaView>
      <View style={styles.footer}>
        <TouchableOpacity style={styles.iconContainer} onPress={handleEventPress}>
          <MaterialCommunityIcons name="home" size={30} color="black" />
          <Text style={styles.iconText}>Events</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconContainer} onPress={handleSearchPress}>
          <Ionicons name="search" size={30} color="black" />
          <Text style={styles.iconText}>Search</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconContainer} onPress={handleAddEventPress}>
          <MaterialCommunityIcons name="plus" size={30} color="black" />
          <Text style={styles.iconText}>Add Event</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconContainer} onPress={handleDiaryPress}>
          <MaterialCommunityIcons name="calendar" size={30} color="black" />
          <Text style={styles.iconText}>Diary</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconContainer} onPress={handleMealPress}>
          <MaterialCommunityIcons name="food" size={30} color="black" />
          <Text style={styles.iconText}>Meal</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  mainview: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 20,
    marginVertical: 10,
    marginHorizontal: 20,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#ccc',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  safeArea: {
    flex: 1,
    marginTop: 20,
  },
  titleText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 16,
    color: '#555',
    marginBottom: 5,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    flex: 1,
    width: width,
    height: height,
  },
  noEventsView: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  noEventsText: {
    fontSize: 20,
    color: 'white',
    textAlign: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingVertical: 10,
    paddingHorizontal: 20,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: '#ccc',
  },
  iconContainer: {
    alignItems: 'center',
  },
  iconText: {
    fontSize: 12,
    marginTop: 5,
  },
});
