import { StyleSheet, Text,FlatList, View } from 'react-native'
import React from 'react'
import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Cart from './Cart';


export default function Nav() {
  const Stack = createStackNavigator();

  return (

      <NavigationContainer>
	    <Stack.Navigator>
      <Stack.Screen name="ShowItems" component={Cart}
        options={{title: 'All Items List'}} />
      <Stack.Screen name="ShowCards" component={Cart} />
      </Stack.Navigator>
      </NavigationContainer>
  )
}

const styles = StyleSheet.create({})