import React, { useState } from 'react';
import { View, Image, Pressable, StyleSheet, Dimensions, ScrollView } from 'react-native';

const generateGambarRahasia = () => {
  const awal = 69;
  const akhir = 77;
  const urlUtama = 'https://simak.unismuh.ac.id/upload/mahasiswa/';
  const urlAlternatif = 'https://uploads-us-west-2.insided.com/figma-en/attachment/7105e9c010b3d1f0ea893ed5ca3bd58e6cec090e.gif';
  const nimDasar = '10584110';
  const akhiran = '22';
  const ekstensi = '_.jpg?1751871539';

  const daftar = [];

  for (let i = awal; i <= akhir; i++) {
    const nimLengkap = `${nimDasar}${i}${akhiran}`;
    daftar.push({
      utama: `${urlUtama}${nimLengkap}${ekstensi}`,
      alternatif: urlAlternatif,
    });
  }

  // Tambahan satu gambar untuk genapkan jadi 9
  daftar.push({
    utama: `${urlUtama}${nimDasar}7822${ekstensi}`,
    alternatif: urlAlternatif,
  });

  return daftar;
};

const daftarGambar = generateGambarRahasia();

export default function GaleriGambarRahasia() {
  const [statusGambar, setStatusGambar] = useState(
    daftarGambar.map(() => ({ zoom: 1, tampilAlt: false }))
  );

  const ketikaDiklik = (index: number) => {
    setStatusGambar((sebelumnya) =>
      sebelumnya.map((item, i) => {
        if (i !== index) return item;
        const nextZoom = item.zoom < 2 ? item.zoom * 1.2 : 2;
        return {
          zoom: nextZoom,
          tampilAlt: !item.tampilAlt,
        };
      })
    );
  };

  return (
    <ScrollView contentContainerStyle={gayaRahasia.container}>
      {daftarGambar.map((pasangan, idx) => (
        <Pressable key={idx} onPress={() => ketikaDiklik(idx)}>
          <Image
            source={{ uri: statusGambar[idx].tampilAlt ? pasangan.alternatif : pasangan.utama }}
            style={[
              gayaRahasia.foto,
              { transform: [{ scale: statusGambar[idx].zoom }] },
            ]}
          />
        </Pressable>
      ))}
    </ScrollView>
  );
}

const ukuran = Dimensions.get('window').width / 3 - 20;

const gayaRahasia = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    padding: 10,
  },
  foto: {
    width: ukuran,
    height: ukuran,
    margin: 5,
    borderRadius: 10,
    resizeMode: 'cover',
    backgroundColor: '#e0e0e0',
    borderWidth: 1,
    borderColor: '#999',
  },
});
