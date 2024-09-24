import React, { useCallback, useContext, useEffect, useState } from 'react';
import { TextInput, StyleSheet, Text, View, FlatList, Dimensions, ImageBackground, SafeAreaView, Linking, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { MainContext } from '../Context/MainContext';

const { width, height } = Dimensions.get('window');

export default function Events() {

  const { fetchEvents } = useContext<any>(MainContext);
  const { events, setEvents } = useContext<any>(MainContext);
  const image = require('../Images/background.jpg');

  useEffect(() => {
    const loadData = async () => {
      const fetchedEvents = await fetchEvents(); // מחכה לאירועים
      console.log('Fetched events:', fetchedEvents);
      setEvents(fetchedEvents); // מעדכן את ה-state עם האירועים
    };
    loadData(); // קריאה לפונקציה
  }, []);


  //const handleEventPress = (event: Event) =>

  async function loadEvents() {
    // setEvents(await fetchEvents());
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

  if (!events)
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
        <View style={styles.title}>
          <Text style={styles.titleText}>
            Where To
            </Text>
          <Text style={styles.titleText}>
            EatnMeet Next?
          </Text>
        </View>

        <TextInput
          style={styles.searchBar}
          placeholder="Search events..."
        />

        <FlatList
          data={events}
          renderItem={({ item }) => (
            <View style={styles.mainview}>
              <Text style={styles.titleText}>{item.event_hostFName} {item.event_hostLName}'s Event</Text>
              <Text style={styles.infoText}><Ionicons name="restaurant" size={16} color="black" /> Food Type: {item.event_foodType}</Text>
              <Text style={styles.infoText}><Ionicons name="calendar" size={16} color="black" /> Date: {new Date(item.event_date).toLocaleDateString()}</Text>
              <Text style={styles.infoText}><Ionicons name="time" size={16} color="black" /> Time: {item.event_time}</Text>
              <Text style={styles.infoText}><Ionicons name="location" size={16} color="black" /> Location: {item.event_location}</Text>
              <Text style={styles.infoText}><Ionicons name="pricetag" size={16} color="black" /> Price: ${item.event_price}</Text>
              {item.event_warning && <Text style={styles.infoText}><Ionicons name="alert-circle" size={16} color="red" /> Warning: {item.event_warning}</Text>}
              <Text style={styles.infoText}><Ionicons name="checkmark-circle" size={16} color={item.event_kosher ? "green" : "red"} /> Kosher: {item.event_kosher ? 'Yes' : 'No'}</Text>
            </View>
          )}
          keyExtractor={(item) => item._id.toString()}
        />
        <View style={styles.footer}>
        
        </View>
      </SafeAreaView>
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
    fontSize: 37,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'left',
    paddingLeft: 32,
    shadowColor:'black',
    shadowOpacity:0.3,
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
    alignItems: 'center',
    backgroundColor: 'white',
    position: 'absolute',
    bottom: -130,
    width: '100%',
    height: 85,
    borderRadius: 26,
  },
  iconContainer: {
    alignItems: 'center',
  },
  iconText: {
    fontSize: 12,
    marginTop: 5,
  },
  title: {
    marginTop: 40,
    marginBottom: 10,
  }
});
