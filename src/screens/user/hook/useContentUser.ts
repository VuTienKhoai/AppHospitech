import {useCallback} from 'react';
import {Alert} from 'react-native';
import {Linking} from 'react-native';

export const useContentUser = () => {
  const phoneNumber = '0342286474';
  const handlePressCall = () => {
    Linking.openURL(`tel:${phoneNumber}`).catch(err =>
      Alert.alert('Error', 'Unable to open dialer'),
    );
  };
  const handleUpdateVersion = useCallback(() => {
    Alert.alert('Cảnh báo', 'Chức năng này đang được cập nhật');
  }, []);
  return {
    handlePressCall,
    handleUpdateVersion,
  };
};
