// Project 02: Photo Gallery - Albums Screen
// Your independent work - combine patterns from Activities 02, 03, and 06

import { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import ActionButton from '../components/ActionButton';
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

export default function AlbumsScreen({ navigation }) {
  const [albums, setAlbums] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAlbumName, setNewAlbumName] = useState('');
  const [loading, setLoading] = useState(true);

  // ==================================================================
  // TODO #1: Load Albums on Mount (Activity 06 pattern)
  // ==================================================================
  // LEARNING GOAL: Load saved albums from AsyncStorage
  //
  // YOUR TASK:
  // 1. Create loadAlbums() function using Activity 06 pattern
  // 2. Call it in useEffect on mount
  // 3. Handle loading state
  //
  // HINTS:
  // - Use PhotoStorage.loadAlbums()
  // - Similar to GalleryScreen's loadPhotos
  //
  useEffect(() => {
    loadAlbums();
  }, []);

  const loadAlbums = async () => {
    // TODO: Implement load logic
    try {
      setLoading(true);
      const savedAlbums = await PhotoStorage.loadAlbums();
      if (savedAlbums) {
        setAlbums(savedAlbums);
      }
    } catch (error) {
      console.error('Error loading albums:', error);
      showAlert('Error', 'Failed to load albums');
    } finally {
      setLoading(false);
    }
  };

  // ==================================================================
  // TODO #2: Create New Album (Activities 02 & 03 patterns)
  // ==================================================================
  // LEARNING GOAL: Add new item to list and persist to storage
  //
  // YOUR TASK:
  // 1. Validate album name is not empty
  // 2. Create album object: { id, name, photoCount, coverPhoto }
  // 3. Add to albums array
  // 4. Save to storage
  // 5. Clear form and hide it
  //
  // HINTS:
  // - Use Activity 03's addEntry pattern
  // - Use Activity 06's save pattern
  // - Album structure: { id: Date.now().toString(), name, photoCount: 0, coverPhoto: null }
  //
  const createAlbum = async () => {
    // TODO: Implement create album logic
    if (!newAlbumName.trim()) {
      showAlert('Empty Name', 'Please enter an album name');
      return;
    }

    const newAlbum = {
      id: Date.now().toString(),
      name: newAlbumName.trim(),
      photoCount: 0,
      coverPhoto: null,
      createdAt: Date.now(),
    };

    const updatedAlbums = [...albums, newAlbum];
    setAlbums(updatedAlbums);
    await PhotoStorage.saveAlbums(updatedAlbums);

    setNewAlbumName('');
    setShowAddForm(false);
  };

  // ==================================================================
  // TODO #3: Delete Album (Activity 06 pattern)
  // ==================================================================
  // LEARNING GOAL: Remove item and update storage
  //
  // YOUR TASK:
  // 1. Show confirmation alert
  // 2. Filter out the album from array
  // 3. Update state and save to storage
  //
  // HINTS:
  // - Use Activity 06's deleteNote pattern
  // - Use Alert.alert with buttons array
  //
  const deleteAlbum = async (albumId) => {
    // TODO: Implement delete logic
    showAlert(
      'Delete Album',
      'Are you sure you want to delete this album?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const updatedAlbums = albums.filter(a => a.id !== albumId);
            setAlbums(updatedAlbums);
            await PhotoStorage.saveAlbums(updatedAlbums);
          }
        }
      ]
    );
  };

  // Render album item
  const renderAlbumItem = ({ item }) => (
    <TouchableOpacity style={styles.albumCard}>
      <View style={styles.albumIcon}>
        <Text style={styles.albumIconText}>📁</Text>
      </View>
      <View style={styles.albumInfo}>
        <Text style={styles.albumName}>{item.name}</Text>
        <Text style={styles.albumCount}>
          {item.photoCount} {item.photoCount === 1 ? 'photo' : 'photos'}
        </Text>
      </View>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => deleteAlbum(item.id)}
      >
        <Text style={styles.deleteButtonText}>🗑️</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  // Empty state
  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyEmoji}>📁</Text>
      <Text style={styles.emptyText}>No albums yet</Text>
      <Text style={styles.emptySubtext}>Create your first album to organize photos</Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading albums...</Text>
      </View>
    );
  }

  // Add album form
  if (showAddForm) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Create Album</Text>
        </View>
        <View style={styles.formContainer}>
          <Text style={styles.label}>Album Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter album name"
            value={newAlbumName}
            onChangeText={setNewAlbumName}
            maxLength={50}
            autoFocus
          />
          <View style={styles.formButtons}>
            <ActionButton
              title="Cancel"
              onPress={() => {
                setShowAddForm(false);
                setNewAlbumName('');
              }}
              variant="secondary"
            />
            <ActionButton
              title="Create"
              onPress={createAlbum}
            />
          </View>
        </View>
      </View>
    );
  }

  // Main albums list
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Albums</Text>
        <Text style={styles.albumsCount}>
          {albums.length} {albums.length === 1 ? 'album' : 'albums'}
        </Text>
      </View>

      <FlatList
        data={albums}
        keyExtractor={(item) => item.id}
        renderItem={renderAlbumItem}
        contentContainerStyle={albums.length === 0 ? styles.emptyList : styles.listContent}
        ListEmptyComponent={renderEmptyState}
      />

      <View style={styles.footer}>
        <ActionButton
          title="+ Create Album"
          onPress={() => setShowAddForm(true)}
        />
      </View>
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
  albumsCount: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  albumCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  albumIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  albumIconText: {
    fontSize: 28,
  },
  albumInfo: {
    flex: 1,
    marginLeft: 16,
  },
  albumName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  albumCount: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
  deleteButton: {
    padding: 8,
  },
  deleteButtonText: {
    fontSize: 24,
  },
  emptyList: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingTop: 100,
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
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  formContainer: {
    padding: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 16,
    marginBottom: 20,
  },
  formButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
});
