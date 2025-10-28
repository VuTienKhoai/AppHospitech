import {StyleSheet, Text, View} from 'react-native';
import React, {memo} from 'react';
import {
  BACKGROUND_WHITE,
  TEXT_COLORS_BLACK,
  TEXT_COLORS_GRAY,
  TEXT_PRIMARY,
} from '../../../constants/Color';

const IntroduceHospital = ({nameHospital}: {nameHospital: string}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.hospitalName}>{nameHospital}</Text>
      <Text style={styles.introText}>
        {nameHospital} là một trong những cơ sở y tế hàng đầu, luôn tiên phong
        trong việc áp dụng các công nghệ y tế hiện đại và cung cấp dịch vụ chăm
        sóc sức khỏe chất lượng cao. Bệnh viện chúng tôi cam kết mang đến cho
        bệnh nhân những dịch vụ chăm sóc sức khỏe tốt nhất, từ khám chữa bệnh
        cho đến các can thiệp phẫu thuật phức tạp.
      </Text>

      <Text style={styles.sectionTitle}>Chuyên môn và dịch vụ:</Text>
      <Text style={styles.sectionContent}>
        {nameHospital} cung cấp một loạt các dịch vụ y tế đa dạng, bao gồm khám
        bệnh tổng quát, các dịch vụ chuyên khoa, phẫu thuật, điều trị nội trú và
        ngoại trú. Với đội ngũ bác sĩ chuyên môn cao và cơ sở vật chất hiện đại,
        bệnh viện đảm bảo mang lại hiệu quả điều trị tối ưu cho bệnh nhân.
      </Text>
      <Text style={styles.sectionContent}>
        Các khoa nổi bật tại {nameHospital} bao gồm: Tim mạch, Sản, Ngoại, Nhi
        khoa, Nội khoa, và nhiều chuyên khoa khác. Ngoài ra, bệnh viện còn cung
        cấp các dịch vụ hỗ trợ như xét nghiệm, chẩn đoán hình ảnh, phục hồi chức
        năng và chăm sóc sức khỏe dự phòng.
      </Text>

      <Text style={styles.sectionTitle}>Lịch sử phát triển:</Text>
      <Text style={styles.sectionContent}>
        Được thành lập từ nhiều năm trước, {nameHospital} đã không ngừng phát
        triển và khẳng định được uy tín trong lĩnh vực chăm sóc sức khỏe. Trải
        qua nhiều giai đoạn phát triển, bệnh viện đã nâng cấp cơ sở vật chất,
        trang bị các thiết bị y tế tiên tiến và phát triển các khoa phòng, trở
        thành một địa chỉ uy tín trong cộng đồng.
      </Text>

      <Text style={styles.sectionTitle}>Thành tựu và chứng nhận:</Text>
      <Text style={styles.sectionContent}>
        {nameHospital} đã đạt được nhiều thành tựu đáng tự hào, từ việc chữa trị
        thành công nhiều ca bệnh khó đến việc nhận được các chứng nhận quốc tế
        về chất lượng dịch vụ y tế. Chúng tôi không ngừng cải tiến và nâng cao
        chất lượng dịch vụ để đáp ứng nhu cầu chăm sóc sức khỏe ngày càng cao
        của cộng đồng.
      </Text>

      <Text style={styles.sectionTitle}>Đội ngũ bác sĩ và chuyên gia:</Text>
      <Text style={styles.sectionContent}>
        Đội ngũ bác sĩ tại {nameHospital} được đào tạo bài bản, nhiều người
        trong số họ có trình độ chuyên môn cao và nhiều năm kinh nghiệm trong
        lĩnh vực của mình. Bệnh viện luôn chú trọng đến việc nâng cao tay nghề
        và cập nhật những tiến bộ y học mới nhất cho các bác sĩ, nhân viên y tế.
      </Text>

      <Text style={styles.sectionTitle}>Cam kết của bệnh viện:</Text>
      <Text style={styles.sectionContent}>
        {nameHospital} cam kết luôn đặt sức khỏe của bệnh nhân lên hàng đầu,
        cung cấp các dịch vụ chăm sóc sức khỏe chất lượng, tận tâm và chu đáo.
        Chúng tôi luôn nỗ lực cải thiện để mang đến một môi trường điều trị an
        toàn, hiệu quả, và thân thiện cho mọi bệnh nhân.
      </Text>
    </View>
  );
};

export default memo(IntroduceHospital);

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 120,
    backgroundColor: BACKGROUND_WHITE,
  },
  hospitalName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: TEXT_PRIMARY,
    marginBottom: 10,
  },
  introText: {
    fontSize: 16,
    color: TEXT_COLORS_GRAY,
    lineHeight: 22,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: TEXT_PRIMARY,
    marginTop: 16,
    marginBottom: 8,
  },
  sectionContent: {
    fontSize: 16,
    color: TEXT_COLORS_GRAY,
    lineHeight: 22,
    marginBottom: 12,
  },
});
