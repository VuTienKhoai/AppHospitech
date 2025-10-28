import React, {memo, useEffect} from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import Modal from 'react-native-modal';
import {BACKGROUND} from '../../constants/Color';
import SystemNavigationBar from 'react-native-system-navigation-bar';
import {Platform} from 'react-native';

interface IModalWarning {
  isVisible: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
  onConfirm: () => void;
}

const ModalWarning = ({
  isVisible,
  onClose,
  title = '',
  message = '',
  onConfirm,
}: IModalWarning) => {
  useEffect(() => {
    if (isVisible && Platform.OS === 'android') {
      SystemNavigationBar.fullScreen(true);
      StatusBar.setHidden(true);

      const timeout = setTimeout(() => {
        SystemNavigationBar.fullScreen(true);
        StatusBar.setHidden(true);
      }, 200);

      return () => clearTimeout(timeout); // cleanup
    }
  }, [isVisible]);

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      backdropOpacity={0.5}
      animationIn="fadeIn"
      animationOut="fadeOut"
      animationInTiming={300}
      animationOutTiming={200}
      onModalShow={() => {
        if (Platform.OS === 'android') {
          SystemNavigationBar.fullScreen(true);
          StatusBar.setHidden(true);
        }
      }}
      style={styles.modal}>
      <View style={styles.modalContent}>
        {!!title.trim() && <Text style={styles.title}>{title}</Text>}
        {!!message.trim() && <Text style={styles.message}>{message}</Text>}

        <View style={styles.actions}>
          <TouchableOpacity
            onPress={onClose}
            style={styles.button}
            activeOpacity={0.8}>
            <Text style={styles.buttonText}>Huỷ</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onConfirm}
            style={[styles.button, styles.confirmButton]}
            activeOpacity={0.8}>
            <Text style={[styles.buttonText, styles.confirmButtonText]}>
              Xác nhận
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default memo(ModalWarning);

const styles = StyleSheet.create({
  modal: {
    margin: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
  },
  message: {
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 20,
    color: '#555',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5,
    backgroundColor: '#ddd',
  },
  buttonText: {
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
  },
  confirmButton: {
    backgroundColor: BACKGROUND,
  },
  confirmButtonText: {
    color: '#fff',
  },
});
