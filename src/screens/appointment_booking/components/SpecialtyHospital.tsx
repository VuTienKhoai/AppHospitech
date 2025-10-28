import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {memo} from 'react';
import {dataProposeSpecialty} from '../../../data_fake/dataPropose';
const SpecialtyHospital = () => {
  return (
    <View style={styles.containerHospital}>
      {dataProposeSpecialty.slice(0, 9)?.map(item => (
        <TouchableOpacity style={styles.boxItemPropose} key={item.id}>
          <Image
            resizeMethod="resize"
            source={item?.image}
            style={styles.imageItemPropose}
          />
          <Text style={styles.textItemPropose}>{item?.name}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default memo(SpecialtyHospital);

const styles = StyleSheet.create({
  containerHospital: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  boxItemPropose: {
    width: '30%',
    marginBottom: 10,
    alignItems: 'center',
  },
  imageItemPropose: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  textItemPropose: {
    marginTop: 5,
    textAlign: 'center',
  },
});
