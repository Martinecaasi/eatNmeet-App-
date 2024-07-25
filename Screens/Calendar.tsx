import React, { useState, useEffect } from 'react';
import { TouchableOpacity,Dimensions, ImageBackground, SafeAreaView, StyleSheet, Text, View, FlatList } from 'react-native';
import DateTimePickerModal from "react-native-modal-datetime-picker"; 
import { Dropdown } from 'react-native-element-dropdown';
import AntDesign from '@expo/vector-icons/AntDesign';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');
const image = require('../Images/background.jpg');

const fetchEvents = () => {
  return [
    { id: '1', title: 'Cooktail Party', date: '2024-07-24', location: 'Even Gvirol 22 , Tel Aviv' },
    { id: '2', title: 'Italy Night', date: '2024-07-25', location: 'David Elazar 78 , Modiin' },
    { id: '3', title: 'Barbecue', date: '2024-07-26', location: 'Harim 3 , Rhison Lezion' },
  ];
};

export default function Calendar() {
  const [events, setEvents] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
    // Fetch events from the server
    const eventsData = fetchEvents();
    setEvents(eventsData);
  }, []);

  const handleHomePress = () => {  
    console.log("Navigate to Events screen");
    //navigation.navigate('Events');
  };

  const handleSearchPress = () => {
    console.log("Navigate to Search screen");
    //navigation.navigate('Search');
  };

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
  const handleProfilePress = () => {
    console.log("Navigate to Profile screen");
    //navigation.navigate('Profile');
  }
  const renderEvent = ({ item }) => ( 
    <View style={styles.eventContainer}>
       <TouchableOpacity>
      <Text style={styles.eventTitle}>{item.title}</Text>
      <Text style={styles.eventDate}>{item.date}</Text>
      <Text style={styles.eventDate}>{item.location}</Text>
      </TouchableOpacity>
    </View>
  );
// add when you click on even you go to event page
  return (
    <SafeAreaView style={styles.container}>
    <ImageBackground source={image} style={styles.image}>
      <View style={styles.container}>
          <Text style={styles.header}>Event Planner</Text>          
          <FlatList
            data={events}
            renderItem={renderEvent}
            keyExtractor={item => item.id}
          />
        </View>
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
  </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    marginTop: 40,
    marginBottom: 40,
    color: 'white',
    fontSize: 35,
    fontWeight: 'bold',
    textAlign: 'center',
    shadowColor:'black',
    shadowOpacity:0.3,
    shadowRadius:12,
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
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingVertical: 25,
    paddingHorizontal: 20,
    position: 'absolute',
    bottom: 0,
    marginBottom: 47,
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