import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, FlatList, Dimensions, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const pages = [
  {
    imageUri: require('../Images/one.jpg'),
    title: 'Welcome to Eat N Meet! A revolutionary social platform connecting people through a love of food',
    backgroundColor: '#F9C194', 
  },
  {
    imageUri: require('../Images/two.jpg'),
    title: 'Join events based on your interests, like Italian night, sushi party, or a picnic with global cuisine',
    backgroundColor: '#F598B6', 
  },
  {
    imageUri: require('../Images/three.jpg'),
    title: 'Host guests for home-cooked meals, enjoy new flavors, and make new friends',
    backgroundColor: '#1DC8C0', 
  },
  {
    imageUri: require('../Images/four.jpg'),
    title: 'Create an account, add your interests, and start exploring',
    backgroundColor: '#8B9FE8', 
  },
];

export default function OnBoarding() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigation = useNavigation();

  const handleSkip = () => {
    navigation.navigate('Home'); 
  };

  const renderItem = ({ item, index }) => (
    <View style={[styles.pageContainer, { backgroundColor: item.backgroundColor }]}>
      <View style={styles.imageContainer}>
        <Image source={item.imageUri} style={styles.image} />
      </View>
      <Text style={styles.title}>{item.title}</Text>

      {index < pages.length - 1 && (
        <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      )}

      {index === pages.length - 1 && (
        <TouchableOpacity style={styles.startButton} onPress={handleSkip}>
          <Text style={styles.startText}>Click Here To Start</Text>
        </TouchableOpacity>
      )}

      <View style={styles.paginationContainer}>
        {pages.map((_, i) => (
          <Text key={i} style={[styles.paginationDot, { opacity: i === index ? 1 : 0.3 }]}>●</Text>
        ))}
      </View>
    </View>
  );

  return (
    <FlatList
      data={pages}
      renderItem={renderItem}
      keyExtractor={(item, index) => index.toString()}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      onScroll={(e) => {
        const contentOffsetX = e.nativeEvent.contentOffset.x;
        const index = Math.round(contentOffsetX / width);
        setCurrentIndex(index);
      }}
    />
  );
}

const styles = StyleSheet.create({
  pageContainer: {
    width: width,
    height: height,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
    width: 400,
    height: 400,
    borderRadius: 200,
    overflow: 'hidden',
    marginBottom: 30,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  title: {
    fontSize: 30,
    textAlign: 'center',
    color: '#fff',
    fontWeight: 'bold',
    paddingHorizontal: 30,
    marginBottom: 20, 
  },
  paginationContainer: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 40, 
  },
  paginationDot: {
    fontSize: 20,
    color: '#fff',
    marginHorizontal: 5,
  },
  skipButton: {
    position: 'absolute',
    bottom: 90,
    right: 55, 
    padding: 0,
  },
  skipText: {
    color: '#fff', 
    fontSize: 18,
    fontWeight: 'bold', 
    textDecorationLine: 'underline', 
  },
  startButton: {
    position: 'absolute',
    bottom: 115, 
    padding: 15,
    backgroundColor: '#F84D89',
    borderRadius: 5,
  },
  startText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
