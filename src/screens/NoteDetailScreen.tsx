import React, { useEffect } from 'react';
import { View, Text, Button, Alert, BackHandler } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CommonActions, useFocusEffect } from '@react-navigation/native';

export default function NoteDetailScreen({ route, navigation }: any) {
  const { note } = route.params;

  // Disable Android hardware back button
  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        // Return true to prevent default back action
        return true;
      };

      BackHandler.addEventListener('hardwareBackPress', onBackPress);

      return () => BackHandler.removeEventListener('hardwareBackPress', onBackPress);
    }, [])
  );

  // Disable swipe back gesture & header back button
  useEffect(() => {
    navigation.setOptions({
      gestureEnabled: false,
      headerLeft: () => null,
    });
  }, [navigation]);

  const deleteNote = async () => {
    Alert.alert(
      'Confirm Delete',
      'Are you sure you want to delete this note?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const notes = JSON.parse(await AsyncStorage.getItem('@notes')) || [];
              const updated = notes.filter((n: any) => n.id !== note.id);
              await AsyncStorage.setItem('@notes', JSON.stringify(updated));
              navigation.dispatch(
                CommonActions.reset({
                  index: 0,
                  routes: [{ name: 'ListScreen' }],
                })
              );
            } catch (error) {
              console.error('Error deleting note:', error);
              Alert.alert('Error', 'Failed to delete the note. Please try again.');
            }
          },
        },
      ]
    );
  };

  const editNote = () => {
    navigation.navigate('AddNote', { editNote: note });
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 10 }}>{note.title}</Text>
      <Text style={{ marginBottom: 20 }}>{note.description}</Text>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Button title="Edit" onPress={editNote} />
        <Button title="Delete" color="red" onPress={deleteNote} />
      </View>
    </View>
  );
}
