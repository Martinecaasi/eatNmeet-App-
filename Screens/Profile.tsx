import React, { useCallback, useContext, useState } from 'react';
import { ImageBackground, Text, TouchableOpacity, View, Image, FlatList, StyleSheet } from 'react-native';
import { MainContext } from '../Context/MainContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

export default function Profile() {
  const image = require('../Images/background.jpg');
  const { currentUser, logout, registeredEvents, SearchFilteredEvents } = useContext(MainContext);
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

  function handleEdit() {
    navigation.navigate('EditUser');
  }

  function handleEditEvent(event) {
    const currentDate = new Date(); // התאריך הנוכחי
    const eventDate = new Date(event.event_date); // תאריך האירוע

    if (eventDate >= currentDate) {
      // אם התאריך של האירוע לא עבר, ניתן לגשת לעמוד העריכה
      navigation.navigate('EditEvent', { event });
    } else {
      // אם התאריך עבר, נציג הודעה מתאימה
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
        <FlatList
          data={[]}
          ListHeaderComponent={
            <>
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
                        <TouchableOpacity onPress={() => handleEditEvent(item)}>
                          <Text style={styles.editButton}>Edit Event</Text>
                        </TouchableOpacity>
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
    flex: 1,
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  pImg: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 10,
    borderColor: 'white',
    borderWidth: 3,
  },
  name: {
    fontSize: 30,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  info: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 12,
    margin: 10,
  },
  buttonText: {
    color: 'pink',
    fontSize: 20,
    marginVertical: 10,
    textAlign: 'center',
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
