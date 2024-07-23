import React, { Component } from 'react';
import { AppRegistry, StyleSheet, Text, View } from 'react-native';
import Swiper from 'react-native-swiper';

export default class SwiperComponent extends Component {
          render() {
            return (
              <Swiper style={styles.wrapper} showsButtons={true}>
                <View style={styles.slide1}>
                  <Text style={styles.text}>Welcome to Eat N Meet!
                  A revolutionary social platform connecting people through a love of food.</Text>
                </View>
                <View style={styles.slide2}>
                  <Text style={styles.text}>Join events based on your interests, like Italian night, sushi party, or a picnic with global cuisine. </Text>
                </View>
                <View style={styles.slide3}>
                  <Text style={styles.text}>Host guests for home-cooked meals, enjoy new flavors, and make new friends.</Text>
                </View>
              </Swiper>
            )
          }
        }
         
        AppRegistry.registerComponent('myproject', () => SwiperComponent)

        const styles = StyleSheet.create({
          wrapper: {},
          slide1: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#F598B6'
          },
          slide2: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#F9C194'
          },
          slide3: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#8EDAD9'
          },
          text: {
            color: '#fff',
            fontSize: 30,
            fontWeight: 'bold',
            alignContent:'center',
            margin:45,
          }
        })

        // orange: #F9C194 LightPink: #EFD1DF Torquise: #8EDAD9 yellow: #F7ECD1 DarkPink: #F598B6