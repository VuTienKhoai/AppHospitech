import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {memo, useCallback, useState} from 'react';
import Modal from 'react-native-modal';
import {
  BACKGROUND_BLACK,
  BACKGROUND_WHITE,
  TEXT_COLORS_BLACK,
  TEXT_PRIMARY,
} from '../../../constants/Color';
import {SvgXml} from 'react-native-svg';
import {icon_backBlack} from '../../../assets/svg/auth/iconBack';
import {theme} from '../../../constants/Theme';
import {icon_refetch} from '../../../assets/svg/search/searchFilter';
import {data_addressHospital} from '../../../data_fake/data_addressHospital';
import {HeaderInputSearch} from '../../../components';
import ButtonAction from '../../../components/button/ButtonAction';
import Animated, {FadeInDown} from 'react-native-reanimated';
interface IModalFilterAppointment {
  status: boolean;
  onPressResult: (value: string) => void;
  handleCloseModal: () => void;
}
const ModalFilterAppointment = ({
  status = false,
  onPressResult,
  handleCloseModal,
}: IModalFilterAppointment) => {
  const [textSearch, setTextSearch] = useState('');
  const handleSearchSpecialty = useCallback(
    (value: string) => {
      setTextSearch(value);
    },
    [onPressResult],
  );
  const handleSearchOption = useCallback((value: string) => {
    setTextSearch(value);
  }, []);
  const handlePostSearch = useCallback((value: string) => {
    onPressResult && onPressResult(value);
  }, []);
  const clearSearch = useCallback(() => {
    setTextSearch('');
  }, []);
  const handleCloseSearch = useCallback(() => {
    handleCloseModal();
    clearSearch();
  }, [handleCloseModal]);
  return (
    <Modal
      isVisible={status}
      style={styles.contaienrModalFilter}
      animationIn={'fadeIn'}
      animationOut={'fadeOut'}
      onBackdropPress={handleCloseSearch}>
      <View style={styles.headerModal}>
        <TouchableOpacity onPress={handleCloseSearch}>
          <SvgXml xml={icon_backBlack} />
        </TouchableOpacity>
        <Text style={styles.titleHeader}>Chọn lọc theo</Text>
        <TouchableOpacity onPress={clearSearch}>
          <SvgXml xml={icon_refetch} width={35} height={35} />
        </TouchableOpacity>
      </View>
      <HeaderInputSearch
        autoFocus={true}
        value={textSearch}
        onSearch={handleSearchSpecialty}
        placeholder="Tìm kiếm"
        enableDebounce={true}
        isVisibleBack={true}
        stylesInputSearch={styles.inputSearch}
      />
      <Text style={styles.titleOptionSearch}>Tỉnh/Thành phố</Text>
      <View style={styles.contentModalSearch}>
        {data_addressHospital?.map(item => (
          <TouchableOpacity
            style={styles.btnSearchAddress}
            onPress={() => handleSearchOption(item.name)}
            key={item.id}>
            <Text style={styles.nameOptionSearch}>{item?.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {textSearch && (
        <Animated.View style={styles.resultButton} entering={FadeInDown}>
          <ButtonAction
            onPress={() => handlePostSearch(textSearch)}
            title="Hiển thị kết quả"
          />
        </Animated.View>
      )}
    </Modal>
  );
};

export default memo(ModalFilterAppointment);

const styles = StyleSheet.create({
  contaienrModalFilter: {
    flex: 1,
    margin: 0,
    paddingHorizontal: 14,
    backgroundColor: BACKGROUND_WHITE,
    justifyContent: 'flex-start',
  },
  headerModal: {
    flexDirection: 'row',
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  titleHeader: {
    ...theme.fontConfig.Default.Header1,
    fontSize: 20,
    textAlign: 'center',
    textTransform: 'capitalize',
    color: TEXT_COLORS_BLACK,
  },
  contentModalSearch: {
    gap: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    flex: 1,
  },
  btnSearchAddress: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderWidth: 1.5,
    borderColor: '#000',
    borderRadius: 10,
  },
  titleOptionSearch: {
    ...theme.fontConfig.Default.Header1,
    fontSize: 20,
    color: TEXT_PRIMARY,
    marginTop: 10,
    paddingBottom: 5,
  },
  nameOptionSearch: {
    ...theme.fontConfig.Default.Body,
    color: BACKGROUND_BLACK,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  inputSearch: {
    borderColor: '#f1f1f1',
    borderWidth: 1,
  },
  resultButton: {
    paddingBottom: 20,
  },
});
