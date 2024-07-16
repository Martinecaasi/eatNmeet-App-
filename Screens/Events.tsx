import { StyleSheet, Text, View, FlatList } from 'react-native'
import React from 'react'
import { Event } from '../Types/Event';

export default function Events(events:Event) {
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
        <View style={styles.mainview}>
            <Text style={styles.titleText}>Event Host:{events.event_hostFName} {events.event_hostLName} </Text>
            <Text style={styles.titleText}>Date:{events.event_date.toLocaleDateString()}</Text>            <Text style={styles.titleText}>Time:{events.event_time}</Text>
            <Text style={styles.titleText}>Location:{events.event_location}</Text>
            <Text style={styles.titleText}>Price:{events.event_price}</Text>
            <Text style={styles.titleText}>Warning:{events.event_warning}</Text>
            <Text style={styles.titleText}>Kosher:{events.event_kosher.toString()}</Text>
            <Text style={styles.titleText}>FoodType:{events.event_foodType.toString()}</Text>
        </View>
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