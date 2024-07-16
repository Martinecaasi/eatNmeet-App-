import { View, Text, StyleSheet,FlatList,Image } from 'react-native';
import { Event } from '../Types/Event';
import React from 'react';
export default function Destonation({event}:Event) {
    return (
        <View style={styles.mainview}>
            <Text style={styles.titleText}>Event Host:{event.event_hostFName}{event.event_hostLName} </Text>
            <Text style={styles.titleText}>Date:{event.event_date}</Text>
            <Text style={styles.titleText}>Time:{event.event_time}</Text>
            <Text style={styles.titleText}>Location:{event.event_location}</Text>
            <Text style={styles.titleText}>Price:{event.event_price}</Text>
            <Text style={styles.titleText}>Warning:{event.event_warning}</Text>
            <Text style={styles.titleText}>Kosher:{event.event_kosher.toString()}</Text>
            <Text style={styles.titleText}>FoodType:{event.event_foodType}</Text>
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