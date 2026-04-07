import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import UserCard from './UserCard';

interface User {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
}

const USERS: User[] = [
  {
    id: '1',
    name: 'Marcelo Nóbrega',
    role: 'Desenvolvedor de Software',
    avatarUrl: 'https://avatars.githubusercontent.com/u/169018395?v=4',
  },
  {
    id: '2',
    name: 'Gabriel Chaves',
    role: 'Engenheiro de Software',
    avatarUrl: 'https://avatars.githubusercontent.com/u/118323139?s=130&v=4',
  },
  {
    id: '3',
    name: 'Pedro Queiroga',
    role: 'Desenvolvedor Mobile',
    avatarUrl: 'https://avatars.githubusercontent.com/u/90732961?s=130&v=4',
  },
  {
    id: '4',
    name: 'Neymar Júnior',
    role: 'Futebolista',
    avatarUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqgucNaWMtVt_NB5N3XSZF7UPFnz8TmtSuvQ&s',
  },
  {
    id: '5',
    name: 'Zeca Crispim',
    role: 'Humorista',
    avatarUrl: 'https://i.pinimg.com/736x/84/1b/98/841b98023d6f2ce0883a10cbbddc5f45.jpg',
  },
];

export default function UserListScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#4F46E5" />

      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Ionicons name="people" size={26} color="#FFFFFF" />
          <Text style={styles.headerTitle}>Usuários</Text>
        </View>
        <Text style={styles.headerSubtitle}>
          {USERS.length} pessoas cadastradas
        </Text>
      </View>

      <FlatList
        data={USERS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <UserCard
            name={item.name}
            role={item.role}
            avatarUrl={item.avatarUrl}
          />
        )}
        ListFooterComponent={<View style={{ height: 24 }} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },

  header: {
    backgroundColor: '#4F46E5',
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 0) + 16 : 16,
    paddingBottom: 24,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    ...Platform.select({
      android: { elevation: 10 },
    }),
  },

  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    marginLeft: 10,
    letterSpacing: 0.5,
  },

  headerSubtitle: {
    fontSize: 14,
    color: '#C7D2FE',
    marginTop: 4,
    marginLeft: 36,
  },

  listContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
});
