import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {MainStackParams} from '../../../navigation/MainStackNavigation';
import {useNavigation} from '@react-navigation/native';
import {useCallback} from 'react';

export const useNavigateUser = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<MainStackParams>>();
  const handleNavigateTermOfService = useCallback(() => {
    navigation.navigate('TermOfService');
  }, [navigation]);

  const handleNavigatePrivacy = useCallback(() => {
    navigation.navigate('PrivacyPolicy');
  }, [navigation]);

  const handleNavigateUsageRules = useCallback(() => {
    navigation.navigate('UsageRules');
  }, [navigation]);
  return {
    handleNavigateTermOfService,
    handleNavigatePrivacy,
    handleNavigateUsageRules,
  };
};
