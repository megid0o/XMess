import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ChatItem from '../components/ChatItem';

const demoChats = [
  {
    id: '1',
    name: 'John Doe',
    lastMessage: 'Hello there! How are you doing?',
    lastMessageTime: '10:30 AM',
    unreadCount: 2
  },
  {
    id: '2', 
    name: 'Jane Smith',
    lastMessage: 'Meeting tomorrow at 3 PM',
    lastMessageTime: '9:15 AM',
    unreadCount: 0
  },
  {
    id: '3',
    name: 'Mike Johnson',
    lastMessage: 'Did you see the new features?',
    lastMessageTime: 'Yesterday',
    unreadCount: 1
  },
  {
    id: '4',
    name: 'Sarah Wilson',
    lastMessage: 'Thanks for your help!',
    lastMessageTime: '12/11/2024',
    unreadCount: 0
  },
];

export default function HomeScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [chats, setChats] = useState(demoChats);

  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Chats</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Contacts')}>
          <Ionicons name="person-add-outline" size={24} color="#1DA1F2" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search chats..."
          placeholderTextColor="#666"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {filteredChats.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="chatbubbles-outline" size={80} color="#333" />
          <Text style={styles.emptyTitle}>No chats found</Text>
          <Text style={styles.emptySubtitle}>
            {searchQuery ? 'Try a different search' : 'Start a conversation by adding contacts'}
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredChats}
          renderItem={({ item }) => (
            <ChatItem
              chat={item}
              onPress={() => navigation.navigate('Chat', { 
                chatId: item.id,
                chatName: item.name 
              })}
            />
          )}
          keyExtractor={item => item.id}
          style={styles.chatList}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C1C1E',
    margin: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    height: 44,
    color: '#FFFFFF',
    fontSize: 16,
  },
  chatList: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 8,
  },
  emptySubtitle: {
    color: '#666666',
    fontSize: 16,
    textAlign: 'center',
  },
});