import {StyleSheet} from 'react-native';
import {TEXT_COLORS_BLACK, TEXT_PRIMARY} from '../../../constants/Color';
import {theme} from '../../../constants/Theme';

export const stylesContentNotification = StyleSheet.create({
  contentNotification: {
    flex: 1,
  },

  flatListNotification: {
    flex: 1,
    paddingBottom: 50,
  },

  contentFlastListNotification: {
    paddingBottom: 70,
  },
  titleNotification: {
    ...theme.fontConfig.Default.Header1,
    fontSize: 16,

    color: TEXT_COLORS_BLACK,
    lineHeight: 18,
    paddingHorizontal: 14,
    paddingTop: 20,
    paddingBottom: 10,
  },
  noDataText: {
    color: TEXT_COLORS_BLACK,
    fontSize: 16,
    textAlign: 'center',
  },
  emptySectionContainer: {
    flexDirection: 'column',
  },
  viewHeaderTitle: {
    // flexDirection: 'row',
    // backgroundColor: 'red',
  },
  headerSectionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 14,
  },
  textClearAllNotification: {
    ...theme.fontConfig.Default.Header1,
    color: TEXT_PRIMARY,
    fontSize: 16,
    marginBottom: -7,
  },
});
