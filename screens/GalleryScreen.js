// Project 02: Photo Gallery - Gallery Screen
// Combines patterns from Activities 01-03 and 06

import { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert, Platform } from 'react-native';
import PhotoCard from '../components/PhotoCard';
import PhotoStorage from '../utils/PhotoStorage';

// Cross-platform alert utility (works on web, iOS, and Android)
const showAlert = (title, message, buttons = [{ text: 'OK' }]) => {
  if (Platform.OS === 'web') {
    const result = window.confirm(`${title}\n\n${message}`);
    const okButton = buttons.find(b => b.text === 'OK' || b.style !== 'cancel');
    const cancelButton = buttons.find(b => b.style === 'cancel');
    if (result && okButton?.onPress) okButton.onPress();
    if (!result && cancelButton?.onPress) cancelButton.onPress();
  } else {
    Alert.alert(title, message, buttons);
  }
};

export default function GalleryScreen({ navigation, route }) {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  // ==================================================================
  // TODO #1: Load Photos on Mount (from Activity 06 pattern)
  // ==================================================================
  // LEARNING GOAL: Load saved photos from AsyncStorage when screen mounts
  //
  // REQUIREMENTS:
  // 1. Call loadPhotos() inside useEffect
  // 2. Implement loadPhotos() to fetch from PhotoStorage
  // 3. Handle loading state properly
  //
  // HINTS:
  // - Use PhotoStorage.loadPhotos() utility
  // - Set loading to false in finally block
  // - Check Activity 06 NotesScreen for the pattern
  //
  useEffect(() => {
    // TODO: Call loadPhotos() here
    loadPhotos();
  }, []);

  const loadPhotos = async () => {
    // TODO: Implement load logic
    // HINT: Similar to Activity 06's loadNotes()
    try {
      setLoading(true);
      const savedPhotos = await PhotoStorage.loadPhotos();
      if (savedPhotos) {
        setPhotos(savedPhotos);
      }
    } catch (error) {
      console.error('Error loading photos:', error);
      showAlert('Error', 'Failed to load photos');
    } finally {
      setLoading(false);
    }
  };

  // ==================================================================
  // TODO #2: Receive New Photo from Camera Screen (Activity 05 pattern)
  // ==================================================================
  // LEARNING GOAL: Receive navigation parameters and update state
  //
  // REQUIREMENTS:
  // 1. Check if route.params?.newPhoto exists
  // 2. Create photo object with id, uri, date
  // 3. Add to photos array and save to storage
  // 4. Clear the route param to prevent duplicate additions
  //
  // HINTS:
  // - Use useEffect with [route.params?.newPhoto] dependency
  // - Use PhotoStorage.savePhotos() to persist
  // - Check Activity 05's parameter passing pattern
  //
  useEffect(() => {
    if (route.params?.newPhoto) {
      // TODO: Add the new photo to the photos array
      const newPhoto = {
        id: Date.now().toString(),
        uri: route.params.newPhoto,
        date: new Date().toLocaleDateString(),
        caption: route.params.caption || '',
      };

      const updatedPhotos = [...photos, newPhoto];
      setPhotos(updatedPhotos);
      PhotoStorage.savePhotos(updatedPhotos);

      // Clear the param to prevent duplicate additions
      navigation.setParams({ newPhoto: null });
    }
  }, [route.params?.newPhoto]);

  // Navigate to photo detail
  const viewPhotoDetail = (photo) => {
    // TODO #3: Navigate to Detail screen with photo data
    // HINT: Use navigation.navigate('Detail', { photo })
    navigation.navigate('Detail', { photo });
  };

  // Delete photo function
  const deletePhoto = async (photoId) => {
    // TODO: Implement delete with confirmation
    // HINT: Use Activity 06's deleteNote pattern
    showAlert(
      'Delete Photo',
      'Are you sure you want to delete this photo?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const updatedPhotos = photos.filter(p => p.id !== photoId);
            setPhotos(updatedPhotos);
            await PhotoStorage.savePhotos(updatedPhotos);
          }
        }
      ]
    );
  };

  // Empty state component
  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyEmoji}>📷</Text>
      <Text style={styles.emptyText}>No photos yet</Text>
      <Text style={styles.emptySubtext}>Tap the Camera tab to add your first photo!</Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading photos...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Gallery</Text>
        <Text style={styles.photoCount}>
          {photos.length} {photos.length === 1 ? 'photo' : 'photos'}
        </Text>
      </View>

      <FlatList
        data={photos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PhotoCard
            photo={item}
            onPress={() => viewPhotoDetail(item)}
            onDelete={() => deletePhoto(item.id)}
          />
        )}
        numColumns={2}
        contentContainerStyle={photos.length === 0 ? styles.emptyList : styles.gridContent}
        ListEmptyComponent={renderEmptyState}
        columnWrapperStyle={photos.length > 0 ? styles.row : null}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
  },
  header: {
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  photoCount: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
  gridContent: {
    padding: 8,
  },
  row: {
    justifyContent: 'space-between',
  },
  emptyList: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
});
