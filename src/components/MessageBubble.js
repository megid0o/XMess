import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAuth } from '../hooks/useAuth';

export default function MessageBubble({ message }) {
  const { user } = useAuth();
  const isMyMessage = message.senderId === user?.uid;

  return (
    <View style={[
      styles.container,
      isMyMessage ? styles.myMessage : styles.theirMessage
    ]}>
      <View style={[
        styles.bubble,
        isMyMessage ? styles.myBubble : styles.theirBubble
      ]}>
        <Text style={[
          styles.messageText,
          isMyMessage ? styles.myMessageText : styles.theirMessageText
        ]}>
          {message.text}
        </Text>
        <Text style={[
          styles.time,
          isMyMessage ? styles.myTime : styles.theirTime
        ]}>
          {message.timestamp || 'Now'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 4,
    paddingHorizontal: 16,
  },
  myMessage: {
    alignItems: 'flex-end',
  },
  theirMessage: {
    alignItems: 'flex-start',
  },
  bubble: {
    maxWidth: '70%',
    padding: 12,
    borderRadius: 18,
  },
  myBubble: {
    backgroundColor: '#1DA1F2',
    borderBottomRightRadius: 4,
  },
  theirBubble: {
    backgroundColor: '#333333',
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 20,
  },
  myMessageText: {
    color: '#FFFFFF',
  },
  theirMessageText: {
    color: '#FFFFFF',
  },
  time: {
    fontSize: 10,
    marginTop: 4,
    opacity: 0.7,
  },
  myTime: {
    color: '#E1E8ED',
    textAlign: 'right',
  },
  theirTime: {
    color: '#8899A6',
  },
});