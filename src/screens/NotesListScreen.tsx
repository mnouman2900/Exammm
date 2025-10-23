import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Button,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { getUser, getData, storeData, removeData } from '../utils/storage'; // ✅ use your helpers

interface Note {
  id: number;
  title: string;
  description: string;
  username: string;
}

export default function NotesListScreen({ navigation }: any) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [user, setUser] = useState<{ username: string } | null>(null);

  const loadNotes = async () => {
    const logged = await getUser();
    const allNotes = (await getData<Note[]>('@notes')) || [];
    if (logged) {
      setUser(logged);
      setNotes(allNotes.filter(n => n.username === logged.username));
    } else {
      setUser(null);
      setNotes([]);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadNotes);
    return unsubscribe;
  }, [navigation]);

  const deleteNote = async (id: number) => {
    Alert.alert('Delete Note', 'Are you sure you want to delete this note?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const allNotes = (await getData<Note[]>('@notes')) || [];
          const updated = allNotes.filter(n => n.id !== id);
          await storeData('@notes', updated);
          loadNotes();
        },
      },
    ]);
  };

  const logout = async () => {
    Alert.alert('Logout', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await removeData('@loggedUser');
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }], // 👈 go back to login screen
          });
        },
      },
    ]);
  };

  const renderNote = ({ item }: { item: Note }) => (
    <TouchableOpacity
      style={styles.noteCard}
      onPress={() => navigation.navigate('NoteDetail', { note: item })}
    >
      <Text style={styles.noteTitle}>{item.title}</Text>
      <Text style={styles.noteDesc}>
        {item.description.length > 60
          ? item.description.slice(0, 60) + '...'
          : item.description}
      </Text>

      <View style={styles.noteActions}>
        <TouchableOpacity
          style={[styles.actionBtn, { backgroundColor: '#4CAF50' }]}
          onPress={() => navigation.navigate('AddNote', { editNote: item })}
        >
          <Text style={styles.actionText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionBtn, { backgroundColor: '#F44336' }]}
          onPress={() => deleteNote(item.id)}
        >
          <Text style={styles.actionText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>
          Welcome, {user?.username ?? 'Guest'}
        </Text>
        <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {notes.length === 0 ? (
        <Text style={styles.emptyText}>No notes yet. Add your first one!</Text>
      ) : (
        <FlatList
          data={notes}
          keyExtractor={item => item.id.toString()}
          renderItem={renderNote}
          contentContainerStyle={{ paddingBottom: 80 }}
        />
      )}

      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => navigation.navigate('AddNote')}
      >
        <Text style={styles.addBtnText}>+ Add Note</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  welcomeText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  logoutBtn: {
    backgroundColor: '#E74C3C',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  logoutText: {
    color: '#fff',
    fontWeight: '600',
  },
  noteCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  noteTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2C3E50',
  },
  noteDesc: {
    marginVertical: 6,
    color: '#555',
  },
  noteActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  actionBtn: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  actionText: {
    color: '#fff',
    fontWeight: '600',
  },
  addBtn: {
    backgroundColor: '#3498DB',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
    width: '90%',
  },
  addBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  emptyText: {
    textAlign: 'center',
    color: '#777',
    marginTop: 50,
    fontSize: 16,
  },
});
