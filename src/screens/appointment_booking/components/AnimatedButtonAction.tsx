import {memo, useEffect} from 'react';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import ButtonAction from '../../../components/button/ButtonAction';
import {Dimensions} from 'react-native';

const {width} = Dimensions.get('screen');

const AnimatedButtonAction = ({onPress}: {onPress: () => void}) => {
  const scale = useSharedValue(1);

  useEffect(() => {
    // Hiệu ứng nhịp tim nhẹ
    scale.value = withRepeat(
      withSequence(
        withTiming(1.05, {
          duration: 600,
          easing: Easing.inOut(Easing.ease),
        }),
        withTiming(1, {
          duration: 600,
          easing: Easing.inOut(Easing.ease),
        }),
      ),
      -1, // lặp vô hạn
      false,
    );

    return () => {
      scale.value = 1;
    };
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.value}],
  }));

  return (
    <Animated.View style={animatedStyle}>
      <ButtonAction
        title="Đặt lịch khám ngay"
        style={{
          width: width - 18,
          shadowColor: '#17A6AE',
          shadowOpacity: 0.4,
          shadowRadius: 8,
          shadowOffset: {width: 0, height: 4},
          elevation: 6,
        }}
        onPress={onPress}
      />
    </Animated.View>
  );
};

export default memo(AnimatedButtonAction);
