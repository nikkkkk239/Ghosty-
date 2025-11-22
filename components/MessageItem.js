import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/ChatStyles';

export default function MessageItem({ item }) {
  const isUser = item.sender === 'user';
  return (
    <View style={[styles.messageRow, isUser ? styles.userRow : styles.aiRow]}>
      <View style={[styles.bubble, isUser ? styles.userBubble : styles.aiBubble]}>
        <Text style={[styles.messageText, isUser ? styles.userText : styles.aiText]}>{item.text}</Text>
      </View>
    </View>
  );
}
