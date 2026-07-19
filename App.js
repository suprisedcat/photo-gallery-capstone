// Project 02: Photo Gallery
// Combines Activities 01-06 with React Navigation

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

// Import screens
import GalleryScreen from './screens/GalleryScreen';
import CameraScreen from './screens/CameraScreen';
import AlbumsScreen from './screens/AlbumsScreen';
import DetailScreen from './screens/DetailScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// ==================================================================
// Gallery Stack Navigator - Contains Gallery and Detail screens
// ==================================================================
// LEARNING GOAL: Understand nested navigation (Activity 05)
//
// Stack navigation allows pushing new screens on top of existing ones
// This is used for drilling into details while maintaining navigation history
//
function GalleryStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#007AFF',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="GalleryList"
        component={GalleryScreen}
        options={{ title: 'Photo Gallery' }}
      />
      {/* TODO: Add DetailScreen to stack navigator
       * REQUIREMENTS:
       * 1. Add Stack.Screen with name="Detail"
       * 2. Set component={DetailScreen}
       * 3. Add options={{ title: 'Photo Details' }}
       *
       * HINT: Check Activity 05's Stack Navigator pattern
       */}
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={{ title: 'Photo Details' }}
      />
    </Stack.Navigator>
  );
}

// ==================================================================
// Camera Stack Navigator - Wraps camera screen for header consistency
// ==================================================================
function CameraStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#007AFF',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="CameraMain"
        component={CameraScreen}
        options={{ title: 'Add Photo' }}
      />
    </Stack.Navigator>
  );
}

// ==================================================================
// Albums Stack Navigator - Wraps albums screen
// ==================================================================
function AlbumsStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#007AFF',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="AlbumsList"
        component={AlbumsScreen}
        options={{ title: 'Albums' }}
      />
    </Stack.Navigator>
  );
}

// ==================================================================
// Main Tab Navigator - Bottom tabs for Gallery, Camera, Albums
// ==================================================================
// LEARNING GOAL: Implement bottom tab navigation (Activity 05)
//
// Tab navigation provides persistent navigation at the bottom of the screen
// Each tab can contain its own stack of screens
//
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        // Configure tab bar icons based on route name
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Gallery') {
            iconName = focused ? 'images' : 'images-outline';
          } else if (route.name === 'Camera') {
            iconName = focused ? 'camera' : 'camera-outline';
          } else if (route.name === 'Albums') {
            iconName = focused ? 'folder' : 'folder-outline';
          }

          // TODO: Consider adding more icons for better UX
          // Other useful Ionicons: 'add-circle', 'settings', 'person'

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        // Tab bar styling
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        // Hide header since each stack has its own
        headerShown: false,
      })}
    >
      {/* Gallery Tab - Shows photo grid and detail view */}
      <Tab.Screen
        name="Gallery"
        component={GalleryStack}
        options={{
          tabBarLabel: 'Gallery',
        }}
      />

      {/* Camera Tab - Capture or select photos */}
      <Tab.Screen
        name="Camera"
        component={CameraStack}
        options={{
          tabBarLabel: 'Camera',
        }}
      />

      {/* Albums Tab - Organize photos into albums */}
      <Tab.Screen
        name="Albums"
        component={AlbumsStack}
        options={{
          tabBarLabel: 'Albums',
        }}
      />

      {/* TODO BONUS: Add a Settings tab for app preferences
       * Ideas: Clear all data, change theme, about screen
       */}
    </Tab.Navigator>
  );
}

// ==================================================================
// Main App Component
// ==================================================================
export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <MainTabs />
    </NavigationContainer>
  );
}

// ==================================================================
// 📚 LEARNING NOTES: Navigation Architecture
// ==================================================================
/**
 * Navigation Structure:
 *
 * App
 *  └─ NavigationContainer
 *      └─ Tab Navigator (3 tabs)
 *          ├─ Gallery Tab
 *          │   └─ Stack Navigator
 *          │       ├─ GalleryList (list of photos)
 *          │       └─ Detail (full photo view)
 *          ├─ Camera Tab
 *          │   └─ Stack Navigator
 *          │       └─ CameraMain (camera controls)
 *          └─ Albums Tab
 *              └─ Stack Navigator
 *                  └─ AlbumsList (list of albums)
 *
 * Key Concepts:
 * 1. Tab Navigator = Persistent bottom tabs
 * 2. Stack Navigator = Push/pop screen history
 * 3. Each tab has its own stack = Independent navigation
 * 4. Params can be passed between screens via navigation.navigate()
 *
 * Migration from Project 01:
 * - OLD: Conditional rendering (if/else for screens)
 * - NEW: React Navigation (professional routing)
 * - BENEFIT: Better UX, native animations, deep linking support
 */
