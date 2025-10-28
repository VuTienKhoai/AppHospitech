import Toast from 'react-native-toast-message';

interface IShowToastCustom {
  text1?: string;
  text2?: string;
  typeStatus?: 'error' | 'success' | 'info';
  duration?: number; // thêm param duration
}

const ShowToastCustom = (props: IShowToastCustom) => {
  const {text1, text2, typeStatus, duration} = props;
  Toast.show({
    type: 'ToastCustom',
    props: {text1, text2, typeStatus},
    position: 'top',
    visibilityTime: duration ?? 1500, // mặc định 2s
    autoHide: true,
  });
};

export default ShowToastCustom;
