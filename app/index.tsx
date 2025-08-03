import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image, Dimensions } from 'react-native';

const hewanUtama = [
  'https://images.unsplash.com/photo-1598137260973-134cb1c2053c?w=300&h=300&fit=crop', // kucing
  'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=300&h=300&fit=crop', // anjing
  'https://images.unsplash.com/photo-1501706362039-c6e809728b7e?w=300&h=300&fit=crop', // kelinci
  'https://images.unsplash.com/photo-1581891879208-5f92b3c1d89b?w=300&h=300&fit=crop', // burung
  'https://images.unsplash.com/photo-1570021974714-920b3f6a4b57?w=300&h=300&fit=crop', // kuda
  'https://images.unsplash.com/photo-1617814060628-2c1b49916f2a?w=300&h=300&fit=crop', // hamster
  'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=300&h=300&fit=crop', // kucing 2
  'https://images.unsplash.com/photo-1618151313441-ffea0ecdcf39?w=300&h=300&fit=crop', // panda
  'https://images.unsplash.com/photo-1604231330153-96db8a83358b?w=300&h=300&fit=crop', // harimau
];

const hewanAlternatif = [
  'https://images.unsplash.com/photo-1555685812-4b943f1cb0eb?w=300&h=300&fit=crop', // kucing alt
  'https://images.unsplash.com/photo-1583511655627-13f9f4dfdbee?w=300&h=300&fit=crop', // anjing alt
  'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=300&h=300&fit=crop', // kelinci alt
  'https://images.unsplash.com/photo-1611828093706-cf2b4dca8a01?w=300&h=300&fit=crop', // burung alt
  'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=300&h=300&fit=crop', // kuda alt
  'https://images.unsplash.com/photo-1622434641403-2c34423b1aa0?w=300&h=300&fit=crop', // hamster alt
  'https://images.unsplash.com/photo-1622396636133-ba44fb18ae41?w=300&h=300&fit=crop', // kucing alt 2
  'https://images.unsplash.com/photo-1601758123927-1967327ea7c7?w=300&h=300&fit=crop', // panda alt
  'https://images.unsplash.com/photo-1598387846831-6cc3f4b4bb69?w=300&h=300&fit=crop', // harimau alt
];

const screenWidth = Dimensions.get('window').width;
const imageSize = screenWidth / 3 - 16;

export default function IndexPage() {
  const [state, setState] = useState(
    hewanUtama.map(() => ({ scale: 1, isAlt: false }))
  );

  const onPress = (index: number) => {
    setState((prev) =>
      prev.map((item, i) => {
        if (i !== index) return item;
        const nextScale = item.scale < 2 ? item.scale * 1.2 : 1;
        return {
          isAlt: !item.isAlt,
          scale: nextScale,
        };
      })
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Galeri Hewan Rahasia 🐾</Text>
      <ScrollView contentContainerStyle={styles.grid}>
        {hewanUtama.map((img, idx) => (
          <Pressable key={idx} onPress={() => onPress(idx)}>
            <Image
              source={{ uri: state[idx].isAlt ? hewanAlternatif[idx] : img }}
              style={[
                styles.image,
                { transform: [{ scale: state[idx].scale }] },
              ]}
            />
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 40,
  },
  title: {
    fontSize: 22,
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingBottom: 20,
  },
  image: {
    width: imageSize,
    height: imageSize,
    margin: 4,
    borderRadius: 10,
    backgroundColor: '#ccc',
    borderWidth: 1,
    borderColor: '#999',
  },
});
