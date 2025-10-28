import {
  Text,
  SectionList,
  View,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import React, {memo, useCallback, useMemo} from 'react';
import {useInfiniteNotifications} from './services/notification.query';
import {Notification} from '../../type/typeNotification';
import {stylesContentNotification as styles} from './styles/StylesContentNotification';
import ItemNotification from './components/ItemNotification';
import {LoadingLottie} from '../../components/loading';
import {readAllNotification} from '../../services/notification.api';
import ShowToastCustom from '../../components/notification/ShowToast';

const isToday = (dateString: string) => {
  const date = new Date(dateString);
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

const ContentNotification = () => {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    isRefetching,
    refetch,
  } = useInfiniteNotifications(10);

  const allNotifications = useMemo<Notification[]>(() => {
    if (!data?.pages) return [];
    return data.pages.flatMap((page: any) => page.data);
  }, [data]);

  const handleReadAllNotification = useCallback(async () => {
    readAllNotification()
      .then((res: any) => {
        if (res.err == 0) {
          refetch();
        } else {
          ShowToastCustom({text1: res?.mess, typeStatus: 'info'});
        }
      })
      .catch(e => {
        console.log('Có lỗi xảy ra:', e);
        ShowToastCustom({text1: 'Có lỗi xảy ra', typeStatus: 'error'});
      });
  }, []);

  const sections = useMemo(() => {
    const today: Notification[] = [];
    const earlier: Notification[] = [];

    for (const item of allNotifications) {
      if (isToday(item.createdAt)) {
        today.push(item);
      } else {
        earlier.push(item);
      }
    }

    return [
      {title: 'Hôm nay', data: today},
      {title: 'Trước đó', data: earlier},
    ];
  }, [allNotifications]);

  const renderItem = useCallback(
    ({item}: {item: Notification}) => <ItemNotification data={item} />,
    [],
  );

  const renderSectionHeader = useCallback(
    ({section}: {section: {title: string; data: Notification[]}}) => (
      <View style={styles.viewHeaderTitle}>
        <View style={styles.emptySectionContainer}>
          <View style={styles.headerSectionContainer}>
            <Text style={styles.titleNotification}>{section.title}</Text>
            {section.title == 'Hôm nay' && (
              <TouchableOpacity onPress={handleReadAllNotification}>
                <Text style={styles.textClearAllNotification}>
                  Đã đọc tất cả
                </Text>
              </TouchableOpacity>
            )}
          </View>
          {section.data.length === 0 && (
            <Text style={styles.noDataText}>Không có thông báo</Text>
          )}
        </View>
      </View>
    ),
    [],
  );

  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  if (isLoading) {
    return (
      <View style={{marginTop: 50}}>
        <LoadingLottie />
      </View>
    );
  }

  if (isError) {
    return <Text style={styles.noDataText}>Đã xảy ra lỗi khi tải dữ liệu</Text>;
  }

  return (
    <View style={styles.contentNotification}>
      <SectionList
        sections={sections}
        keyExtractor={(item, index) => item.id + index.toString()}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        showsVerticalScrollIndicator={false}
        style={styles.flatListNotification}
        contentContainerStyle={styles.contentFlastListNotification}
        ListEmptyComponent={
          <Text style={styles.noDataText}>Không có dữ liệu</Text>
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={isFetchingNextPage ? <LoadingLottie /> : null}
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
        }
      />
    </View>
  );
};

export default memo(ContentNotification);
