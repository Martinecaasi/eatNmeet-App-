import React, { useCallback, useContext, useState } from 'react';
import { ImageBackground, Text, TouchableOpacity, View, Image, FlatList, StyleSheet } from 'react-native';
import { MainContext } from '../Context/MainContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

export default function Profile() {
  const image = require('../Images/background.jpg');
  const { currentUser, logout, registeredEvents, SearchFilteredEvents,setCurrentUser } = useContext<any>(MainContext);
  const [events, setEvents] = useState([]);
  const [eventsUserMade, setEventsUserMade] = useState<any[]>([]);
  const [showReceipts, setShowReceipts] = useState(false);
  const [showCreatedEvents, setShowCreatedEvents] = useState(false);

  const navigation = useNavigation();

  function handleLogout() {
    logout();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home', params: { screen: 'HomeScreen' } }],
    });
  }
  useFocusEffect(
    useCallback(() => {
      // טען את המשתמש הנוכחי מחדש מהסטייט
      console.log('Current User in Profile:', currentUser);
    }, [currentUser])
  );
  
  function handleEdit() {
    navigation.navigate('EditUser');

    
  }

  function handleEditEvent(event) {
    const currentDate = new Date(); 
    const eventDate = new Date(event.event_date); 

    if (eventDate >= currentDate) {

      navigation.navigate('EditEvent', { event });
    } else {
      alert('This event has already passed and cannot be edited.');
    }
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
    try {
      const filters = { event_userId: currentUser._id };
      const fetchedEvents = await SearchFilteredEvents(filters);
      setEventsUserMade(fetchedEvents);
    } catch (error) {
      console.error('Error fetching user-created events:', error);
    }
  }

  const toggleCreatedEvents = () => {
    if (showCreatedEvents) {
      setShowCreatedEvents(false);
    } else {
      eventMadeByTheUser();
      setShowCreatedEvents(true);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadEvents();
    }, [])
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
        <FlatList
          data={[]}
          ListHeaderComponent={
            <>
              <View style={styles.profileContainer}>
                <Image source={{ uri: currentUser?.user_image }} style={styles.pImg} />
                <Text style={styles.name}>
                   {currentUser?.user_firstName} {currentUser?.user_lastName}
                </Text>
              </View>
              <View style={styles.info}>
                <TouchableOpacity onPress={() => setShowReceipts(!showReceipts)}>
                  <Text style={styles.buttonText}>{showReceipts ? 'Hide Receipts' : 'Show Receipts'}</Text>
                </TouchableOpacity>
                {showReceipts && (
                  <FlatList
                    data={events}
                    nestedScrollEnabled
                    renderItem={({ item }) => (
                      <View style={styles.eventContainer}>
                        <Text>{item.event_name}</Text>
                        <Text>{new Date(item.event_date).toLocaleDateString('en-GB')}</Text>
                        <Text>{item.event_location.city}</Text>
                        <Text>{item.event_price}</Text>
                      </View>
                    )}
                    keyExtractor={(item) => item._id.toString()}
                  />
                )}

                <TouchableOpacity onPress={toggleCreatedEvents}>
                  <Text style={styles.buttonText}>
                    {showCreatedEvents ? 'Hide Events I Made' : 'Show Events I Made'}
                  </Text>
                </TouchableOpacity>
                {showCreatedEvents && (
                  <FlatList
                    data={eventsUserMade}
                    nestedScrollEnabled
                    renderItem={({ item }) => (
                      <View style={styles.eventContainer}>
                        <Text>{item.event_name}</Text>
                        <Text>{new Date(item.event_date).toLocaleDateString('en-GB')}</Text>
                        <Text>{item.event_location.city}</Text>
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
            </>
          }
          keyExtractor={() => 'empty'} // מניעת שגיאה על key
        />
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    marginTop: 100,
    flex: 1,
  },
  profileContainer: {
    marginTop: 150,
    alignItems: 'center',
    marginBottom: 20,
  },
  pImg: {
    width: 200,
    height: 200,
    borderRadius: 100,
    marginBottom: 10,
    borderColor: 'white',
  },
  name: {
    fontSize: 35,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    textTransform:'capitalize',
    marginTop: 10,
  },
  info: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 12,
    margin: 10,
  },
  buttonText: {
    color: '#F84D89',
    fontSize: 20,
    marginVertical: 10,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  eventContainer: {
    backgroundColor: '#F9C194',
    padding: 10,
    marginVertical: 5,
    borderRadius: 10,
  },
  editButton: {
    backgroundColor: 'white',
    padding: 5,
    textAlign: 'center',
    borderRadius: 5,
    marginTop: 10,
  },
  image: {
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
  },
});
