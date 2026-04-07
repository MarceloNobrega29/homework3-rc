import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface UserCardProps {
  name: string;
  role: string;
  avatarUrl: string;
}

export default function UserCard({ name, role, avatarUrl }: UserCardProps) {
  const [isOnline, setIsOnline] = useState(false);

  return (
    <View style={styles.card}>
      <View
        style={[
          styles.avatarWrapper,
          { borderColor: isOnline ? '#34D399' : '#F87171' },
        ]}
      >
        <Image source={{ uri: avatarUrl }} style={styles.avatar} />
      </View>

      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{name}</Text>
          <Ionicons
            name="checkmark-circle"
            size={16}
            color="#6366F1"
            style={styles.verifiedIcon}
          />
        </View>

        <Text style={styles.role}>{role}</Text>

        <View style={styles.statusRow}>
          <View
            style={[
              styles.statusDot,
              { backgroundColor: isOnline ? '#34D399' : '#F87171' },
            ]}
          />
          <Text
            style={[
              styles.statusText,
              { color: isOnline ? '#059669' : '#DC2626' },
            ]}
          >
            {isOnline ? 'Online' : 'Offline'}
          </Text>
        </View>
      </View>

      <TouchableOpacity
        onPress={() => setIsOnline((prev) => !prev)}
        activeOpacity={0.7}
        style={[
          styles.toggleButton,
          {
            backgroundColor: isOnline ? '#FEE2E2' : '#D1FAE5',
          },
        ]}
      >
        <Ionicons
          name={isOnline ? 'power' : 'power'}
          size={16}
          color={isOnline ? '#DC2626' : '#059669'}
        />
        <Text
          style={[
            styles.toggleText,
            { color: isOnline ? '#DC2626' : '#059669' },
          ]}
        >
          {isOnline ? 'Desligar' : 'Ligar'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    ...Platform.select({
      android: { elevation: 5 },
    }),
  },

  avatarWrapper: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2.5,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },

  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
  },

  info: {
    flex: 1,
    justifyContent: 'center',
    marginLeft: 14,
  },

  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
  },

  verifiedIcon: {
    marginLeft: 4,
  },

  role: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },

  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },

  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },

  toggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginLeft: 8,
  },

  toggleText: {
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 4,
  },
});
