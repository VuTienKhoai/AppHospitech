import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {memo} from 'react';
import {BACKGROUND_WHITE, TEXT_COLORS_GRAY} from '../../../constants/Color';

interface IServicesHospital {
  title: string;
  image: any;
}

const ItemServicesHospital = (props: IServicesHospital) => {
  const {title, image} = props;

  return (
    <TouchableOpacity style={styles.containerItemServices}>
      <View style={styles.boxImageServices}>
        <Image source={image} style={styles.imageStyle} resizeMode="contain" />
      </View>
      <Text style={styles.titleText}>{title || 'No Service'}</Text>
    </TouchableOpacity>
  );
};

export default memo(ItemServicesHospital);

const styles = StyleSheet.create({
  containerItemServices: {
    width: 120,
    height: 140,
    backgroundColor: BACKGROUND_WHITE,
    borderRadius: 12,
    alignItems: 'center',

    padding: 10,
    margin: 8,
    shadowColor: TEXT_COLORS_GRAY,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 2,
  },
  imageStyle: {
    width: 40,
    height: 40,
    marginBottom: 8,
  },
  titleText: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
  },
  boxImageServices: {
    flexDirection: 'row',
    alignItems: 'center',
    height: '45%',
  },
});
