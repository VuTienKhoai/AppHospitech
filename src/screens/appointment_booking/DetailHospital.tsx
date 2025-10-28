import {
  Animated,
  Dimensions,
  FlatList,
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useCallback, useRef, useState} from 'react';
import {
  BACKGROUND_WHITE,
  TEXT_COLORS_BLACK,
  TEXT_COLORS_GRAY,
  TEXT_PRIMARY,
} from '../../constants/Color';
import {SvgXml} from 'react-native-svg';
import {icon_backDefault} from '../../assets/svg/auth/iconBack';
import {theme} from '../../constants/Theme';
import {StarRating} from '../../components/view/star';
import {data_ServicesHospital} from '../../data_fake/data_ServiesHospital';
import ItemServicesHospital from './components/ItemServicesHospital';
const {width, height} = Dimensions.get('screen');
import {useNavigation, useRoute} from '@react-navigation/native';
import IntroduceHospital from './components/IntroduceHospital';
import SpecialtyHospital from './components/SpecialtyHospital';
export interface IItemServicesHospital {
  id: string;
  title: string;
  image: any;
}
const TABS = ['Giới thiệu', 'Chuyên khoa'];
const screenWidth = Dimensions.get('window').width;
export default function DetailHospital() {
  const navigation = useNavigation();
  const route = useRoute();
  const {
    nameHospital = 'Chưa có tên bệnh viện',
    addRess = 'Chưa có địa chỉ',
    avatar = '',
  } = (route.params ?? {}) as Partial<{
    nameHospital: string;
    addRess: string;
    avatar: string;
  }>;
  const [activeTab, setActiveTab] = useState(0);
  const translateX = useRef(new Animated.Value(0)).current;
  const handleTabPress = (index: number) => {
    setActiveTab(index);
    Animated.timing(translateX, {
      toValue: index * (screenWidth / TABS.length),
      duration: 200,
      useNativeDriver: true,
    }).start();
  };
  const handleGoBack = useCallback(() => {
    navigation.goBack();
  }, []);

  const renderItemServices = useCallback(
    ({item}: {item: IItemServicesHospital}) => {
      return <ItemServicesHospital title={item.title} image={item.image} />;
    },
    [],
  );

  return (
    <View style={styles.containerDetailHospital}>
      <TouchableOpacity style={styles.btnBack} onPress={handleGoBack}>
        <SvgXml xml={icon_backDefault} />
      </TouchableOpacity>

      <ImageBackground
        style={styles.boxBannerHospital}
        source={require('../../assets/images/icon_anh/bannerDetailHospital.jpg')}
        resizeMode="cover"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.contentDetailHospital}
        contentContainerStyle={{flexGrow: 1}}>
        <View style={styles.backgroundContent}></View>
        <View style={styles.boxHeaderDetailHospital}>
          {avatar ? (
            <Image source={{uri: avatar}} width={90} height={90} />
          ) : (
            <Image
              source={require('../../assets/images/icon_anh/benhviennhidong.webp')}
            />
          )}

          <View style={styles.boxContentHospital}>
            <Text style={styles.titleHospital}>{nameHospital}</Text>
            <Text>
              <Text style={styles.titleAddress}>Địa chỉ: </Text>
              <Text style={styles.nameAddress}>{addRess}</Text>
            </Text>
            <View style={styles.boxStart}>
              <StarRating rating={5} quantityStar={5} />
            </View>
            <Text style={styles.titleServices}>Các dịch vụ:</Text>
          </View>
          <FlatList
            horizontal
            data={data_ServicesHospital}
            renderItem={renderItemServices}
            keyExtractor={item => item.id}
            showsHorizontalScrollIndicator={false}
            style={styles.listServices}
          />
          <View style={styles.tabContainer}>
            {TABS.map((title, index) => (
              <TouchableOpacity
                key={index}
                style={styles.tabButton}
                onPress={() => handleTabPress(index)}>
                <Text
                  style={[
                    styles.tabText,
                    activeTab === index && styles.activeTabText,
                  ]}>
                  {title}
                </Text>
              </TouchableOpacity>
            ))}
            <Animated.View
              style={[
                styles.indicator,
                {
                  width: screenWidth / TABS.length,
                  transform: [{translateX}],
                },
              ]}
            />
          </View>
          <View style={styles.contentTabDetail}>
            {activeTab === 0 && (
              <IntroduceHospital nameHospital={nameHospital} />
            )}
            {activeTab === 1 && <SpecialtyHospital />}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  containerDetailHospital: {
    flex: 1,
    position: 'relative',
    backgroundColor: BACKGROUND_WHITE,
  },
  boxBannerHospital: {
    position: 'absolute',
    zIndex: -1,
    width: width,
    height: height * 0.3,
  },
  btnBack: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: BACKGROUND_WHITE,
    borderRadius: 30,
    padding: 5,
    position: 'absolute',
    zIndex: 3,
    left: 35,
    top: 40,
  },
  contentDetailHospital: {
    width: width,
  },
  boxHeaderDetailHospital: {
    flexDirection: 'column',
  },
  backgroundContent: {
    height: height * 0.25,
  },
  titleHospital: {
    ...theme.fontConfig.Default.Title,
    fontSize: 22,
    color: TEXT_PRIMARY,
  },
  titleAddress: {
    ...theme.fontConfig.Default.Header1,
    fontWhite: 'bold',
    fontSize: 16,
    lineHeight: 20,
    color: TEXT_COLORS_BLACK,
  },
  nameAddress: {
    ...theme.fontConfig.Default.Header1,
    fontSize: 16,
    lineHeight: 20,
    color: TEXT_COLORS_GRAY,
  },
  boxTextInfoHospital: {
    flexDirection: 'row',
  },
  titleServices: {
    ...theme.fontConfig.Default.Header1,
    fontWhite: 'bold',
    fontSize: 16,
    lineHeight: 20,
    color: TEXT_COLORS_BLACK,
    marginBottom: 10,
  },
  boxStart: {
    marginVertical: 5,
  },
  tabContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    position: 'relative',
  },
  tabButton: {
    backgroundColor: BACKGROUND_WHITE,
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
  },
  tabText: {
    color: TEXT_COLORS_GRAY,
    fontSize: 16,
  },
  activeTabText: {
    color: TEXT_PRIMARY,
    fontWeight: 'bold',
  },
  indicator: {
    height: 3,
    backgroundColor: TEXT_PRIMARY,
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
  boxContentHospital: {
    backgroundColor: BACKGROUND_WHITE,
    paddingHorizontal: 14,
  },
  contentTabDetail: {
    backgroundColor: BACKGROUND_WHITE,
    paddingTop: 20,
  },
  listServices: {
    backgroundColor: BACKGROUND_WHITE,
  },
});
