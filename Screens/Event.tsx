import React, { useContext, useEffect, useState } from 'react';
import {Dimensions,StyleSheet,Text,View,Image,TouchableOpacity,ScrollView,} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { MainContext } from '../Context/MainContext';

export default function Event() {
  const { FetchUserById, AddParticipantToEventId, currentUser } = useContext<any>(MainContext);
  const [hostUser, setHostUser] = useState<any>(null);
  const route = useRoute();
  const navigation = useNavigation();
  const { event }: any = route.params;

  useEffect(() => {
    const fetchHostUser = async () => {
      try {
        const user = await FetchUserById(event.event_userId);
        setHostUser(user);
      } catch (error) {
        console.error('Error fetching host user:', error);
      }
    };

    fetchHostUser();
  }, [event.event_userId]);

  const handleRegister = async () => {
    if (currentUser._id === event.event_userId) {
      alert('You cannot register for an event you created.');
      return;
    }

    try {
      const res = await AddParticipantToEventId(event._id, currentUser._id);

      if (res && res.success) {
        alert(res.message);
        navigation.navigate('Calendar');
      } else {
        const errorMessage = res?.message || 'Failed to register for the event.';
        alert(`Error: ${errorMessage}`);
      }
    } catch (error) {
      console.error('Error while registering for the event:', error.message);
      alert('An unexpected error occurred. Please try again later.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.eventTitle}>{event.event_name}</Text>
          <View style={styles.hostInfo}>
  <Image source={{ uri: hostUser?.user_image }} style={styles.hostImage} />
  <View>
    <View style={styles.row}>
      <Text style={styles.Label}>Name Of Host- </Text>
      <Text style={styles.hostDetail}>{event.event_hostFName} {event.event_hostLName}</Text>
    </View>
    <View style={styles.row}>
      <Text style={styles.Label}>Phone- </Text>
      <Text style={styles.hostDetail}>{hostUser?.user_phoneNumber}</Text>
    </View>
    <View style={styles.row}>
      <Text style={styles.Label}>Address- </Text>
      <Text style={styles.hostDetail}>{event.event_location.city}</Text>
    </View>
    <View style={styles.row}>
      <Text style={styles.Label}>Price- </Text>
      <Text style={styles.hostDetail}>{event.event_price} ₪ per Person</Text>
    </View>
  </View>
</View>

          <View style={styles.descriptionBox}>
            <Text style={styles.Label}>A Little Bit About The Event-</Text>
            <Text style={styles.descriptionText}>
            {event.event_description || 'A wonderful event awaits you!'}
            </Text>
          </View>

          <TouchableOpacity style={styles.spotsButton}>
            <Text style={styles.spotsText}>
              Only {event.maxParticipants - event.event_Participants.length} Places Remaining
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
            <Text style={styles.registerButtonText}>Add Event</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 20,
    alignItems: 'center',
    flexGrow: 1,

  },
  card: {
    marginTop: 20,
    backgroundColor: '#C5CEF1',
    borderRadius: 10,
    padding: 20,
    width: Dimensions.get('window').width * 0.9,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  eventTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  hostInfo: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  hostImage: {
    width: 100,
    height: 100,
    borderRadius: 75,
    marginRight: 10,
  },
  hostDetail: {
    fontSize: 17,
    marginBottom: 5,
  },
  Label: {
    fontSize: 17,
    marginBottom: 5,
    fontWeight: 'bold',
  },
  descriptionBox: {
    backgroundColor: '#f9f4e7',
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
    width: '100%',
    flex:1,
  },
  descriptionText: {
    fontSize: 17,
    lineHeight: 20,
    color: '#333',
    flexWrap: 'wrap',
    textAlign: 'justify',
  },
  spotsButton: {
    backgroundColor: '#EFD1DF',
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 10,
  },
  spotsText: {
    fontSize: 17,
    color: '#F84D89',
    fontWeight: 'bold',
  },
  registerButton: {
    backgroundColor: '#ADDDDD',
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  registerButtonText: {
    fontSize: 17,
    color: '#1DC8C0',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
});
