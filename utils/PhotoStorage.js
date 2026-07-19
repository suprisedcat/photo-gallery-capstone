// PhotoStorage Utility - Adapted from Activity 06 StorageService pattern
// Handles AsyncStorage operations for photos and albums

import AsyncStorage from '@react-native-async-storage/async-storage';

// Storage keys
const PHOTOS_KEY = '@photo_gallery_photos';
const ALBUMS_KEY = '@photo_gallery_albums';

/**
 * PhotoStorage Class
 * Wrapper around AsyncStorage for photo and album data persistence
 *
 * Pre-Built Features (70%):
 * - Basic storage structure
 * - Error handling pattern
 * - JSON serialization
 *
 * Student Tasks (30%):
 * - Complete savePhotos method
 * - Complete saveAlbums method
 * - Test persistence works
 */

class PhotoStorage {
  // ==================================================================
  // PHOTOS OPERATIONS
  // ==================================================================

  /**
   * Load photos from AsyncStorage
   * @returns {Promise<Array>} Array of photo objects or empty array
   */
  static async loadPhotos() {
    try {
      const jsonValue = await AsyncStorage.getItem(PHOTOS_KEY);
      return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (error) {
      console.error('Error loading photos:', error);
      throw error;
    }
  }

  /**
   * Save photos to AsyncStorage
   * @param {Array} photos - Array of photo objects to save
   * @returns {Promise<void>}
   *
   * TODO: Implement this method (Activity 06 pattern)
   * HINT: Convert photos to JSON string and save with AsyncStorage.setItem
   */

  static async savePhotos(photos) {
    try {
      // TODO: Implement save logic
      // 1. Convert photos array to JSON string using JSON.stringify
      // 2. Save to AsyncStorage using AsyncStorage.setItem(PHOTOS_KEY, jsonValue)
      const jsonValue = JSON.stringify(photos);
      await AsyncStorage.setItem(PHOTOS_KEY, jsonValue);
    } catch (error) {
      console.error('Error saving photos:', error);
      throw error;
    }
  }

  // ==================================================================
  // ALBUMS OPERATIONS
  // ==================================================================

  /**
   * Load albums from AsyncStorage
   * @returns {Promise<Array>} Array of album objects or empty array
   */
  static async loadAlbums() {
    try {
      const jsonValue = await AsyncStorage.getItem(ALBUMS_KEY);
      return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (error) {
      console.error('Error loading albums:', error);
      throw error;
    }
  }

  /**
   * Save albums to AsyncStorage
   * @param {Array} albums - Array of album objects to save
   * @returns {Promise<void>}
   *
   * TODO: Implement this method (Activity 06 pattern)
   * HINT: Same pattern as savePhotos but with ALBUMS_KEY
   */
  static async saveAlbums(albums) {
    try {
      // TODO: Implement save logic
      // Same pattern as savePhotos above
      const jsonValue = JSON.stringify(albums);
      await AsyncStorage.setItem(ALBUMS_KEY, jsonValue);
    } catch (error) {
      console.error('Error saving albums:', error);
      throw error;
    }
  }

  // ==================================================================
  // UTILITY OPERATIONS (Pre-built)
  // ==================================================================

  /**
   * Clear all stored data (use for testing/debugging)
   * @returns {Promise<void>}
   */
  static async clearAll() {
    try {
      await AsyncStorage.multiRemove([PHOTOS_KEY, ALBUMS_KEY]);
    } catch (error) {
      console.error('Error clearing storage:', error);
      throw error;
    }
  }

  /**
   * Get storage statistics
   * @returns {Promise<Object>} Stats object with photo and album counts
   */
  static async getStats() {
    try {
      const photos = await this.loadPhotos();
      const albums = await this.loadAlbums();
      return {
        photoCount: photos.length,
        albumCount: albums.length,
      };
    } catch (error) {
      console.error('Error getting stats:', error);
      return { photoCount: 0, albumCount: 0 };
    }
  }
}

export default PhotoStorage;
