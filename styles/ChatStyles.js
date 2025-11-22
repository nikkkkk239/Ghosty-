import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7fb',
  },
  list: {
    paddingHorizontal: 12,
    paddingTop: 12,
  },
  messageRow: {
    marginVertical: 6,
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  userRow: {
    justifyContent: 'flex-end',
  },
  aiRow: {
    justifyContent: 'flex-start',
  },
  bubble: {
    maxWidth: width * 0.8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 14,
  },
  userBubble: {
    backgroundColor: '#1f7fff',
    borderBottomRightRadius: 4,
  },
  aiBubble: {
    backgroundColor: '#e6e9f2',
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 20,
  },
  userText: {
    color: '#fff'
  },
  aiText: {
    color: '#1a1a1a'
  },
  inputBar: {
    flexDirection: 'row',
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#e6e6e6',
    backgroundColor: '#fff'
  },
  textInput: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    marginRight: 8,
    backgroundColor: '#fff'
  },
  sendButton: {
    backgroundColor: '#1f7fff',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center'
  },
  sendButtonText: {
    color: '#fff',
    fontWeight: '600'
  },
  errorText: {
    color: '#b00020',
    paddingHorizontal: 12,
    paddingBottom: 6,
  }
});
