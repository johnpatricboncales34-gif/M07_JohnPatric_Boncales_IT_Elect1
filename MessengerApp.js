import React, { useState, useRef } from 'react';
import {
  SafeAreaView,
  View,
  TextInput,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';

// Use require() for local assets
const userProfile = require('./image/IMG_20250213_154854_479.webp');
const otherProfile = require('./image/IMG20210626124002.jpg');

const MyFlatList = ({ messages }) => {
  return (
    <FlatList
      data={messages}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View
          style={[
            styles.messageRow,
            item.isUser ? styles.userRow : styles.otherRow,
          ]}
        >
          {/* Show profile picture on left for others */}
          {!item.isUser && (
            <Image source={otherProfile} style={styles.messageImage} />
          )}

          {/* Message bubble */}
          <View
            style={[
              styles.messageBubble,
              item.isUser ? styles.userBubble : styles.otherBubble,
            ]}
          >
            <Text style={styles.messageText}>{item.text}</Text>
          </View>

          {/* Show profile picture on right for user */}
          {item.isUser && (
            <Image source={userProfile} style={styles.messageImage} />
          )}
        </View>
      )}
      inverted
      contentContainerStyle={{ flexGrow: 1, justifyContent: 'flex-end' }}
    />
  );
};

function MessengerApp() {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const nextId = useRef(1);

  const sendMessage = () => {
    if (inputText.trim() === '') return;

    const newMessage = {
      id: nextId.current,
      text: inputText.trim(),
      isUser: true, // Mark as user message
    };
    nextId.current += 1;

    setMessages((prevMessages) => [newMessage, ...prevMessages]);
    setInputText('');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER with other profile picture */}
      <View style={styles.header}>
        <Image source={otherProfile} style={styles.profileImage} />
        <Text style={styles.text}>Jay-Mhar</Text>
      </View>

      {/* Messages + Input */}
      <KeyboardAvoidingView
        style={styles.innerContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={90}
      >
        <MyFlatList messages={messages} />

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Type a message"
            value={inputText}
            onChangeText={setInputText}
            multiline
          />
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Text style={styles.sendButtonText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  // HEADER
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#f9f9f9',
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  // MESSAGE LIST
  innerContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginVertical: 5,
    marginHorizontal: 10,
  },
  userRow: {
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
  },
  otherRow: {
    justifyContent: 'flex-start',
    alignSelf: 'flex-start',
  },
  messageBubble: {
    padding: 10,
    borderRadius: 12,
    maxWidth: '70%',
  },
  userBubble: {
    backgroundColor: '#0078fe',
    marginLeft: 10,
  },
  otherBubble: {
    backgroundColor: '#e5e5ea',
    marginRight: 8,
  },
  messageText: {
    color: '#000',
    fontSize: 16,
  },
  messageImage: {
    width: 35,
    height: 35,
    borderRadius: 18,
  },

  // INPUT AREA
  inputContainer: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#f9f9f9',
  },
  textInput: {
    flex: 1,
    maxHeight: 100,
    paddingBottom: 5,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#fff',
    borderRadius: 20,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  sendButton: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0078fe',
    borderRadius: 20,
    paddingHorizontal: 16,
    marginLeft: 8,
  },
  sendButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default MessengerApp;
