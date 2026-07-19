// Project 02: Photo Gallery - Detail Screen
// Shows full-screen photo with details

import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import ActionButton from '../components/ActionButton';

export default function DetailScreen({ navigation, route }) {
  const { photo } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: photo.uri }} style={styles.image} />

      <View style={styles.detailsContainer}>
        {photo.caption && (
          <View style={styles.section}>
            <Text style={styles.label}>Caption</Text>
            <Text style={styles.caption}>{photo.caption}</Text>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.label}>Date Added</Text>
          <Text style={styles.date}>{photo.date}</Text>
        </View>

        <View style={styles.buttonContainer}>
          <ActionButton
            title="← Back to Gallery"
            onPress={() => navigation.goBack()}
            variant="secondary"
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  image: {
    width: '100%',
    height: 400,
    resizeMode: 'contain',
  },
  detailsContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -20,
    padding: 20,
    minHeight: 300,
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#999',
    textTransform: 'uppercase',
    marginBottom: 8,
    letterSpacing: 1,
  },
  caption: {
    fontSize: 18,
    color: '#333',
    lineHeight: 26,
  },
  date: {
    fontSize: 16,
    color: '#666',
  },
  buttonContainer: {
    marginTop: 20,
  },
});
