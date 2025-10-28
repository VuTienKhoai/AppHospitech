import {StyleSheet, Text, View, ScrollView} from 'react-native';
import React from 'react';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {HeaderBack} from '../../../components';

export default function UsageRules() {
  return (
    <View style={styles.containerUsageRules}>
      <HeaderBack title="Quy định sử dụng" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>1. Mục đích sử dụng</Text>
        <Text style={styles.text}>
          Ứng dụng hỗ trợ người dùng đặt lịch khám bệnh nhanh chóng, tiết kiệm
          thời gian và tối ưu hóa quy trình chăm sóc sức khỏe.
        </Text>

        <Text style={styles.sectionTitle}>2. Quy định đặt lịch</Text>
        <Text style={styles.text}>
          - Người dùng phải cung cấp thông tin chính xác khi đặt lịch.{'\n'}-
          Các lịch hẹn cần được xác nhận trước khi đến khám.{'\n'}- Không được
          đặt trùng nhiều lịch không cần thiết.
        </Text>

        <Text style={styles.sectionTitle}>3. Quy định hủy lịch</Text>
        <Text style={styles.text}>
          - Hủy lịch tối thiểu 2 giờ trước thời gian khám.{'\n'}- Hệ thống có
          thể tạm khóa tài khoản nếu người dùng hủy lịch quá nhiều lần.
        </Text>

        <Text style={styles.sectionTitle}>4. Bảo mật & thông tin cá nhân</Text>
        <Text style={styles.text}>
          - Mọi thông tin cá nhân đều được mã hóa và bảo mật.{'\n'}- Ứng dụng
          cam kết không chia sẻ thông tin cho bên thứ ba nếu không có sự đồng ý
          của người dùng.
        </Text>

        <Text style={styles.sectionTitle}>5. Hỗ trợ & liên hệ</Text>
        <Text style={styles.text}>
          Nếu bạn gặp vấn đề khi sử dụng ứng dụng, hãy liên hệ đội ngũ hỗ trợ
          qua mục "Trợ giúp" hoặc gửi email đến: support@yourapp.com
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  containerUsageRules: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#17A6AE',
    marginTop: 16,
    marginBottom: 8,
  },
  text: {
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
  },
});
