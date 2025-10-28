import {StyleSheet, Text, View, ScrollView} from 'react-native';
import React from 'react';
import {HeaderBack} from '../../../components';

export default function PrivacyPolicy() {
  return (
    <View style={styles.containerPrivacyPolicy}>
      <HeaderBack title="Chính sách bảo mật" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>1. Mục đích thu thập thông tin</Text>
        <Text style={styles.text}>
          Chúng tôi thu thập thông tin cá nhân của người dùng nhằm mục đích phục
          vụ việc đặt lịch khám bệnh, theo dõi tình trạng sức khỏe, hỗ trợ chăm
          sóc y tế, cá nhân hóa trải nghiệm sử dụng dịch vụ và nâng cao chất
          lượng hệ thống. Ngoài ra, thông tin còn giúp chúng tôi gửi thông báo
          quan trọng liên quan đến dịch vụ và hỗ trợ khách hàng khi cần thiết.
        </Text>

        <Text style={styles.sectionTitle}>2. Phạm vi thu thập thông tin</Text>
        <Text style={styles.text}>
          Các thông tin cá nhân được thu thập bao gồm (nhưng không giới hạn):
          {'\n'}- Họ tên, số điện thoại, email, giới tính, ngày sinh, địa chỉ cư
          trú.
          {'\n'}- Thông tin y tế: tiền sử bệnh lý, triệu chứng, đơn thuốc, kết
          quả khám.
          {'\n'}- Lịch sử giao dịch và tương tác với hệ thống: lịch sử đặt lịch,
          lịch sử thanh toán, truy vấn và phản hồi.
          {'\n'}- Dữ liệu thiết bị và hành vi người dùng: loại thiết bị, hệ điều
          hành, ngôn ngữ, địa chỉ IP, thông tin định vị (nếu được cho phép).
        </Text>

        <Text style={styles.sectionTitle}>
          3. Phương thức thu thập thông tin
        </Text>
        <Text style={styles.text}>
          Thông tin có thể được thu thập trực tiếp thông qua việc người dùng
          đăng ký, sử dụng dịch vụ, điền biểu mẫu, hoặc gián tiếp thông qua các
          công cụ phân tích hành vi người dùng và cookies khi truy cập ứng dụng.
        </Text>

        <Text style={styles.sectionTitle}>4. Sử dụng và chia sẻ thông tin</Text>
        <Text style={styles.text}>
          Chúng tôi cam kết sử dụng thông tin thu thập được đúng mục đích, không
          chia sẻ, chuyển giao hoặc tiết lộ thông tin cá nhân của bạn cho bất kỳ
          bên thứ ba nào ngoại trừ:
          {'\n'}- Khi có sự đồng ý rõ ràng từ bạn.
          {'\n'}- Theo yêu cầu của pháp luật hoặc cơ quan nhà nước có thẩm
          quyền.
          {'\n'}- Khi hợp tác với đối tác y tế trong khuôn khổ khám chữa bệnh,
          sau khi đã áp dụng các biện pháp bảo mật nghiêm ngặt.
        </Text>

        <Text style={styles.sectionTitle}>5. Bảo mật thông tin cá nhân</Text>
        <Text style={styles.text}>
          Thông tin của bạn được bảo vệ bằng các biện pháp kỹ thuật như mã hóa,
          tường lửa, kiểm soát truy cập, và sao lưu định kỳ. Mọi dữ liệu nhạy
          cảm được lưu trữ an toàn trên hệ thống bảo mật cao, chỉ những cá nhân
          hoặc đơn vị có thẩm quyền mới được phép truy cập.
        </Text>

        <Text style={styles.sectionTitle}>6. Quyền của người dùng</Text>
        <Text style={styles.text}>
          Bạn có quyền:
          {'\n'}- Truy cập, chỉnh sửa, hoặc xóa thông tin cá nhân của mình.
          {'\n'}- Rút lại sự đồng ý thu thập hoặc xử lý dữ liệu bất kỳ lúc nào.
          {'\n'}- Yêu cầu cung cấp thông tin về việc xử lý dữ liệu.
          {'\n'}- Khiếu nại nếu thông tin cá nhân bị sử dụng sai mục đích hoặc
          bị tiết lộ trái phép.
        </Text>

        <Text style={styles.sectionTitle}>7. Thời gian lưu trữ dữ liệu</Text>
        <Text style={styles.text}>
          Chúng tôi lưu trữ dữ liệu cá nhân trong thời gian cần thiết để thực
          hiện các mục đích nêu trên hoặc theo yêu cầu của pháp luật. Khi không
          còn cần thiết, dữ liệu sẽ được xóa an toàn hoặc ẩn danh hóa.
        </Text>

        <Text style={styles.sectionTitle}>
          8. Cập nhật và thay đổi chính sách
        </Text>
        <Text style={styles.text}>
          Chính sách bảo mật có thể được cập nhật để phù hợp với quy định pháp
          luật hoặc yêu cầu vận hành. Mọi thay đổi sẽ được thông báo rõ ràng
          trên ứng dụng và có hiệu lực kể từ thời điểm đăng tải.
        </Text>

        <Text style={styles.sectionTitle}>9. Liên hệ</Text>
        <Text style={styles.text}>
          Nếu bạn có bất kỳ câu hỏi, yêu cầu hoặc khiếu nại nào liên quan đến
          chính sách bảo mật, vui lòng liên hệ:
          {'\n'}📧 Email: hospitech@gmail.com
          {'\n'}📞 Hotline: 0342286474
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  containerPrivacyPolicy: {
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
