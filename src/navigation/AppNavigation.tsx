import {NativeBaseProvider} from 'native-base';
import {NavigationContainer} from '@react-navigation/native';
import {navigationRef} from './RootNavigation';
import AuthStack from '../screens/auth';
import useAppNavigation from '../hook/useAppNavigation';
import MainStackNavigation from './MainStackNavigation';
import {useNotificationSetup} from '../hook/notification/useNotificationSetup';

export function CreateAppContainer() {
  const {cookies} = useAppNavigation();
  useNotificationSetup();

  return (
    <NativeBaseProvider>
      <NavigationContainer ref={navigationRef} key="main">
        {!cookies ? <AuthStack /> : <MainStackNavigation />}
      </NavigationContainer>
    </NativeBaseProvider>
  );
}
export default CreateAppContainer;
