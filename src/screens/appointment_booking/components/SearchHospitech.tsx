import {Dimensions, StyleSheet, Text, View} from 'react-native';
import React, {memo} from 'react';
const {width} = Dimensions.get('screen');
const SearchHospitech = () => {
  return (
    <View style={styles.containerInputSearch}>
      <Text>SearchHospitech</Text>
    </View>
  );
};

export default memo(SearchHospitech);

const styles = StyleSheet.create({
  containerInputSearch: {
    width: width - 24,
  },
});
