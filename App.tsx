import React, {useEffect, useMemo, useState} from 'react';
import {StatusBar, Alert} from 'react-native';
import {QueryClient, QueryClientProvider} from 'react-query';
import {
  QueryClient as TanstackQueryClient,
  QueryClientProvider as TanstackQueryClientProvider,
} from '@tanstack/react-query';
import {Provider, useDispatch} from 'react-redux';
import {persistor, store} from './src/redux/store';
import {PersistGate} from 'redux-persist/integration/react';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import CreateAppContainer from './src/navigation/AppNavigation';
import SystemNavigationBar from 'react-native-system-navigation-bar';
import Toast, {ToastConfigParams} from 'react-native-toast-message';
import ToastCustom from './src/components/notification/ToastCustom';

const queryClient = new QueryClient();
const tanstackQueryClient = new TanstackQueryClient();

function App(): React.JSX.Element {
  const configToastMemo = useMemo(() => {
    return {
      ToastCustom: (internalState: ToastConfigParams<any>) => (
        <ToastCustom {...internalState.props} />
      ),
    };
  }, []);

  useEffect(() => {
    SystemNavigationBar.fullScreen(true);
    StatusBar.setHidden(true);
  }, []);

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <QueryClientProvider client={queryClient}>
          <TanstackQueryClientProvider client={tanstackQueryClient}>
            <GestureHandlerRootView style={{flex: 1}}>
              <CreateAppContainer />
              <Toast config={configToastMemo} position="top" />
            </GestureHandlerRootView>
          </TanstackQueryClientProvider>
        </QueryClientProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;
