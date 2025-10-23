import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import { getUser, getData, storeData } from '../utils/storage'; // 👈 adjust the path if needed

interface Note {
  id: number;
  title: string;
  description: string;
  username: string;
}

export default function AddNoteScreen({ navigation, route }: any) {
  const editNote: Note | undefined = route.params?.editNote;
  const [title, setTitle] = useState(editNote ? editNote.title : '');
  const [desc, setDesc] = useState(editNote ? editNote.description : '');

  const saveNote = async () => {
    try {
      // ✅ Get stored user & notes using helper functions
      const logged = await getUser();
      const notes: Note[] = (await getData<Note[]>('@notes')) || [];

      // Optional: block saving if no logged-in user
      if (!logged) {
        Alert.alert('Error', 'No logged-in user found.');
        return;
      }

      if (!title.trim() || !desc.trim()) {
        Alert.alert('Error', 'Please fill all fields');
        return;
      }

      let updatedNotes: Note[];

      if (editNote) {
        // ✅ Edit existing note
        updatedNotes = notes.map(n =>
          n.id === editNote.id ? { ...n, title, description: desc } : n
        );
      } else {
        // ✅ Add new note
        const newNote: Note = {
          id: Date.now(),
          title,
          description: desc,
          username: logged.username,
        };
        updatedNotes = [...notes, newNote];
      }

      // ✅ Save updated notes back to storage
      await storeData('@notes', updatedNotes);
      navigation.goBack();
    } catch (error) {
      console.error('Error saving note:', error);
      Alert.alert('Error', 'Failed to save note. Please try again.');
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />
      <TextInput
        placeholder="Description"
        value={desc}
        onChangeText={setDesc}
        multiline
        style={{
          borderWidth: 1,
          marginBottom: 10,
          padding: 8,
          height: 150,
          textAlignVertical: 'top',
        }}
      />
      <Button title="Save" onPress={saveNote} />
    </View>
  );
}
