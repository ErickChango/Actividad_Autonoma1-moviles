import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { styles } from '../theme/appTheme';

type RootStackParamList = {
  Bienvenida: undefined;
  Division: undefined;
};

type BienvenidaScreenProps = StackScreenProps<RootStackParamList, 'Bienvenida'>;


const BienvenidaScreen = ({ navigation }: BienvenidaScreenProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenido</Text>
      
      <Image
        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3749/3749770.png' }}
        style={styles.image}
      />
      
      <Text style={styles.subtitle}>Calcula tu numero</Text>
      
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Division')}
      >
        <Text style={styles.buttonText}>Iniciar</Text>
      </TouchableOpacity>
    </View>
  );
};

export default BienvenidaScreen;