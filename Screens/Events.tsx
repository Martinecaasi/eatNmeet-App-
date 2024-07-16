import { StyleSheet, Text, View, FlatList } from 'react-native'
import React from 'react'
import { Event } from '../Types/Event';

export default function Events({events}:{events:Event[]}) {
  if(events.length==0)
    return (
    <>
    <View>
        <Text> No events found </Text>
        <Text> Be a host and create one ! </Text>
    </View>
    </>
)// change to per event when connected to the server
return(
    <View>
      {events.map((event, index) => (
        <View style={styles.mainview} key={index}>
        <Text style={styles.titleText}>Event Host:{event.event_hostFName} {event.event_hostLName} </Text>
        <Text style={styles.titleText}>Date:{event.event_date.toLocaleDateString()}</Text>            <Text style={styles.titleText}>Time:{event.event_time}</Text>
        <Text style={styles.titleText}>Location:{event.event_location}</Text>
        <Text style={styles.titleText}>Price:{event.event_price}</Text>
        <Text style={styles.titleText}>Warning:{event.event_warning}</Text>
        <Text style={styles.titleText}>Kosher:{event.event_kosher.toString()}</Text>
        <Text style={styles.titleText}>FoodType:{event.event_foodType.toString()}</Text>
    </View>
      ))}
        
    </View>
);
}

const styles = StyleSheet.create({
  mainview: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical:10
  },
  titleText: {
      fontSize:25,
      color:'black'
  },   
});