import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ContactItem({ contact, onPress, showAddButton = false }) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {contact.name ? contact.name.charAt(0).toUpperCase() : 'U'}
        </Text>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>
          {contact.name || 'Unknown User'}
        </Text>
        <Text style={styles.email} numberOfLines={1}>
          {contact.email || 'No email'}
        </Text>
      </View>
      
      {showAddButton ? (
        <TouchableOpacity style={styles.addButton}>
          <Ionicons name="person-add-outline" size={20} color="#1DA1F2" />
        </TouchableOpacity>
      ) : (
        <Ionicons name="chevron-forward" size={20} color="#666666" />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#000000',
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#1DA1F2',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  email: {
    color: '#888888',
    fontSize: 14,
  },
  addButton: {
    padding: 8,
  },
});