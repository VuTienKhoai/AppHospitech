import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {memo} from 'react';
import Animated, {BounceIn, BounceOut} from 'react-native-reanimated';

export interface ITimeSlot {
  timeSlot: string;
  status: boolean;
  onPress: () => void;
  width: number;
}

const ItemTimeSlot = (props: ITimeSlot) => {
  const {timeSlot, status, onPress, width} = props;

  return (
    <Animated.View
      entering={BounceIn}
      exiting={BounceOut}
      style={[styles.container, {width}]}>
      <TouchableOpacity
        onPress={onPress}
        style={[
          styles.button,
          {
            backgroundColor: status ? '#17A6AE' : '#FFFFFF',
            borderColor: '#17A6AE',
          },
        ]}
        activeOpacity={0.8}>
        <Text style={[styles.text, {color: status ? '#FFFFFF' : '#17A6AE'}]}>
          {timeSlot || 'No Time'}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default memo(ItemTimeSlot);

const styles = StyleSheet.create({
  container: {
    marginVertical: 6,
    alignItems: 'center',
    // marginHorizontal: 6,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1.5,
    minWidth: 100,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#17A6AE',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
  },
});
