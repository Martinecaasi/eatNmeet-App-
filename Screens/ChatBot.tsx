import axios from 'axios';
import React, { useState } from 'react';
import { width, height, ImageBackground, Text, StyleSheet, View, TextInput, TouchableOpacity, ScrollView } from 'react-native';

export default function ChatBot() {
  const [inputText, setInputText] = useState('');
  const [chatResponse, setChatResponse] = useState('');
  const image = require('../Images/background.jpg');

  const handleAskQuestion = async () => {
    if (inputText.trim() === '') {
      return;
    }

    const reminderText = `Please remember that you can answer only food or event organizing/parties/meals ideas related questions.
     If the user asks anything that's not related to these subjects, answer: "I'm sorry, your question is not eatNmeet related,
      please ask something else".\n\nUser input: ${inputText}`;

    try {
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-3.5-turbo',
          messages: [{ role: 'user', content: reminderText }],
          temperature: 0.7,
        },
        {
          headers: {
            Authorization: `Bearer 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`, 
            'Content-Type': 'application/json',
          },
        }
      );

      const answer = response.data.choices[0].message.content;
      setChatResponse(answer);
    }
      catch (error) {
        console.error('Error: ', error.response ? error.response.data : error.message);
      }
      
  };

  return (
    <ImageBackground source={image} style={styles.image}>
      <ScrollView>
        <View>
          <Text style={styles.header}>eatNmeet ChatBot </Text>
          <View style={styles.bobbleChat}>
            <Text>{chatResponse}</Text>
          </View>
          <TextInput
            style={styles.input}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Ask something about food or events..."
          />
          <TouchableOpacity style={styles.button} onPress={handleAskQuestion}>
            <Text style={styles.buttonText}>Ask</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <View style={styles.footer} />
    </ImageBackground>
  );
}
// orange: #F9C194 LightPink: #EFD1DF Torquise: #8EDAD9 yellow: #F7ECD1 DarkPink: #F598B6
const styles = StyleSheet.create({
  header: {
    fontSize: 50,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white',
    shadowOpacity: 0.3,
    marginTop: 70,
  },
  input: {
    height: 50,
    padding: 10,
    margin: 20,
    borderRadius: 15,
    color: 'black',
    backgroundColor: 'white',
  },
  button: {
    backgroundColor: '#F598B6',
    borderColor:'white',
    borderWidth: 2,
    width: 150,
    marginLeft:120,
    padding: 15,
    margin: 20,
    borderRadius: 20,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 16,
  },
  bobbleChat: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    margin: 20,
    shadowColor: 'grey',
    shadowOpacity: 0.4,
    width: 350,
    opacity: 0.8,
    minHeight: 200,
  },
  footer: {
    alignItems: 'center',
    backgroundColor: 'white',
    position: 'absolute',
    bottom: -26,
    width: '100%',
    height: 62,
    borderRadius: 26,
  },
  image: {
    flex: 1,
    width: width,
    height: height,
  },
});
