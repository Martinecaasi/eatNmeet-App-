import React from 'react';
import { Dimensions, ImageBackground, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import { useEffect } from 'react';
const { width, height } = Dimensions.get('window');
const image = require('../Images/background.jpg');

export default function HomeScreen() {
  const navigation = useNavigation();


  async function stam(){
    let {data}=await axios.get("https://eatnmeet.onrender.com/api/users/getAll")
    console.log(data)
  }

  useEffect(()=>{
    stam()},[])

    
  return (
    <ImageBackground source={image} style={styles.image}>
    <SafeAreaView style={styles.container}>
        <View>
          <Text style={styles.text}> eatNmeet</Text>
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Register")}>
              <Text style={styles.buttonText} >New User</Text>
            </TouchableOpacity>           
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Login")}>
              <Text style={styles.buttonText} >Already A User</Text>
            </TouchableOpacity>
          </View>
        </View>
    </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    width: width,
    height: height,
    resizeMode: 'cover',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    marginTop: 230,
    fontSize: 50,
    color: 'white',
    marginBottom: 150,
    textAlign:'center',
    fontWeight: 'bold',
  },
  buttonContainer: {
    flexDirection: 'row',
  },
  button: {
    backgroundColor: 'white',
    padding: 10,
    marginHorizontal: 20,
    borderRadius: 5,
    width: 150,
    alignItems:'center',
    borderColor: '#F9C194',
    borderWidth: 1,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F9C194',
  },
});

// orange: #F9C194 LightPink: #EFD1DF Torquise: #8EDAD9 yellow: #F7ECD1 DarkPink: #F598B6