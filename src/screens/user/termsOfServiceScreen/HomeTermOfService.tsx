import {StyleSheet, Text, View, ScrollView} from 'react-native';
import React from 'react';
import {HeaderBack} from '../../../components';

export default function HomeTermOfService() {
  return (
    <View style={styles.containerHomeTermOfService}>
      <HeaderBack title="Điều Khoản Dịch Vụ" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>1. Giới thiệu</Text>
        <Text style={styles.text}>
          Bằng việc sử dụng ứng dụng của chúng tôi, bạn đồng ý với các điều
          khoản dịch vụ này. Vui lòng đọc kỹ để hiểu rõ quyền và nghĩa vụ của
          mình khi sử dụng nền tảng hỗ trợ đặt lịch và quản lý khám bệnh.
        </Text>

        <Text style={styles.sectionTitle}>
          2. Quyền và nghĩa vụ của người dùng
        </Text>
        <Text style={styles.text}>
          - Cung cấp thông tin chính xác và đầy đủ khi đăng ký tài khoản hoặc sử
          dụng dịch vụ.{'\n'}- Tuân thủ các hướng dẫn, quy định của ứng dụng và
          pháp luật hiện hành.{'\n'}- Không sử dụng ứng dụng vào mục đích gian
          lận, gây hại cho hệ thống hoặc người khác.{'\n'}- Chịu trách nhiệm về
          tính chính xác của thông tin cá nhân và thông tin y tế đã cung cấp.
        </Text>

        <Text style={styles.sectionTitle}>
          3. Quyền và nghĩa vụ của nhà cung cấp dịch vụ
        </Text>
        <Text style={styles.text}>
          - Đảm bảo bảo mật thông tin cá nhân của người dùng theo quy định pháp
          luật.{'\n'}- Cung cấp dịch vụ ổn định, liên tục, và hỗ trợ kịp thời
          khi có vấn đề phát sinh.{'\n'}- Có quyền tạm ngưng hoặc chấm dứt tài
          khoản nếu phát hiện hành vi vi phạm điều khoản.
        </Text>

        <Text style={styles.sectionTitle}>4. Tài khoản và bảo mật</Text>
        <Text style={styles.text}>
          Người dùng có trách nhiệm bảo mật thông tin đăng nhập, không chia sẻ
          tài khoản cho người khác. Mọi hành vi phát sinh từ tài khoản đều được
          hiểu là do chính chủ sở hữu thực hiện.
        </Text>

        <Text style={styles.sectionTitle}>5. Thanh toán và hoàn phí</Text>
        <Text style={styles.text}>
          Một số dịch vụ có thể yêu cầu thanh toán. Người dùng có trách nhiệm
          kiểm tra kỹ lưỡng thông tin trước khi thực hiện giao dịch. Trong một
          số trường hợp đặc biệt, hoàn phí sẽ được xem xét theo chính sách hiện
          hành của chúng tôi.
        </Text>

        <Text style={styles.sectionTitle}>6. Hạn chế trách nhiệm</Text>
        <Text style={styles.text}>
          Chúng tôi không chịu trách nhiệm với các thiệt hại phát sinh do lỗi hệ
          thống, bên thứ ba hoặc sự thiếu chính xác trong thông tin do người
          dùng cung cấp.
        </Text>

        <Text style={styles.sectionTitle}>7. Thay đổi điều khoản</Text>
        <Text style={styles.text}>
          Điều khoản dịch vụ có thể được điều chỉnh, bổ sung theo thời gian để
          phù hợp với hoạt động và quy định pháp luật. Người dùng có trách nhiệm
          theo dõi và cập nhật các thay đổi này.
        </Text>

        <Text style={styles.sectionTitle}>8. Liên hệ</Text>
        <Text style={styles.text}>
          Nếu bạn có bất kỳ thắc mắc hay khiếu nại nào liên quan đến điều khoản
          dịch vụ, vui lòng liên hệ:
          {'\n'}📧 Email: hospitech@gmail.com
          {'\n'}📞 Hotline: 0342286474
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  containerHomeTermOfService: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#17A6AE',
    marginTop: 20,
    marginBottom: 8,
  },
  text: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
  },
});
