import React, { useState, useRef, useEffect } from 'react';
import { View, FlatList, TextInput, TouchableOpacity, Text, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import MessageItem from '../components/MessageItem';
import styles from '../styles/ChatStyles';

const OLLAMA_URL = 'http://localhost:11434/v1/responses';

export default function ChatScreen() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const flatRef = useRef(null);

  useEffect(() => {
    // Welcome message from AI
    const welcome = { id: Date.now().toString(), text: 'Hi — I am Ghosty. Ask me anything.', sender: 'ai' };
    setMessages([welcome]);
  }, []);

  const scrollToEnd = () => {
    if (flatRef.current) {
      flatRef.current.scrollToEnd({ animated: true });
    }
  };

  const sendMessage = async () => {
    if (!text.trim()) return;
    setError(null);
    const userMessage = { id: Date.now().toString(), text: text.trim(), sender: 'user' };
    setMessages((m) => [...m, userMessage]);
    setText('');
    setLoading(true);

    try {
      const resp = await fetch(OLLAMA_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userMessage.text })
      });

      if (!resp.ok) {
        const errorBody = await resp.text();
        throw new Error(`Server returned ${resp.status}: ${errorBody}`);
      }

      const data = await resp.json();

      // Try to extract a sensible text response from common shapes
      const aiText = data?.text || data?.output || (Array.isArray(data) && data[0]?.text) || JSON.stringify(data);

      const aiMessage = { id: (Date.now() + 1).toString(), text: aiText, sender: 'ai' };
      setMessages((m) => [...m, aiMessage]);
      setTimeout(scrollToEnd, 50);
    } catch (err) {
      console.warn('Send message error', err);
      setError(err.message || 'Failed to reach server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container} keyboardVerticalOffset={90}>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <FlatList
        ref={flatRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MessageItem item={item} />}
        contentContainerStyle={styles.list}
        onContentSizeChange={() => flatRef.current?.scrollToEnd({ animated: true })}
      />

      <View style={styles.inputBar}>
        <TextInput
          style={styles.textInput}
          value={text}
          onChangeText={setText}
          placeholder="Type a message"
          multiline
        />

        <TouchableOpacity onPress={sendMessage} style={styles.sendButton} disabled={loading} accessibilityLabel="Send message">
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.sendButtonText}>Send</Text>}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
