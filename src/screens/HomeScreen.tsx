import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = {
  navigation: StackNavigationProp<RootStackParamList, 'Home'>;
};

const screenWidth = Dimensions.get('window').width;

// 5 horizontal images from Unsplash (public)
const horizontalImages = [
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=320&q=80',
  'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=320&q=80',
  'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=320&q=80',
  'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=320&q=80',
  'https://images.unsplash.com/photo-1468071174046-657d9d351a40?auto=format&fit=crop&w=320&q=80',
];

// 13 vertical images,  full width minus padding, height 200
const verticalImages = [
  'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1516116216624-53e697fedbe9?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1494522358652-1c90a138f61b?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1516116216624-53e697fedbe9?auto=format&fit=crop&w=700&q=80',
];

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Welcome to the App</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('Profile')}
          style={styles.profileButton}
        >
          <Text style={styles.profileButtonText}>Go to Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Horizontal Banner Section */}
      <Text style={styles.sectionTitle}>Featured Ads</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.horizontalBanner}
      >
        {horizontalImages.map((uri, index) => (
          <Image
            key={index}
            source={{ uri }}
            style={styles.bannerImage}
            resizeMode="cover"
          />
        ))}
      </ScrollView>

      {/* Vertical Image Section */}
      <Text style={styles.sectionTitle}>Gallery</Text>
      <View>
        {verticalImages.map((uri, index) => (
          <Image
            key={index}
            source={{ uri }}
            style={styles.verticalImage}
            resizeMode="cover"
          />
        ))}
      </View>
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f7f9fc',
    paddingBottom: 32,
  },
  header: {
    backgroundColor: '#4e8df5',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: 'center',
  },
  headerText: {
    fontSize: 22,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  profileButton: {
    backgroundColor: '#fff',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  profileButtonText: {
    color: '#4e8df5',
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  horizontalBanner: {
    marginBottom: 20,
  },
  bannerImage: {
    width: 320,
    height: 100,
    marginRight: 12,
    borderRadius: 8,
    backgroundColor: '#ccc',
  },
  verticalImage: {
    width: screenWidth - 32,
    height: 200,
    borderRadius: 10,
    marginBottom: 16,
    backgroundColor: '#eee',
  },
});
