// import React, { Component } from 'react';
// import { AppRegistry, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
// import { useNavigation } from 'react-native-navigation';
// import Swiper from 'react-native-swiper';

// export default class SwiperComponent extends Component {
//   const navigation = useNavigation();
//   render() {
//     return (
//       <Swiper style={styles.wrapper} showsButtons={true}>
//         <View style={styles.slide1}>
//           <Text style={styles.text}>
//             Welcome to Eat N Meet! A revolutionary social platform connecting people through a love of food.
//           </Text>
//         </View>
//         <View style={styles.slide2}>
//           <Text style={styles.text}>
//             Join events based on your interests, like Italian night, sushi party, or a picnic with global cuisine.
//           </Text>
//         </View>
//         <View style={styles.slide3}>
//           <Text style={styles.text}>
//             Host guests for home-cooked meals, enjoy new flavors, and make new friends.
//           </Text>
//           <TouchableOpacity style={styles.skipButton} >
//             <Text style={styles.skipButtonText} onPress={()=>Navigation.navigate("Home")}>Skip</Text>
//           </TouchableOpacity>
//         </View>
//       </Swiper>
//     );
//   }
// }

// AppRegistry.registerComponent('myproject', () => SwiperComponent);

// const styles = StyleSheet.create({
//   wrapper: {},
//   slide1: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#F598B6',
//   },
//   slide2: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#F9C194',
//   },
//   slide3: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#8EDAD9',
//   },
//   text: {
//     color: '#fff',
//     fontSize: 30,
//     fontWeight: 'bold',
//     alignContent: 'center',
//     margin: 45,
//     textAlign: 'center',
//   },
//   skipButton: {
//     marginTop: 20,
//     padding: 10,
//     backgroundColor: '#FFFFFF',
//     borderRadius: 5,
//   },
//   skipButtonText: {
//     color: '#000000',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
// });

// // orange: #F9C194 LightPink: #EFD1DF Torquise: #8EDAD9 yellow: #F7ECD1 DarkPink: #F598B6
