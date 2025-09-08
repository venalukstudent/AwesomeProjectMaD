import React from 'react';
import {Text, StyleSheet, View, Image, ScrollView} from 'react-native';

const Exercise3 = () => {
  const base64Image =
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPj/HwADBwIAMCbHYQAAAABJRU5ErkJggg==';

  return (
    <ScrollView style={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.title}>Exercise 3</Text>
      </View>

      {/* Gambar yang di-center */}
      <View style={styles.imageContainer}>
        <Image source={require('./assets/P1160403.jpg')} style={styles.image} />
      </View>

      {/* Biodata Section */}
      <View style={styles.biodataContainer}>
        <Text style={styles.biodataTitle}>Biodata</Text>
        <Text style={styles.biodataText}>
          Hi, I'm Venal , a passionate in Editing, Videographer and
          Photographer. I specialize in creating Video Editing like cinematic,
          design poster that combine detail and creativity.
          {'\n\n'}With experience in various creative activity and socialization
          projects, I am constantly exploring new and innovative ways to create
          engaging, impactful, and visually compelling designs and memorable
          videos.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  title: {
    backgroundColor: 'white',
    color: 'black',
    fontSize: 30,
    textAlign: 'center',
    fontWeight: '600',
  },
  container: {
    backgroundColor: 'blue',
    borderColor: 'white',
    borderWidth: 5,
    padding: 15,
    margin: 15,
  },
  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  image: {
    width: 170,
    height: 170,
    borderRadius: 10,
  },
  biodataContainer: {
    backgroundColor: 'white',
    margin: 15,
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  biodataTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  biodataText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#666',
    textAlign: 'justify',
  },
  title2: {
    backgroundColor: 'green',
    color: 'white',
    fontSize: 14,
    textAlign: 'center',
    fontWeight: '600',
  },
  container2: {
    backgroundColor: 'red',
    borderColor: 'blue',
    borderWidth: 5,
    width: 100,
    height: 100,
    margin: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Exercise3;
