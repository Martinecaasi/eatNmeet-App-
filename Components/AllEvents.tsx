import { View, Text, StyleSheet,FlatList,Image } from 'react-native';
import {user} from '../Types/User';
import { Address } from '../Types/User';
import { Event } from '../Types/Event';
export default function AllEvents({events}:Event) {
    
    if(events.length==0)
        return (
        <>
        <View>
            <Text>No events found</Text>
        </View>
        </>
    )
    return(
        <View>
            <Text>All Events</Text>
        </View>
    );
}
const styles = StyleSheet.create({
   
})