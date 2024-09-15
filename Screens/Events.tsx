import React, { useCallback, useEffect, useState } from 'react';
import { TextInput, StyleSheet, Text, View, FlatList, Dimensions, ImageBackground, SafeAreaView, Linking, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

export default function Events() {

  const [events, setEvents] = useState<Event[]>([]);
  const image = require('../Images/background.jpg');

  useEffect(() => {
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
        event_hostLName: 'Butten',
        event_hostFName: 'Hagar ',
        event_date: new Date(),
        event_time: '6:00 PM',
        event_kosher: true,
        event_foodType: 'Italian',
        event_location: '123 Main St, City',
        event_price: 20
      },
      {
        event_hostLName: 'Dan',
        event_hostFName: 'Hadar',
        event_date: new Date(),
        event_time: '6:00 PM',
        event_kosher: true,
        event_foodType: 'Italian',
        event_location: '123 Main St, City',
        event_price: 20
      },
      {
        event_hostLName: 'Casi',
        event_hostFName: 'Martine',
        event_date: new Date(),
        event_time: '7:30 PM',
        event_kosher: false,
        event_foodType: 'Thai',
        event_location: '456 Elm St, City',
        event_price: 12,
        event_warning: 'Spicy Food'
      },
      {
        event_hostLName: 'Arnon',
        event_hostFName: 'Tomer',
        event_date: new Date(),
        event_time: '9:00 PM',
        event_kosher: true,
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
        event_price: 15
      }
    ]);
  }, []);

  async function loadEvents() {
    //TODO: Load events from backend using GET request
  }

  useFocusEffect(useCallback(() => {
    loadEvents();
  }, []));

  const handleHomePress = () => {
    console.log("Navigate to Events screen");
    //navigation.navigate('Events');
  };

  const handleProfilePress = () => {
    console.log("Navigate to Profile screen");
    //navigation.navigate('Profile');
  }

  const handleAddEventPress = () => {
    console.log("Navigate to Add Event screen");
    //navigation.navigate('CreateEvent');
  };

  const handleCalenderPress = () => {
    console.log("Navigate to Diary screen");
    //navigation.navigate('Calendar');
  };

  const handleChatBotPress = () => {
    console.log("Navigate to ChatBot screen");
    //navigation.navigate('ChatBot');

  };
  const handleSearchPress = () => {
    console.log("Navigate to Search screen");
    //navigation.navigate('Search');
  }

  const navigation = useNavigation();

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
        <TextInput
          style={styles.searchBar}
          placeholder="Search events..."
          onPress={() => handleSearchPress()}
        />

        <Text style={styles.title}>Here Are Some Of Our          Upcoming Events ! </Text>
        <FlatList
          data={events}
          renderItem={({ item }) => (
            <View style={styles.mainview}>
              <Text style={styles.titleText}> {item.event_hostFName} {item.event_hostLName}'s Event</Text>
              <Text style={styles.infoText}><Ionicons name="restaurant" size={16} color="black" /> Food Type: {item.event_foodType}</Text>
              <Text style={styles.infoText}><Ionicons name="calendar" size={16} color="black" /> Date: {item.event_date.toLocaleDateString()}</Text>
              <Text style={styles.infoText}><Ionicons name="time" size={16} color="black" /> Time: {item.event_time}</Text>
              <Text style={styles.infoText}><Ionicons name="location" size={16} color="black" /> Location: {item.event_location}</Text>
              <Text style={styles.infoText}><Ionicons name="pricetag" size={16} color="black" /> Price: ${item.event_price}</Text>
              {item.event_warning && <Text style={styles.infoText}><Ionicons name="alert-circle" size={16} color="red" /> Warning: {item.event_warning}</Text>}
              <Text style={styles.infoText}><Ionicons name="checkmark-circle" size={16} color={item.event_kosher ? "green" : "red"} /> Kosher: {item.event_kosher ? 'Yes' : 'No'}</Text>
            </View>
          )}
          keyExtractor={(item, index) => index.toString()}
        />
      </SafeAreaView>
      <View style={styles.footer}>
        <TouchableOpacity style={styles.iconContainer} onPress={() => handleHomePress()}>
          <Ionicons name="search" size={30} color="black" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconContainer} onPress={() => handleChatBotPress()}>
          <MaterialCommunityIcons name="fridge" size={30} color="black" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconContainer} onPress={() => handleAddEventPress()}>
          <MaterialCommunityIcons name="plus-box" size={30} color="black" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconContainer} onPress={() => handleCalenderPress()}>
          <MaterialCommunityIcons name="calendar-check" size={30} color="black" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconContainer} onPress={() => handleProfilePress()}>
          <Ionicons name="person-circle" size={30} color="black" />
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
    marginBottom: 81
  },
  titleText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  searchBar: {
    marginTop: 30,
    marginLeft: 20,
    width: 350,
    height: 40,
    borderColor: 'white',
    borderWidth: 1,
    borderRadius: 25,
    marginBottom: 20,
    paddingHorizontal: 10,
    backgroundColor: 'white',
    shadowColor: 'grey',
    shadowOpacity: 0.4,
    shadowRadius: 5,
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
    backgroundColor: 'white',
    paddingVertical: 25,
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
  title: {
    fontSize: 30,
    marginBottom: 50,
    marginTop: 40,
    color: '#333',
    fontWeight: 'bold',
    textAlign: 'center'
  }
});
