import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2c2c2c" />

      {/* HEADER: Circular Local Image, Name, and Course */}
      <View style={styles.header}>
        <Image
          source={require('./assets/profile.jpg')}
          style={styles.avatar}
        />
        <Text style={styles.name}>Danica Subion</Text>
        <Text style={styles.course}>BS Information Technology</Text>
      </View>

      {/* BODY: Scrollable Bio, Hobbies, and Online Image */}
      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
      >
        <Text style={styles.sectionTitle}>About Me</Text>
        <Text style={styles.bioText}>
          Hi! I am a third-year IT student who loves to read a full series of books.
          Always carrying a story in her bag and another in her head. Smart but never
          showy, funny without trying, and effortlessly charming!!!
        </Text>
        <Text style={styles.bioText}>
          Outside of coding, I enjoy collaborating on software projects,
          practicing UI/UX design principles, and continually sharpening my
          problem-solving skills.
        </Text>

        <Text style={styles.sectionTitle}>Hobbies</Text>
        <View style={styles.hobbyList}>
          <Text style={styles.hobbyItem}>• Reading</Text>
          <Text style={styles.hobbyItem}>• Cooking</Text>
          <Text style={styles.hobbyItem}>• Basketball</Text>
          <Text style={styles.hobbyItem}>• Cooking</Text>
          <Text style={styles.hobbyItem}>• Photography</Text>
          <Text style={styles.hobbyItem}>• Traveling</Text>
        </View>

        <Text style={styles.sectionTitle}>Online Photo (uri)</Text>
        <View style={styles.onlinePhotoRow}>
          <Image
            source={{ uri: 'https://picsum.photos/200' }}
            style={styles.onlineImage}
          />
          <Text style={styles.caption}>(image loaded from a URL)</Text>
        </View>
      </ScrollView>

      {/* FOOTER: Fixed at the bottom */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2026 Danica Subion</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2c2c2c',
  },
  header: {
    backgroundColor: '#3a3a3a',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: '#dcdcdc',
    marginBottom: 12,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  course: {
    fontSize: 14,
    color: '#cccccc',
  },
  body: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  bodyContent: {
    padding: 20,
    paddingBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222222',
    marginTop: 12,
    marginBottom: 8,
  },
  bioText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#444444',
    marginBottom: 10,
  },
  hobbyList: {
    marginLeft: 8,
    marginBottom: 12,
  },
  hobbyItem: {
    fontSize: 15,
    color: '#333333',
    marginBottom: 6,
  },
  onlinePhotoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  onlineImage: {
    width: 130,
    height: 130,
    borderRadius: 12,
    backgroundColor: '#e0e0e0',
  },
  caption: {
    fontSize: 13,
    color: '#666666',
    marginLeft: 14,
  },
  footer: {
    backgroundColor: '#3a3a3a',
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerText: {
    fontSize: 13,
    color: '#e0e0e0',
  },
});