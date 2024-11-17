import React, { useCallback, useContext, useEffect, useState } from 'react';
import { TextInput, StyleSheet, Text, View, FlatList, Dimensions, ImageBackground, SafeAreaView, Linking, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { MainContext } from '../Context/MainContext';
import Event from '../Screens/Event';
import { fetchNetWeights } from 'face-api.js';

const { width, height } = Dimensions.get('window');

export default function Events() {

  const {fetchNextWeekEvents, SearchFilteredEvents, currentUser, events , fetchEvents} = useContext<any>(MainContext);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [nextWeekEvents, setNextWeekEvents] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const image = require('../Images/background.jpg');
 //search events by city and date only 
 //ברירת מחדל להציג רק אירועים עתידיים
  // const handleEventPress = (event: Event) =>{
  //   navigation.navigate('Event', { event });
  // }
  const handleSearch = async (city: string) => {
    try {
      const fetchedEvents = await SearchFilteredEvents(city); 
      setFilteredEvents(fetchedEvents);
    } catch (error) {
      console.error(error);
    }
  };
  async function loadEvents() {
    const fetchedEvents = await fetchEvents();
    setNextWeekEvents(fetchedEvents);
  }

  function EventItem({ item }: any) {
    return (
        <TouchableOpacity onPress={() => navigation.navigate('Event', { event: item })}>
            <View style={styles.mainview}>
                <Text style={styles.titleEvent}>{item.event_hostFName} {item.event_hostLName}</Text>
                <Text style={styles.infoText}><Ionicons name="calendar" size={16} color="black" /> Date - {new Date(item.event_date).toLocaleDateString()}</Text>
                <Text style={styles.infoText}><Ionicons name="restaurant" size={16} color="black" /> Food Type - {item.event_foodType}</Text>
                <Text style={styles.infoText}><Ionicons name="time" size={16} color="black" /> Time - {item.event_time}</Text>
                <Text style={styles.infoText}><Ionicons name="location" size={16} color="black" /> Location - {item.event_location.city}</Text>
                <Text style={styles.infoText}><Ionicons name="pricetag" size={16} color="black" /> Price - ${item.event_price}</Text>
                {/* מציג את האזהרה רק אם היא קיימת */}
                {item.event_warning && (
                    <Text style={styles.infoText}>
                        <Ionicons name="alert-circle" size={16} color="black" /> Warning - {item.event_warning}
                    </Text>
                )}
                <Text style={styles.infoText}><Ionicons name="checkmark-circle" size={16} color={item.event_kosher ? "green" : "black"} /> Kosher - {item.event_kosher ? 'Yes' : 'No'}</Text>
            </View>
        </TouchableOpacity>
    );
}

  useFocusEffect(
    useCallback(() => {
      loadEvents();
    }, []));

  const navigation = useNavigation();

  if (!nextWeekEvents)
    return (
      <ImageBackground source={image} style={styles.image}>
        <SafeAreaView>
          <View style={styles.noEventsView}>
            <Text style={styles.noEventsText}>No events found</Text>
            <Text style={styles.noEventsText}> create one!</Text>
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
          placeholder="Search events by city..."
          value={searchQuery}
          onChangeText={(text) => {
            setSearchQuery(text); 
            handleSearch(text);
          }}
        />
          <FlatList
          data={nextWeekEvents}
          renderItem={({item}):any => <EventItem item={item} />}
          keyExtractor={(item:any) => item._id.toString()}
        />  
       
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  mainview: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 20,
    marginVertical: 10,
    marginHorizontal: 30,
    justifyContent: 'center',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#ccc',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  titleEvent: {
    fontSize: 20,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  safeArea: {
    flex: 1,
    marginTop: 20,
    marginBottom:0,
  },
  titleText: {
    fontSize: 37,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'left',
    paddingLeft: 32,
    shadowColor: 'black',
    shadowOpacity: 0.3,
  },
  searchBar: {
    marginTop: 30,
    marginLeft: 20,
    width: 350,
    height: 40,
    borderColor: 'white',
    borderWidth: 3,
    borderRadius: 25,
    marginBottom: 20,
    fontSize: 16,
    paddingHorizontal: 10,
    backgroundColor: 'transparent',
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