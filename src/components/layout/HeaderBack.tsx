import {
  Dimensions,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import React, {memo, useCallback, useMemo} from 'react';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {BACKGROUND} from '../../constants/Color';
import {SvgXml} from 'react-native-svg';
import {icon_Back} from '../../assets/svg/auth/iconBack';
import {theme} from '../../constants/Theme';
import {useNavigation} from '@react-navigation/native';
interface IHeaderBack {
  title?: string;
  iconLeft?: string;
  onPressLeft?: () => void;
  iconRight?: string;
  onPressRight?: () => string;
  backgroundColorView?: string;
  styleTitle?: TextStyle;
  visibleBack?: boolean;
}
const {width} = Dimensions.get('screen');
const HeaderBack = (props: IHeaderBack) => {
  const {
    title,
    iconLeft,
    onPressLeft,
    iconRight,
    onPressRight,
    backgroundColorView,
    styleTitle,
    visibleBack = false,
  } = props;
  const insets = useSafeAreaInsets();

  const navigation: any = useNavigation();
  const handleNavigation = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const stytleViewContainer = useMemo(() => {
    return {
      ...styles.containerHeaderBack,
      backgroundColor: backgroundColorView || BACKGROUND,
      paddingTop: insets.top,
    };
  }, [backgroundColorView]);

  const titleStyle = useMemo(
    () => [styles.titleHeader, styleTitle],
    [styleTitle],
  );
  return (
    <View style={stytleViewContainer}>
      {visibleBack ? (
        <View style={styles.boxIconLeft} />
      ) : (
        <TouchableOpacity
          style={styles.boxIconLeft}
          onPress={onPressLeft ? onPressLeft : handleNavigation}>
          {<SvgXml xml={icon_Back} />}
        </TouchableOpacity>
      )}
      {title && <Text style={titleStyle}>{title}</Text>}
      <View style={styles.boxIconRight}>
        {onPressRight && (
          <TouchableOpacity onPress={onPressRight}>
            {iconRight && <SvgXml xml={iconRight} />}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default memo(HeaderBack);

const styles = StyleSheet.create({
  containerHeaderBack: {
    flexDirection: 'row',
    // justifyContent: 'space-between',
    paddingHorizontal: 14,
    alignItems: 'center',
    // paddingVertical: 10,
    minHeight: 90,
  },
  titleHeader: {
    ...theme.fontConfig.Default.Header1,
    fontSize: 20,
    textAlign: 'center',
    maxWidth: width * 0.8,
    textTransform: 'capitalize',
  },
  boxIconLeft: {
    flex: 1,
  },
  boxIconRight: {
    flex: 1,
  },
});
