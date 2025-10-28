import {useDispatch, useSelector} from 'react-redux';
import {
  getTokenNotification,
  setTokenNotification,
} from '../../redux/slide/app.slice';
import {useEffect} from 'react';
import messaging from '@react-native-firebase/messaging';
import notifee, {AndroidImportance} from '@notifee/react-native';
import {AddorUpdateTokenDevices} from '../../api/notification/notification.api';

export const useNotificationSetup = () => {
  const dispatch = useDispatch();
  const tokenNotification = useSelector(getTokenNotification);

  useEffect(() => {
    const setupNotification = async () => {
      try {
        // Request Firebase permission
        const authStatus = await messaging().requestPermission();
        const enabled =
          authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
          authStatus === messaging.AuthorizationStatus.PROVISIONAL;

        if (!enabled) return;

        const token = await messaging().getToken();
        console.log('🚀 FCM Token:', token);

        // Nếu token chưa có hoặc khác với token cũ => lưu mới
        if (!tokenNotification || tokenNotification !== token) {
          dispatch(setTokenNotification(token));

          // Gọi lưu token luôn ở đây với token mới lấy
          const body = {Token: token};
          try {
            const res: any = await AddorUpdateTokenDevices(body);
            console.log('🚀 ~ setupNotification ~ res:', res);
          } catch (err) {
            console.log('Lỗi khi lưu token:', err);
          }
        }

        console.log('🎉 Kết nối FCM thành công!');

        // Cấp quyền notifee & tạo channel
        await notifee.requestPermission();
        await notifee.createChannel({
          id: 'default-sound',
          name: 'Default Channel',
          importance: AndroidImportance.HIGH,
          sound: 'default',
        });

        // Lắng nghe khi app đang mở
        const unsubscribe = messaging().onMessage(async remoteMessage => {
          await notifee.displayNotification({
            title: remoteMessage.notification?.title || 'Thông báo',
            body: remoteMessage.notification?.body || 'Bạn có tin nhắn mới',
            android: {
              channelId: 'default-sound',
              smallIcon: 'ic_launcher',
              importance: AndroidImportance.HIGH,
              pressAction: {id: 'default'},
              sound: 'default',
            },
          });
        });

        return unsubscribe;
      } catch (err) {
        console.log('❌ Lỗi khi thiết lập notification:', err);
      }
    };

    const unsubPromise = setupNotification();

    return () => {
      unsubPromise.then(unsub => {
        if (typeof unsub === 'function') unsub();
      });
    };
  }, []);
};
