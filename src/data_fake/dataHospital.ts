export interface IDataHospital {
  id: string;
  name: string;
  address: string;
  rating: number;
}
export const data_hospitals: IDataHospital[] = [
  {
    id: '1',
    name: 'Trung Tâm Nội Soi Tiêu Hoá Doctor Check',
    address: '429 Tô Hiến Thành, Phường 14, Quận 10, Thành phố Hồ Chí Minh',
    rating: 5,
  },
  {
    id: '2',
    name: 'Bệnh viện Nhân Dân Gia Định',
    address: 'Số 1 Nơ Trang Long, Phường 7, Quận Bình Thạnh, TP.HCM',
    rating: 4,
  },
  {
    id: '3',
    name: 'Bệnh viện Đa khoa Singapore (Singapore General Hospital)',
    address: 'Bukit Merah, Central Region, Singapore',
    rating: 4.7,
  },
  {
    id: '4',
    name: 'Bệnh viện Đại học Y Dược TP.HCM',
    address: '215 Hồng Bàng, Phường 11, Quận 5, TP.HCM',
    rating: 4.5,
  },
  {
    id: '5',
    name: 'Bệnh viện Chợ Rẫy',
    address: '201B Nguyễn Chí Thanh, Quận 5, TP.HCM',
    rating: 4.2,
  },
  {
    id: '6',
    name: 'Bệnh viện Vinmec Central Park',
    address: '208 Nguyễn Hữu Cảnh, Phường 22, Quận Bình Thạnh, TP.HCM',
    rating: 4.8,
  },
  {
    id: '7',
    name: 'Bệnh viện Hùng Vương',
    address: '128 Hồng Bàng, Phường 12, Quận 5, TP.HCM',
    rating: 4.0,
  },
  {
    id: '8',
    name: 'Bệnh viện Quốc tế City',
    address: '3 Đường 17A, Bình Trị Đông B, Bình Tân, TP.HCM',
    rating: 4.3,
  },
  {
    id: '9',
    name: 'Bệnh viện FV',
    address: '6 Nguyễn Lương Bằng, Phú Mỹ Hưng, Quận 7, TP.HCM',
    rating: 4.6,
  },
  {
    id: '10',
    name: 'Bệnh viện Mắt TP.HCM',
    address: '280 Điện Biên Phủ, Phường 7, Quận 3, TP.HCM',
    rating: 4.1,
  },
];

export interface IData_doctor {
  id: string;
  name: string;
  specialty: string;
  hospital_id: string;
  rating: number;
  bio: string;
  profile_picture: string;
}
export const data_doctors: IData_doctor[] = [
  {
    id: '1',
    name: 'Dr. Nguyễn Văn A',
    specialty: 'Nội khoa',
    hospital_id: '1', // Liê*n kết với bệnh viện theo ID
    rating: 4.5,
    bio: 'Bác sĩ có hơn 10 năm kinh nghiệm trong lĩnh vực nội khoa. Chuyên điều trị các bệnh lý về tim mạch và huyết áp.',
    profile_picture: 'https://example.com/images/doctor1.jpg',
  },
  // {
  //   id: '2',
  //   name: 'Dr. Trần Thị B',
  //   specialty: 'Ngoại khoa',
  //   hospital_id: '2',
  //   rating: 4.8,
  //   bio: 'Bác sĩ chuyên về các ca phẫu thuật liên quan đến xương khớp và dây chằng.',
  //   profile_picture: 'https://example.com/images/doctor2.jpg',
  // },
];
