// Dữ liệu Đề cương Ôn tập Cuối kì I - Lịch Sử 10 (Năm học 2026 – 2027)
// Bài học (topic):
//   'bai4' (Bài 4: Văn minh phương Đông)
//   'bai5' (Bài 5: Văn minh phương Tây)
//   'bai6' (Bài 6: Cách mạng công nghiệp)
// Mức độ (level): 'biet' (Nhận biết), 'hieu' (Thông hiểu), 'vd' (Vận dụng)

const TOPICS = {
  bai4: { label: 'Bài 4: Văn minh phương Đông', color: '#b45309', bg: '#fef3c7' },
  bai5: { label: 'Bài 5: Văn minh phương Tây', color: '#1d4ed8', bg: '#dbeafe' },
  bai6: { label: 'Bài 6: Cách mạng công nghiệp', color: '#7c3aed', bg: '#ede9fe' }
};

const LEVELS = {
  biet: { label: 'Nhận biết', color: '#475569', bg: '#f1f5f9' },
  hieu: { label: 'Thông hiểu', color: '#b45309', bg: '#fef3c7' },
  vd: { label: 'Vận dụng', color: '#7c3aed', bg: '#ede9fe' }
};

const MCQ_QUESTIONS = [
  // ========== BÀI 4: KHÁI NIỆM VĂN MINH. MỘT SỐ NỀN VĂN MINH PHƯƠNG ĐÔNG (Câu 1 - 23) ==========
  {
    id: 1,
    topic: 'bai4',
    level: 'biet',
    question: 'Khái niệm văn hóa là gì?',
    options: [
      'A. Văn hóa là tổng thể những giá trị vật chất và tinh thần mà con người sáng tạo nên.',
      'B. Văn hóa là sự hoàn thiện chung của giống người bằng tổ chức cao nhất của một người và toàn xã hội nhằm cùng nhau thúc đẩy sự phát triển.',
      'C. Văn hóa gồm những sinh hoạt về tinh thần.',
      'D. Văn hóa là trạng thái tiến bộ cả về giá trị vật chất và tinh thần của xã hội loài người.'
    ],
    answer: 'A',
    explanation: 'Văn hóa là tổng thể những giá trị vật chất và tinh thần mà con người sáng tạo nên trong quá trình lịch sử. Phương án D là khái niệm văn minh.'
  },
  {
    id: 2,
    topic: 'bai4',
    level: 'biet',
    question: 'Toàn bộ những giá trị vật chất và tinh thần do con người sáng tạo ra trong quá trình lịch sử được gọi là',
    options: [
      'A. văn minh.',
      'B. văn hóa.',
      'C. chữ viết.',
      'D. nhà nước.'
    ],
    answer: 'B',
    explanation: 'Toàn bộ các giá trị vật chất và tinh thần do con người sáng tạo ra trong tiến trình lịch sử được gọi là văn hóa.'
  },
  {
    id: 3,
    topic: 'bai4',
    level: 'biet',
    question: 'Sự tiến bộ về vật chất và tinh thần của xã hội loài người, là thành tựu của văn hóa được gọi là',
    options: [
      'A. trí tuệ.',
      'B. văn minh.',
      'C. xã hội.',
      'D. khoa học.'
    ],
    answer: 'B',
    explanation: 'Văn minh là trạng thái tiến bộ về cả vật chất và tinh thần của xã hội loài người, tức là trạng thái phát triển cao của nền văn hóa.'
  },
  {
    id: 4,
    topic: 'bai4',
    level: 'biet',
    question: 'Nội dung nào sau đây là yếu tố cơ bản để xác định loài người bước vào thời kì văn minh?',
    options: [
      'A. Chữ viết, nhà nước.',
      'B. Tín ngưỡng, tôn giáo.',
      'C. Công cụ bằng đá.',
      'D. Nguyên tắc công bằng.'
    ],
    answer: 'A',
    explanation: 'Những tiêu chuẩn cơ bản để nhận diện xã hội loài người bước vào thời kì văn minh là sự xuất hiện của nhà nước, chữ viết, đô thị và sự phát triển của kỹ thuật.'
  },
  {
    id: 5,
    topic: 'bai4',
    level: 'biet',
    question: 'Công trình kiến trúc nào sau đây của cư dân phương Đông được đánh giá là một trong bảy kì quan của thế giới cổ đại?',
    options: [
      'A. Thành thị cổ Ha-rap-pa.',
      'B. Kim tự tháp Kê-ốp.',
      'C. Cổng I-sơ-ta thành Ba-bi-lon.',
      'D. Lăng mộ Tần Thủy Hoàng.'
    ],
    answer: 'B',
    explanation: 'Kim tự tháp Kê-ốp (Ai Cập cổ đại) là một trong bảy kì quan của thế giới cổ đại và là kì quan duy nhất còn tồn tại tương đối nguyên vẹn đến ngày nay.'
  },
  {
    id: 6,
    topic: 'bai4',
    level: 'biet',
    question: 'Chữ viết của người Ai Cập cổ đại là',
    options: [
      'A. chữ Hán.',
      'B. chữ La-tinh.',
      'C. chữ hình nêm.',
      'D. chữ tượng hình.'
    ],
    answer: 'D',
    explanation: 'Người Ai Cập cổ đại sáng tạo ra chữ tượng hình (mô phỏng hình dáng sự vật, hiện tượng), thường viết trên giấy pa-pi-rút hoặc khắc trên đá.'
  },
  {
    id: 7,
    topic: 'bai4',
    level: 'biet',
    question: 'Nguyên liệu làm giấy viết của người Ai Cập cổ đại chủ yếu được làm từ',
    options: [
      'A. vỏ cây pa-pi-rút.',
      'B. đất sét ướt.',
      'C. mai rùa.',
      'D. vỏ cây tre.'
    ],
    answer: 'A',
    explanation: 'Người Ai Cập cổ đại dùng thân/vỏ cây pa-pi-rút mọc ven sông Nin để chế tạo giấy viết (giấy pa-pi-rút).'
  },
  {
    id: 8,
    topic: 'bai4',
    level: 'biet',
    question: 'Một tục lệ nổi tiếng trong quá trình chôn cất người chết của người Ai Cập cổ đại là',
    options: [
      'A. tục ướp xác.',
      'B. tục hỏa táng.',
      'C. tục mộc táng.',
      'D. tục thủy táng.'
    ],
    answer: 'A',
    explanation: 'Do tin vào sự bất tử của linh hồn, người Ai Cập cổ đại có tục ướp xác, qua đó tích lũy nhiều tri thức về giải phẫu học và y học.'
  },
  {
    id: 9,
    topic: 'bai4',
    level: 'biet',
    question: 'Người Ai Cập cổ đại tính được số pi (π) bằng bao nhiêu?',
    options: [
      'A. 3,1617.',
      'B. 3,1516.',
      'C. 3,1416.',
      'D. 3,1716.'
    ],
    answer: 'C',
    explanation: 'Theo tài liệu ôn tập Lịch sử 10, người Ai Cập cổ đại đã biết cách tính diện tích hình tròn, hình tam giác và tính được số pi (π) xấp xỉ 3,1416 (một số tài liệu khác ghi ≈ 3,16).'
  },
  {
    id: 10,
    topic: 'bai4',
    level: 'biet',
    question: 'Cư dân Ai Cập cổ đại có tín ngưỡng nào sau đây?',
    options: [
      'A. Sùng bái đạo Nho.',
      'B. Sùng bái tự nhiên.',
      'C. Sùng bái đạo Phật.',
      'D. Sùng bái Ki-tô giáo.'
    ],
    answer: 'B',
    explanation: 'Người Ai Cập cổ đại theo tín ngưỡng đa thần, sùng bái các lực lượng tự nhiên như thần Mặt Trời (Ra), thần sông Nin (O-si-rít)…'
  },
  {
    id: 11,
    topic: 'bai4',
    level: 'biet',
    question: 'Công trình nào sau đây là thành tựu điêu khắc tiêu biểu của cư dân Ai Cập cổ đại?',
    options: [
      'A. Tượng Phật.',
      'B. Tượng La Hán.',
      'C. Tượng Nhân sư.',
      'D. Tượng Quan Âm.'
    ],
    answer: 'C',
    explanation: 'Tượng Nhân sư (đầu người, mình sư tử) ở Ghi-da cùng tượng bán thân nữ hoàng Nê-phéc-ti-ti là những kiệt tác điêu khắc của Ai Cập cổ đại.'
  },
  {
    id: 12,
    topic: 'bai4',
    level: 'biet',
    question: 'Công trình kiến trúc nổi bật nhất của Ai Cập cổ đại là',
    options: [
      'A. kim tự tháp.',
      'B. chùa hang.',
      'C. nhà thờ.',
      'D. cung điện.'
    ],
    answer: 'A',
    explanation: 'Kim tự tháp là công trình kiến trúc lăng mộ đồ sộ và tiêu biểu nhất của Ai Cập cổ đại, thể hiện quyền uy của các Pha-ra-ông và trình độ xây dựng cao.'
  },
  {
    id: 13,
    topic: 'bai4',
    level: 'biet',
    question: 'Phép đếm lấy số 10 làm cơ sở (thập tiến vị) là thành tựu của cư dân',
    options: [
      'A. Ai Cập cổ đại.',
      'B. Lưỡng Hà cổ đại.',
      'C. Ấn Độ cổ đại.',
      'D. Trung Quốc cổ đại.'
    ],
    answer: 'A',
    explanation: 'Người Ai Cập cổ đại phát minh ra hệ đếm thập phân (lấy số 10 làm cơ sở — thập tiến vị), còn người Lưỡng Hà cổ đại dùng hệ đếm lấy số 60 làm cơ sở.'
  },
  {
    id: 14,
    topic: 'bai4',
    level: 'biet',
    question: 'Ở Trung Quốc thời cổ đại, loại chữ viết khắc trên mai rùa, xương thú được gọi là gì?',
    options: [
      'A. Kim văn.',
      'B. Thạch cổ văn.',
      'C. Giáp cốt văn.',
      'D. Trúc thư.'
    ],
    answer: 'C',
    explanation: 'Từ thời nhà Thương, người Trung Quốc khắc chữ tượng hình trên mai rùa (giáp) và xương thú (cốt) nên gọi là Giáp cốt văn.'
  },
  {
    id: 15,
    topic: 'bai4',
    level: 'hieu',
    question: 'Lịch thời Thương chia một năm thành 12 tháng, tháng đủ có 30 ngày, tháng thiếu có 29 ngày. Để khớp với vòng quay của Trái Đất xung quanh Mặt Trời, người Trung Quốc thời Thương đã',
    options: [
      'A. thêm một tháng nhuận.',
      'B. quy định tháng 2 có 28 ngày.',
      'C. quy định cứ 10 năm có 1 năm nhuận.',
      'D. thêm hai tháng nhuận.'
    ],
    answer: 'A',
    explanation: 'Năm âm lịch 12 tháng ngắn hơn năm dương lịch khoảng 11 ngày, nên người Trung Quốc thời Thương đặt thêm một tháng nhuận để khớp với chu kì mùa vụ (Âm - Dương lịch).'
  },
  {
    id: 16,
    topic: 'bai4',
    level: 'biet',
    question: 'Trung Hoa có bốn phát minh kĩ thuật quan trọng là',
    options: [
      'A. Kĩ thuật in, làm giấy, la bàn, thuốc súng.',
      'B. Luyện kim, bom nguyên tử, la bàn, thuốc súng.',
      'C. Kĩ thuật in, la bàn, bom nguyên tử, giấy.',
      'D. Thuốc súng, súng tiểu liên, bom nguyên tử, la bàn.'
    ],
    answer: 'A',
    explanation: 'Tứ đại phát minh của Trung Hoa cổ - trung đại gồm: kĩ thuật làm giấy, kĩ thuật in, la bàn và thuốc súng — có đóng góp to lớn cho văn minh nhân loại.'
  },
  {
    id: 17,
    topic: 'bai4',
    level: 'biet',
    question: 'Nhà toán học nào của Trung Quốc đã tính được số Pi đến 7 chữ số thập phân?',
    options: [
      'A. Lý Thời Trân.',
      'B. Đổng Trọng Thư.',
      'C. Tổ Xung Chi.',
      'D. Trương Hành.'
    ],
    answer: 'C',
    explanation: 'Nhà toán học Tổ Xung Chi (thế kỉ V) là người đầu tiên trên thế giới tính được số Pi chính xác đến 7 chữ số thập phân (giữa 3,1415926 và 3,1415927).'
  },
  {
    id: 18,
    topic: 'bai4',
    level: 'biet',
    question: 'Ấn Độ là quê hương của 2 tôn giáo nào dưới đây?',
    options: [
      'A. Phật giáo và Ki-tô giáo.',
      'B. Hồi giáo và Phật giáo.',
      'C. Hin-đu giáo và Phật giáo.',
      'D. Ki-tô giáo và Hồi giáo.'
    ],
    answer: 'C',
    explanation: 'Ấn Độ cổ đại là nơi ra đời của hai tôn giáo lớn là Hin-đu giáo (Ấn Độ giáo, phát triển từ đạo Bà-la-môn) và Phật giáo.'
  },
  {
    id: 19,
    topic: 'bai4',
    level: 'biet',
    question: 'Từ rất sớm, người Ấn Độ cổ đại có chữ viết riêng, đó là',
    options: [
      'A. chữ Hán, chữ Nôm…',
      'B. chữ Phạn, chữ Bra-mi…',
      'C. chữ hình nêm, chữ Hangul…',
      'D. chữ Pa-li và chữ La-tinh…'
    ],
    answer: 'B',
    explanation: 'Cư dân Ấn Độ cổ đại sớm sáng tạo ra chữ Bra-mi, trên cơ sở đó phát triển thành chữ Phạn (San-xkrít) — ảnh hưởng sâu rộng đến chữ viết Đông Nam Á.'
  },
  {
    id: 20,
    topic: 'bai4',
    level: 'biet',
    question: 'Biểu tượng trên quốc huy của nước Cộng hòa Ấn Độ hiện nay lấy cảm hứng từ thành tựu nào của người Ấn Độ cổ đại?',
    options: [
      'A. Đỉnh trụ cột đá A-sô-ca.',
      'B. Đại bảo tháp San-chi.',
      'C. Lăng mộ Ta-giơ Ma-han.',
      'D. Chim bồ câu và cành ô-liu.'
    ],
    answer: 'A',
    explanation: 'Quốc huy nước Cộng hòa Ấn Độ hiện nay lấy nguyên mẫu từ đầu cột đá sư tử của vua A-sô-ca (thế kỉ III TCN) với bốn con sư tử quay ra bốn hướng.'
  },
  {
    id: 21,
    topic: 'bai4',
    level: 'biet',
    question: 'Ai là chủ nhân của 10 con số đang được sử dụng rộng rãi trên toàn thế giới?',
    options: [
      'A. Cư dân Trung Quốc.',
      'B. Cư dân Ấn Độ.',
      'C. Cư dân Hy Lạp.',
      'D. Cư dân La Mã.'
    ],
    answer: 'B',
    explanation: 'Cư dân Ấn Độ cổ đại sáng tạo ra hệ thống 10 chữ số (từ 0 đến 9), đặc biệt là số 0; sau đó người Ả Rập tiếp thu và truyền sang châu Âu nên thường gọi là chữ số Ả Rập.'
  },
  {
    id: 22,
    topic: 'bai4',
    level: 'biet',
    question: 'Nền văn minh Ấn Độ cổ - trung đại hình thành và phát triển gắn liền với dòng sông nào?',
    options: [
      'A. Sông Ti-grơ và Ơ-phrát.',
      'B. Sông Nin và sông Công-gô.',
      'C. Hoàng Hà và Trường Giang.',
      'D. Sông Ấn và sông Hằng.'
    ],
    answer: 'D',
    explanation: 'Văn minh Ấn Độ hình thành trên lưu vực hai con sông lớn là sông Ấn (ở Tây Bắc) và sông Hằng (ở Đông Bắc).'
  },
  {
    id: 23,
    topic: 'bai4',
    level: 'biet',
    question: 'Sách y học kinh điển của Trung Quốc thời trung đại là tác phẩm nào?',
    options: [
      'A. Hải Thượng y tông tâm lĩnh.',
      'B. Nam dược thần hiệu.',
      'C. Bảo anh lương phương.',
      'D. Bản thảo cương mục.'
    ],
    answer: 'D',
    explanation: 'Bộ sách "Bản thảo cương mục" của danh y Lý Thời Trân (thời Minh) là tác phẩm y dược học kinh điển của Trung Quốc thời trung đại. (A, B là của danh y Việt Nam.)'
  },

  // ========== BÀI 5: MỘT SỐ NỀN VĂN MINH PHƯƠNG TÂY (Câu 24 - 30) ==========
  {
    id: 24,
    topic: 'bai5',
    level: 'biet',
    question: 'Nói đến nền văn minh cổ đại phương Tây là nói đến nền văn minh của',
    options: [
      'A. Trung Quốc.',
      'B. Hy Lạp - La Mã.',
      'C. Ấn Độ.',
      'D. Ai Cập.'
    ],
    answer: 'B',
    explanation: 'Văn minh Hy Lạp và La Mã cổ đại (hình thành ven bờ Địa Trung Hải) là hai nền văn minh tiêu biểu đại diện cho văn minh phương Tây thời cổ đại.'
  },
  {
    id: 25,
    topic: 'bai5',
    level: 'biet',
    question: 'Hệ chữ cái A, B, C và hệ chữ số La Mã (I, II, III…) là thành tựu của cư dân cổ',
    options: [
      'A. Ấn Độ.',
      'B. Lưỡng Hà.',
      'C. Trung Quốc.',
      'D. Hy Lạp - La Mã.'
    ],
    answer: 'D',
    explanation: 'Người Hy Lạp sáng tạo hệ chữ cái ghi âm; người La Mã tiếp thu, hoàn thiện thành bảng chữ cái La-tinh (A, B, C…) và hệ chữ số La Mã (I, II, III…).'
  },
  {
    id: 26,
    topic: 'bai5',
    level: 'biet',
    question: 'Văn học phương Tây hình thành trên cơ sở nền văn học cổ đại đồ sộ của',
    options: [
      'A. Đức.',
      'B. Anh.',
      'C. Hy Lạp - La Mã.',
      'D. Pháp.'
    ],
    answer: 'C',
    explanation: 'Nền văn học Hy Lạp - La Mã cổ đại (thần thoại, sử thi I-li-át và Ô-đi-xê, kịch, thơ…) đã đặt nền móng cho văn học phương Tây.'
  },
  {
    id: 27,
    topic: 'bai5',
    level: 'biet',
    question: 'Đền Pác-tê-nông, đền thờ thần Dớt, đấu trường Cô-li-dê… là những thành tựu của người Hy Lạp - La Mã cổ đại trên lĩnh vực',
    options: [
      'A. kiến trúc.',
      'B. nghệ thuật.',
      'C. hội họa.',
      'D. xây dựng.'
    ],
    answer: 'A',
    explanation: 'Đền Pác-tê-nông, đền thờ thần Dớt (Hy Lạp) và đấu trường Cô-li-dê, khải hoàn môn (La Mã) là những kiệt tác tiêu biểu trên lĩnh vực kiến trúc.'
  },
  {
    id: 28,
    topic: 'bai5',
    level: 'biet',
    question: 'Thành tựu tính lịch 1 năm có 365 ngày và ¼ ngày là thành quả rất lớn của người',
    options: [
      'A. Hy Lạp.',
      'B. La Mã.',
      'C. Ai Cập.',
      'D. Trung Quốc.'
    ],
    answer: 'B',
    explanation: 'Trên cơ sở tiếp thu lịch Ai Cập, người La Mã cổ đại đã hoàn thiện Dương lịch (lịch Giu-li-an) tính 1 năm có 365 ngày và ¼ ngày (cứ 4 năm có 1 năm nhuận 366 ngày).'
  },
  {
    id: 29,
    topic: 'bai5',
    level: 'biet',
    question: 'Tôn giáo cổ xưa nhất và được coi là chính thống giáo của người Hy Lạp - La Mã cổ đại là',
    options: [
      'A. Phật giáo.',
      'B. Nho giáo.',
      'C. Cơ Đốc giáo (Ki-tô giáo).',
      'D. Hin-đu giáo.'
    ],
    answer: 'C',
    explanation: 'Cơ Đốc giáo (Ki-tô giáo) ra đời vào đầu Công nguyên tại vùng lãnh thổ đế quốc La Mã và đến thế kỉ IV được công nhận là quốc giáo của đế quốc La Mã.'
  },
  {
    id: 30,
    topic: 'bai5',
    level: 'biet',
    question: 'Năm 776 TCN, tại đền thờ thần Dớt ở Ô-lim-pi-a (Hy Lạp) đã diễn ra sự kiện nào dưới đây?',
    options: [
      'A. Chính quyền La Mã chính thức công nhận Cơ Đốc giáo.',
      'B. Các cuộc đấu tranh của nô lệ và dân nghèo bùng nổ.',
      'C. Đại hội thể thao Pa-na-thê-nai-a tại A-ten.',
      'D. Đại hội Ô-lim-píc theo định kì 4 năm 1 lần.'
    ],
    answer: 'D',
    explanation: 'Năm 776 TCN, Đại hội thể thao Ô-lim-píc đầu tiên được tổ chức tại Ô-lim-pi-a (Hy Lạp) nhằm tôn vinh thần Dớt, diễn ra định kì 4 năm một lần — khởi nguồn của Thế vận hội Olympic ngày nay.'
  },

  // ========== BÀI 6: CÁC CUỘC CÁCH MẠNG CÔNG NGHIỆP THỜI CẬN ĐẠI (Câu 31 - 50) ==========
  {
    id: 31,
    topic: 'bai6',
    level: 'biet',
    question: 'Quốc gia khởi đầu trong cuộc cách mạng công nghiệp lần thứ nhất diễn ra vào giữa thế kỉ XVIII là',
    options: [
      'A. Anh.',
      'B. Mĩ.',
      'C. Đức.',
      'D. Pháp.'
    ],
    answer: 'A',
    explanation: 'Cách mạng công nghiệp lần thứ nhất khởi phát từ nước Anh vào giữa thế kỉ XVIII (do hội đủ điều kiện về vốn, nhân công, thị trường và chế độ chính trị tư sản), sau đó lan sang châu Âu và Bắc Mỹ.'
  },
  {
    id: 32,
    topic: 'bai6',
    level: 'biet',
    question: 'Ở thế kỉ XVIII, những tiến bộ về kĩ thuật ở Anh chủ yếu diễn ra trong các ngành nào?',
    options: [
      'A. Dệt, luyện kim và phát minh máy móc.',
      'B. Ngành luyện kim, khai thác mỏ và dệt.',
      'C. Dệt, luyện kim và giao thông vận tải.',
      'D. Khai thác mỏ, dệt và giao thông vận tải.'
    ],
    answer: 'C',
    explanation: 'Những tiến bộ kĩ thuật quan trọng của Cách mạng công nghiệp lần thứ nhất ở Anh diễn ra chủ yếu trong ba ngành: công nghiệp dệt, luyện kim và giao thông vận tải.'
  },
  {
    id: 33,
    topic: 'bai6',
    level: 'hieu',
    question: 'Phát minh nào trong cuộc cách mạng công nghiệp đã tạo tiền đề cho sự ra đời và phát triển của ô tô, máy bay và thúc đẩy ngành khai thác dầu mỏ?',
    options: [
      'A. Phương pháp nấu than cốc.',
      'B. Chế tạo ra hệ thống máy tự động.',
      'C. Phát minh động cơ đốt trong.',
      'D. Phương pháp luyện kim “put-đinh”.'
    ],
    answer: 'C',
    explanation: 'Động cơ đốt trong (dùng nhiên liệu xăng, dầu) ra đời trong CMCN lần thứ hai đã tạo tiền đề trực tiếp cho sự ra đời của ô tô, máy bay và thúc đẩy mạnh mẽ ngành khai thác dầu mỏ.'
  },
  {
    id: 34,
    topic: 'bai6',
    level: 'biet',
    question: 'Những thành tựu cơ bản của Cách mạng công nghiệp lần thứ nhất ở thế kỉ XVIII - XIX là máy kéo sợi, máy dệt, máy hơi nước và',
    options: [
      'A. đầu máy xe lửa.',
      'B. máy bay, ô tô.',
      'C. điện thoại.',
      'D. tàu thủy, máy bay.'
    ],
    answer: 'A',
    explanation: 'Đầu máy xe lửa chạy bằng hơi nước (1804) là thành tựu giao thông tiêu biểu của CMCN lần thứ nhất; còn ô tô, máy bay, điện thoại thuộc CMCN lần thứ hai.'
  },
  {
    id: 35,
    topic: 'bai6',
    level: 'biet',
    question: 'Giêm Oát là người đã phát minh ra',
    options: [
      'A. con thoi bay.',
      'B. máy dệt.',
      'C. máy hơi nước.',
      'D. đầu máy xe lửa.'
    ],
    answer: 'C',
    explanation: 'Năm 1784, Giêm Oát đã cải tiến và phát minh ra máy hơi nước, tạo ra nguồn động lực mới, mở đầu quá trình cơ khí hóa.'
  },
  {
    id: 36,
    topic: 'bai6',
    level: 'biet',
    question: 'Thành tựu khoa học và kĩ thuật quan trọng nhất của cuộc Cách mạng công nghiệp lần thứ hai từ giữa thế kỉ XIX đến đầu thế kỉ XX là',
    options: [
      'A. máy hơi nước và điện.',
      'B. động cơ đốt trong và ô tô.',
      'C. máy hơi nước và điện thoại.',
      'D. điện và động cơ đốt trong.'
    ],
    answer: 'D',
    explanation: 'Điện năng (điện khí hóa) và động cơ đốt trong là hai thành tựu khoa học - kĩ thuật quan trọng nhất, tạo nên đặc trưng của cuộc Cách mạng công nghiệp lần thứ hai.'
  },
  {
    id: 37,
    topic: 'bai6',
    level: 'biet',
    question: 'Giữa thế kỉ XIX đến đầu thế kỉ XX là khoảng thời gian diễn ra cuộc cách mạng nào sau đây?',
    options: [
      'A. Cách mạng công nghiệp lần thứ nhất.',
      'B. Cách mạng công nghiệp lần thứ hai.',
      'C. Cách mạng công nghiệp lần thứ ba.',
      'D. Cách mạng công nghiệp lần thứ tư.'
    ],
    answer: 'B',
    explanation: 'Cách mạng công nghiệp lần thứ hai diễn ra từ giữa thế kỉ XIX đến đầu thế kỉ XX (trước Chiến tranh thế giới thứ nhất).'
  },
  {
    id: 38,
    topic: 'bai6',
    level: 'hieu',
    question: 'Cuộc cách mạng công nghiệp lần thứ nhất diễn ra trong bối cảnh nào?',
    options: [
      'A. Giai cấp tư sản lên cầm quyền sau các cuộc cách mạng tư sản.',
      'B. Các nước Âu - Mỹ đã hoàn thành cách mạng tư sản.',
      'C. Chủ nghĩa tư bản chuyển sang giai đoạn độc quyền.',
      'D. Quá trình toàn cầu hóa đang diễn ra mạnh mẽ.'
    ],
    answer: 'A',
    explanation: 'Cách mạng công nghiệp lần thứ nhất diễn ra sau khi giai cấp tư sản lên cầm quyền (đầu tiên là sau Cách mạng tư sản Anh thế kỉ XVII), tạo điều kiện thuận lợi cho kinh tế tư bản phát triển.'
  },
  {
    id: 39,
    topic: 'bai6',
    level: 'biet',
    question: 'Ai là người chế tạo thành công máy kéo sợi Gien-ni (1764)?',
    options: [
      'A. Giêm Oát.',
      'B. Giêm Ha-gri-vơ.',
      'C. Ri-chác Ác-rai.',
      'D. Ét-mơn Các-rai.'
    ],
    answer: 'B',
    explanation: 'Năm 1764, Giêm Ha-gri-vơ đã sáng chế máy kéo sợi Gien-ni, giúp tăng năng suất kéo sợi lên nhiều lần.'
  },
  {
    id: 40,
    topic: 'bai6',
    level: 'biet',
    question: 'Người phát minh máy hơi nước (năm 1784) là',
    options: [
      'A. Giôn Cay.',
      'B. Ét-mơn Các-rai.',
      'C. Giêm Oát.',
      'D. Hen-ri Cót.'
    ],
    answer: 'C',
    explanation: 'Năm 1784, Giêm Oát phát minh máy hơi nước — phát minh quan trọng nhất của Cách mạng công nghiệp lần thứ nhất.'
  },
  {
    id: 41,
    topic: 'bai6',
    level: 'biet',
    question: 'Ở thế kỉ XVIII, những tiến bộ về kĩ thuật ở Anh chủ yếu diễn ra trong các ngành nào sau đây?',
    options: [
      'A. Dệt, luyện kim và phát minh máy móc.',
      'B. Ngành luyện kim, khai thác mỏ và dệt.',
      'C. Dệt, luyện kim và giao thông vận tải.',
      'D. Khai thác mỏ, dệt và giao thông vận tải.'
    ],
    answer: 'C',
    explanation: 'Những tiến bộ về kĩ thuật ở Anh thế kỉ XVIII chủ yếu diễn ra trong các ngành dệt, luyện kim và giao thông vận tải.'
  },
  {
    id: 42,
    topic: 'bai6',
    level: 'biet',
    question: 'Đến nửa sau thế kỉ XIX, việc phát minh ra phương pháp nào trong luyện kim đã dẫn đến sự ra đời của các nguyên liệu mới?',
    options: [
      'A. Phương pháp nung nhiệt độ cao.',
      'B. Phương pháp rèn dũa.',
      'C. Phương pháp sử dụng lò cao.',
      'D. Phương pháp cán kim loại.'
    ],
    answer: 'C',
    explanation: 'Nửa sau thế kỉ XIX, việc phát minh ra phương pháp sử dụng lò cao trong luyện kim (như lò Bét-xơ-me, lò Mác-tanh) giúp sản xuất thép với số lượng lớn và chất lượng cao.'
  },
  {
    id: 43,
    topic: 'bai6',
    level: 'biet',
    question: 'Ở thế kỉ XVIII, những tiến bộ về kĩ thuật và máy móc ở Anh diễn ra đầu tiên trong ngành',
    options: [
      'A. dệt.',
      'B. luyện kim.',
      'C. giao thông vận tải.',
      'D. khai thác mỏ.'
    ],
    answer: 'A',
    explanation: 'Ngành công nghiệp nhẹ — cụ thể là ngành dệt — là nơi diễn ra những phát minh máy móc đầu tiên (con thoi bay, máy kéo sợi Gien-ni, máy dệt chạy bằng sức nước...).'
  },
  {
    id: 44,
    topic: 'bai6',
    level: 'biet',
    question: 'Năm 1807, Rô-bớt Phơn-tơn đã chế tạo thành công',
    options: [
      'A. đầu máy xe lửa chạy trên đường ray đầu tiên.',
      'B. tàu thủy chở khách chạy bằng hơi nước.',
      'C. máy kéo sợi chạy bằng sức nước.',
      'D. máy bay chạy bằng động cơ xăng.'
    ],
    answer: 'B',
    explanation: 'Năm 1807, kĩ sư người Mỹ Rô-bớt Phơn-tơn đã chế tạo thành công tàu thủy chở khách chạy bằng động cơ hơi nước.'
  },
  {
    id: 45,
    topic: 'bai6',
    level: 'biet',
    question: 'Người chế tạo thành công đầu máy xe lửa chạy trên đường ray đầu tiên (năm 1804) là',
    options: [
      'A. Ri-chác Tơ-re-vi-thích.',
      'B. Hen-ri Cót.',
      'C. Ét-mơn Các-rai.',
      'D. Ri-chác Ác-rai.'
    ],
    answer: 'A',
    explanation: 'Năm 1804, Ri-chác Tơ-re-vi-thích chế tạo thành công đầu máy xe lửa chạy bằng hơi nước đầu tiên trên đường ray; sau đó Xti-phen-xơn hoàn thiện và mở rộng mạng lưới đường sắt.'
  },
  {
    id: 46,
    topic: 'bai6',
    level: 'biet',
    question: 'Một trong những thành tựu của cuộc Cách mạng công nghiệp lần thứ hai (giữa thế kỉ XIX đến đầu thế kỉ XX) là',
    options: [
      'A. máy hơi nước.',
      'B. đầu máy xe lửa.',
      'C. con thoi bay.',
      'D. điện.'
    ],
    answer: 'D',
    explanation: 'Điện là nguồn năng lượng mới và là thành tựu đặc trưng của CMCN lần thứ hai; còn máy hơi nước, đầu máy xe lửa, con thoi bay thuộc CMCN lần thứ nhất.'
  },
  {
    id: 47,
    topic: 'bai6',
    level: 'biet',
    question: 'Ai là người phát minh ra bóng đèn sợi đốt trong (năm 1879)?',
    options: [
      'A. Mai-cơn Pha-ra-đây.',
      'B. Tô-mát Ê-đi-xơn.',
      'C. Giô-dép Goan.',
      'D. Ni-cô-la Tét-la.'
    ],
    answer: 'B',
    explanation: 'Năm 1879, nhà phát minh Tô-mát Ê-đi-xơn đã hoàn thiện phát minh bóng đèn sợi đốt, giúp thắp sáng nhà ở, đường phố và nhà xưởng.'
  },
  {
    id: 48,
    topic: 'bai6',
    level: 'biet',
    question: 'Người có công lớn trong việc đưa xe hơi trở nên phổ biến là',
    options: [
      'A. Hen-ri Pho.',
      'B. Can Ben.',
      'C. Mác-cô-ni.',
      'D. Gra-ham Beo.'
    ],
    answer: 'A',
    explanation: 'Hen-ri Pho (Mỹ) đã áp dụng dây chuyền sản xuất hàng loạt (mẫu xe Ford Model T), giảm giá thành và đưa xe hơi trở nên phổ biến rộng rãi.'
  },
  {
    id: 49,
    topic: 'bai6',
    level: 'biet',
    question: 'Năm 1903, hai anh em nhà Rai (Mỹ) đã thử nghiệm thành công loại phương tiện nào sau đây?',
    options: [
      'A. Tàu thủy.',
      'B. Xe lửa.',
      'C. Ô tô.',
      'D. Máy bay.'
    ],
    answer: 'D',
    explanation: 'Năm 1903, hai anh em nhà Rai (Orville và Wilbur Wright) đã chế tạo và bay thử nghiệm thành công chiếc máy bay có động cơ đầu tiên trên thế giới.'
  },
  {
    id: 50,
    topic: 'bai6',
    level: 'hieu',
    question: 'Các cuộc cách mạng công nghiệp thời cận đại đã dẫn tới sự hình thành của hai giai cấp nào?',
    options: [
      'A. Địa chủ và nông dân.',
      'B. Lãnh chúa và nông nô.',
      'C. Tư sản và tiểu tư sản.',
      'D. Tư sản và vô sản.'
    ],
    answer: 'D',
    explanation: 'Các cuộc cách mạng công nghiệp đã làm hình thành hai giai cấp cơ bản và đối kháng nhau trong xã hội tư bản là giai cấp tư sản công nghiệp và giai cấp vô sản làm thuê.'
  }
];

// ========== PHẦN II: TRẮC NGHIỆM ĐÚNG - SAI (6 câu) ==========
const TF_QUESTIONS = [
  {
    id: 1,
    topic: 'bai5',
    context: 'Đọc tư liệu và trả lời đúng hoặc sai ở mỗi ý a, b, c, d sau:',
    excerpt: 'Nền văn học đồ sộ của Hy Lạp và La Mã cổ đại đã đặt nền móng cho văn học phương Tây. Các tác phẩm văn học không chỉ là sáng tác nghệ thuật quý giá, mà còn là nguồn tư liệu quan trọng để tìm hiểu về lịch sử của hai nền văn minh này. Nguồn cảm hứng và đề tài phong phú của văn học Hy Lạp - La Mã cổ đại bắt nguồn từ thần thoại. Đặt nền móng cho văn học Hy Lạp - La Mã cổ đại là hai bộ sử thi I-li-át và Ô-đi-xê của Hô-me. Bên cạnh đó, thơ, văn xuôi và kịch cũng đạt được nhiều thành tựu rực rỡ. Một số tác giả và tác phẩm kịch nổi tiếng của Hy Lạp như: A-chi-lút với vở Ô-rét-tê, Prô-mê-tê bị xiêng; Xô-phô-clơ với vở O-đíp làm vua; O-ri-pít với vở Những phụ nữ thành Tơ-roa... Tác giả và tác phẩm văn học nổi tiếng của La Mã là Ô-vi-đi-ớt với các tập thơ: Nữ anh hùng, Tình yêu...',
    citation: '(Sách Lịch sử 10, tr. 32)',
    statements: [
      {
        key: 'a',
        text: 'Nguồn cảm hứng sáng tác văn học của Hy Lạp - La Mã bắt nguồn từ thần thoại.',
        answer: true,
        explanation: 'Đúng. Đoạn tư liệu nêu rõ: “Nguồn cảm hứng và đề tài phong phú của văn học Hy Lạp - La Mã cổ đại bắt nguồn từ thần thoại.”'
      },
      {
        key: 'b',
        text: 'Các tác phẩm văn học của Hy Lạp - La Mã cổ đại không chỉ có giá trị nghệ thuật mà còn là nguồn tư liệu để tìm hiểu về hai nền văn minh này.',
        answer: true,
        explanation: 'Đúng. Tư liệu khẳng định các tác phẩm văn học không chỉ là sáng tác nghệ thuật quý giá mà còn là nguồn tư liệu quan trọng để tìm hiểu lịch sử hai nền văn minh.'
      },
      {
        key: 'c',
        text: 'Đặt nền móng cho văn học Hy Lạp - La Mã cổ đại là tác phẩm Nữ anh hùng.',
        answer: false,
        explanation: 'Sai. Đặt nền móng cho văn học Hy Lạp - La Mã cổ đại là hai bộ sử thi I-li-át và Ô-đi-xê của Hô-me; còn Nữ anh hùng là tập thơ của Ô-vi-đi-ớt (La Mã).'
      },
      {
        key: 'd',
        text: 'Hai bộ sử thi nổi tiếng của văn học Hy Lạp - La Mã cổ đại là Nữ anh hùng, Tình yêu.',
        answer: false,
        explanation: 'Sai. Hai bộ sử thi nổi tiếng là I-li-át và Ô-đi-xê; Nữ anh hùng và Tình yêu là các tập thơ nổi tiếng của Ô-vi-đi-ớt.'
      }
    ]
  },
  {
    id: 2,
    topic: 'bai5',
    context: 'Đọc tư liệu và trả lời đúng hoặc sai ở mỗi ý a, b, c, d sau:',
    excerpt: 'Sử học của Hy Lạp cổ đại được hình thành từ thế kỉ V TCN với sử gia đầu tiên là Hê-rô-đốt và tác phẩm Lịch sử cuộc chiến tranh Hy Lạp - Ba Tư. Ngoài ra, còn phải kể đến một số nhà sử học nổi tiếng khác như: Tuy-xi-dít với tác phẩm Lịch sử cuộc chiến tranh Pê-lô-pô-nê-dơ; Xê-nô-phôn với bộ Lịch sử Hy Lạp. Sử học La Mã kế thừa và phát triển truyền thống từ sử học Hy Lạp với những nhà sử học xuất sắc như: Pô-li-bi-út, Ti-tút Li-vi-út...',
    citation: '(Sách Lịch sử 10, tr. 33)',
    statements: [
      {
        key: 'a',
        text: 'Tác phẩm nổi tiếng của sử gia Hê-rô-đốt là Lịch sử cuộc chiến tranh Hy Lạp - Ba Tư.',
        answer: true,
        explanation: 'Đúng. Hê-rô-đốt là sử gia đầu tiên của Hy Lạp cổ đại với tác phẩm nổi tiếng Lịch sử cuộc chiến tranh Hy Lạp - Ba Tư.'
      },
      {
        key: 'b',
        text: 'Sử học La Mã kế thừa và phát triển truyền thống từ sử học Hy Lạp.',
        answer: true,
        explanation: 'Đúng. Đoạn tư liệu nêu rõ: “Sử học La Mã kế thừa và phát triển truyền thống từ sử học Hy Lạp với những nhà sử học xuất sắc như: Pô-li-bi-út, Ti-tút Li-vi-út...”'
      },
      {
        key: 'c',
        text: 'Hê-rô-đốt là một trong những sử gia nổi tiếng người Ba Tư cổ đại.',
        answer: false,
        explanation: 'Sai. Hê-rô-đốt là sử gia nổi tiếng của Hy Lạp cổ đại (được mệnh danh là “người cha của sử học”), không phải người Ba Tư.'
      },
      {
        key: 'd',
        text: 'Lịch sử Hy Lạp là tác phẩm của nhà sử học Tuy-xi-dít.',
        answer: false,
        explanation: 'Sai. Bộ Lịch sử Hy Lạp là tác phẩm của Xê-nô-phôn; còn Tuy-xi-dít là tác giả của tác phẩm Lịch sử cuộc chiến tranh Pê-lô-pô-nê-dơ.'
      }
    ]
  },
  {
    id: 3,
    topic: 'bai6',
    context: 'Đọc đoạn tư liệu sau đây:',
    excerpt: '“Các cuộc cách mạng công nghiệp lần thứ nhất và lần thứ hai đã làm thay đổi diện mạo các nước tư bản. Máy hơi nước đã tạo ra nguồn động lực mới, dùng máy móc thay thế sức lao động của con người, khởi đầu quá trình công nghiệp hóa. Những tiến bộ về kĩ thuật cũng đã mở ra khả năng lớn trong việc thúc đẩy sản xuất, sản lượng công nghiệp tăng lên nhanh chóng. Với thành tựu của cuộc cách mạng công nghiệp lần thứ nhất, máy móc đã thay thế cho lao động tay chân của con người và chuyển nền sản xuất từ thủ công sang cơ khí hóa.\nCuộc cách mạng công nghiệp lần thứ hai đã chuyển nền sản xuất từ cơ khí hóa sang điện khí hóa, làm thay đổi căn bản nền sản xuất và cơ cấu kinh tế tư bản chủ nghĩa”.',
    statements: [
      {
        key: 'a',
        text: 'Đoạn trích phản ánh tác động toàn diện của các cuộc cách mạng công nghiệp thời cận đại đối với đời sống con người.',
        answer: false,
        explanation: 'Sai. Đoạn trích mới chỉ đề cập đến tác động về mặt kinh tế, kĩ thuật và phương thức sản xuất; chưa phản ánh toàn diện các tác động về xã hội và văn hóa.'
      },
      {
        key: 'b',
        text: 'Với sự ra đời của máy hơi nước, lần đầu tiên lao động máy móc đã thay thế cho lao động tay chân của con người.',
        answer: true,
        explanation: 'Đúng. Máy hơi nước tạo ra nguồn động lực mới, giúp máy móc thay thế sức lao động tay chân của con người và chuyển nền sản xuất từ thủ công sang cơ khí hóa.'
      },
      {
        key: 'c',
        text: 'Cách mạng công nghiệp lần thứ nhất mở ra thời kì cơ khí hóa sản xuất, còn cách mạng công nghiệp lần thứ hai mở ra thời kì điện khí hóa và tự động hóa nền sản xuất.',
        answer: false,
        explanation: 'Sai. Cách mạng công nghiệp lần thứ hai chỉ mở ra thời kì điện khí hóa; còn tự động hóa nền sản xuất là đặc trưng của Cách mạng công nghiệp lần thứ ba.'
      },
      {
        key: 'd',
        text: 'Cả hai cuộc cách mạng công nghiệp lần thứ nhất và lần thứ hai đều làm thay đổi cách thức sản xuất để tạo của cải vật chất của con người.',
        answer: true,
        explanation: 'Đúng. Lần thứ nhất chuyển từ sản xuất thủ công sang cơ khí hóa; lần thứ hai chuyển từ cơ khí hóa sang điện khí hóa — đều thay đổi căn bản phương thức sản xuất.'
      }
    ]
  },
  {
    id: 4,
    topic: 'bai6',
    context: 'Đọc đoạn tư liệu và bảng số liệu sau đây:',
    table: {
      headers: ['Nước', 'Năm 1880 (triệu tấn)', 'Năm 1900 (triệu tấn)', 'Tỉ lệ tăng (%)'],
      rows: [
        ['Anh', '1,3', '4,9', '377'],
        ['Mỹ', '1,2', '10,2', '850'],
        ['Đức', '0,7', '6,4', '910']
      ],
      source: 'Sản lượng thép của các nước (Theo Vũ Dương Ninh, Nguyễn Văn Hồng, Lịch sử thế giới cận đại, NXB Giáo dục, 2009, tr.230, 286)'
    },
    excerpt: 'Năm 1860, Anh và Pháp đứng đầu và thứ hai trong nền sản xuất công nghiệp thế giới, nhưng đến năm 1913, Mỹ và Đức lại chiếm hai vị trí đó.',
    statements: [
      {
        key: 'a',
        text: 'Cuối thế kỉ XIX đầu thế kỉ XX, sản lượng thép của các nước tư bản tăng lên nhanh chóng là nhờ những tiến bộ kĩ thuật trong cuộc cách mạng công nghiệp lần thứ nhất.',
        answer: false,
        explanation: 'Sai. Giai đoạn cuối thế kỉ XIX – đầu thế kỉ XX thuộc cuộc Cách mạng công nghiệp lần thứ hai (với phương pháp luyện thép bằng lò cao hiện đại), không phải lần thứ nhất.'
      },
      {
        key: 'b',
        text: 'Từ năm 1860 đến năm 1913, vị thế trong sản xuất công nghiệp của các nước Anh, Pháp, Mĩ, Đức trên thế giới có sự thay đổi.',
        answer: true,
        explanation: 'Đúng. Năm 1860, Anh và Pháp giữ vị trí thứ nhất và thứ hai; đến năm 1913, Mỹ và Đức đã vươn lên chiếm hai vị trí dẫn đầu đó.'
      },
      {
        key: 'c',
        text: 'Anh, Mỹ, Đức đều là những quốc gia khởi đầu cuộc cách mạng công nghiệp lần thứ hai nhưng tốc độ tăng trưởng trong ngành sản xuất thép không đồng đều.',
        answer: false,
        explanation: 'Sai. Cuộc Cách mạng công nghiệp lần thứ hai khởi đầu ở Mỹ và Đức, không phải ở cả Anh (Anh là nước khởi đầu CMCN lần thứ nhất).'
      },
      {
        key: 'd',
        text: 'Từ năm 1880 đến năm 1900, tốc độ tăng trưởng sản lượng thép của nước Đức gấp hơn 9 lần tốc độ tăng trưởng sản lượng thép của nước Anh.',
        answer: false,
        explanation: 'Sai. Tỉ lệ tăng của Đức là 910%, của Anh là 377% → tốc độ tăng của Đức chỉ gấp khoảng 2,4 lần Anh (910 : 377 ≈ 2,41), không phải hơn 9 lần. Con số 910% nghĩa là sản lượng thép năm 1900 của Đức gấp hơn 9 lần chính nó năm 1880.'
      }
    ]
  },
  {
    id: 5,
    topic: 'bai6',
    context: 'Đọc đoạn tư liệu sau đây:',
    excerpt: '“Các nghiên cứu về điện có từ thời cổ đại, tuy nhiên động cơ điện đầu tiên được phát minh bởi Mai-cơn Pha-ra-đây (1821). Năm 1879, Ê-đi-xơn đã hoàn thiện phát minh ra bóng đèn sợi đốt trong và cùng với Giô-dép Goan thương mại hóa đèn điện giúp thắp sáng các nhà ở, thành phố, nhà xưởng. Ni-cô-lai Tét-la đã thúc đẩy sự phát triển của mạng lưới điện xoay chiều được dùng phổ biến ngày nay.”',
    citation: '(Sách giáo khoa Lịch sử 10, tr. 41)',
    statements: [
      {
        key: 'a',
        text: 'Những nghiên cứu khoa học về điện đã có từ thời cổ đại, nhưng phải đến thế kỉ XIX, con người mới tạo ra được những phát minh kĩ thuật về điện đầu tiên.',
        answer: true,
        explanation: 'Đúng. Các nghiên cứu về điện có từ thời cổ đại, nhưng động cơ điện đầu tiên chỉ được Mai-cơn Pha-ra-đây phát minh vào năm 1821 (thế kỉ XIX).'
      },
      {
        key: 'b',
        text: 'Động cơ điện và các thiết bị điện là những phát minh tiêu biểu của cuộc cách mạng công nghiệp lần thứ nhất.',
        answer: false,
        explanation: 'Sai. Động cơ điện và các thiết bị điện là những phát minh tiêu biểu của cuộc Cách mạng công nghiệp lần thứ hai.'
      },
      {
        key: 'c',
        text: 'Các phát minh của Mai-cơn Pha-ra-đây, Ê-đi-xơn, Ni-cô-lai Tét-la đã thúc đẩy việc ứng dụng nguồn năng lượng điện vào sản xuất và đời sống.',
        answer: true,
        explanation: 'Đúng. Động cơ điện (Pha-ra-đây), bóng đèn điện (Ê-đi-xơn) và mạng lưới điện xoay chiều (Tét-la) đã đưa điện năng vào rộng rãi trong công nghiệp và đời sống.'
      },
      {
        key: 'd',
        text: 'Sau khi được Ê-đi-xơn phát minh vào cuối thế kỉ XIX, bóng đèn điện đã được sản xuất hàng loạt và ứng dụng rộng rãi trong thực tế cuộc sống.',
        answer: true,
        explanation: 'Đúng. Năm 1879, Ê-đi-xơn hoàn thiện bóng đèn sợi đốt và cùng Giô-dép Goan thương mại hóa đèn điện, giúp thắp sáng nhà ở, thành phố và nhà xưởng.'
      }
    ]
  },
  {
    id: 6,
    topic: 'bai6',
    context: 'Đọc đoạn tư liệu sau đây:',
    excerpt: 'Từ thập niên 1780 trở đi, động cơ hơi nước đã được sử dụng ở các nhà máy. Những xưởng nấu sắt sử dụng máy hơi nước để chạy máy bơm hơi, giúp cho các lò cao có đầy đủ sức gió; các mỏ than đá dùng máy hơi nước để chạy máy bơm hút nước từ các hầm lò lên, ngành dệt dùng máy hơi nước để tạo ra động lực chuyển các công cụ. Năm 1785, người ta đã biết dùng máy hơi nước trong các xưởng dệt len nỉ. Năm 1789, người ta dùng máy hơi nước trong xưởng dệt vải. Chúng đã đạt được công suất từ 6 đến 20 mã lực, lớn hơn bất kì cối xay gió hay những guồng nước lớn nhất, đáng tin cậy hơn và được lắp đặt ở bất kì đâu. Đến năm 1800, toàn nước Anh đã có 321 cỗ máy hơi nước, với tổng công suất 5210 mã lực. Đến năm 1825 tăng lên 15000 cỗ máy hơi nước với tổng công suất 375000 mã lực.',
    citation: '(Lưu Tộ Xương, Quang Nhân Hồng, Hàn Thừa Văn, Lịch sử thế giới cận đại (1640 - 1900), NXB TP. Hồ Chí Minh, 2002, tr. 108)',
    statements: [
      {
        key: 'a',
        text: 'Động cơ hơi nước là một trong những phát minh tiêu biểu của cách mạng công nghiệp lần thứ nhất.',
        answer: true,
        explanation: 'Đúng. Máy hơi nước (do Giêm Oát phát minh năm 1784) là thành tựu trung tâm, tiêu biểu nhất của Cách mạng công nghiệp lần thứ nhất.'
      },
      {
        key: 'b',
        text: 'Động cơ hơi nước bắt đầu được sử dụng trong các nhà máy từ cuối thế kỉ XVII.',
        answer: false,
        explanation: 'Sai. Tư liệu ghi “Từ thập niên 1780 trở đi”, tức là cuối thế kỉ XVIII, không phải cuối thế kỉ XVII.'
      },
      {
        key: 'c',
        text: 'Không chỉ được ứng dụng trong các lĩnh vực sản xuất vật chất, động cơ hơi nước còn được ứng dụng rộng rãi trong các ngành luyện kim, khai mỏ.',
        answer: false,
        explanation: 'Sai. Luyện kim và khai mỏ chính là các ngành thuộc lĩnh vực sản xuất vật chất, nên cách tách biệt “không chỉ trong sản xuất vật chất, còn trong luyện kim, khai mỏ” là không đúng.'
      },
      {
        key: 'd',
        text: 'Trong vòng 25 năm (1800 - 1825), tổng số máy hơi nước của nước Anh đã tăng hơn 46 lần.',
        answer: true,
        explanation: 'Đúng. Năm 1800 nước Anh có 321 cỗ máy hơi nước, năm 1825 tăng lên 15 000 cỗ → tăng 15 000 : 321 ≈ 46,73 lần (hơn 46 lần).'
      }
    ]
  }
];

// ========== PHẦN III: TỰ LUẬN (6 câu) ==========
const ESSAY_QUESTIONS = [
  {
    id: 1,
    topic: 'bai5',
    question: 'Phân tích ý nghĩa của những thành tựu văn minh Hy Lạp - La Mã cổ đại?',
    points: [
      {
        heading: 'Đặt nền tảng cho văn minh phương Tây',
        detail: 'Những thành tựu của văn minh Hy Lạp - La Mã thời cổ đại đặt nền tảng cho sự hình thành và phát triển rực rỡ của văn minh phương Tây trên nhiều lĩnh vực như: triết học, khoa học, văn học, nghệ thuật, kiến trúc…'
      },
      {
        heading: 'Ảnh hưởng sâu sắc đến văn minh nhân loại',
        detail: 'Văn minh Hy Lạp - La Mã thời cổ đại ảnh hưởng sâu sắc đến văn minh nhân loại trong các thế kỉ tiếp theo. Vì những thành tựu của văn minh Hy Lạp – La Mã được thế hệ sau kế thừa, phát triển và trở thành di sản chung của nhân loại.'
      }
    ]
  },
  {
    id: 2,
    topic: 'bai5',
    question: 'Vì sao nói những thành tựu văn minh Hy Lạp - La Mã cổ đại có ảnh hưởng đối với sự phát triển của văn minh phương Tây và nhân loại?',
    intro: 'Những thành tựu văn minh Hy Lạp - La Mã cổ đại có ảnh hưởng sâu sắc đến sự phát triển của văn minh phương Tây và nhân loại như chính trị, pháp luật, khoa học, triết học, văn học, nghệ thuật và chữ viết. Nó đặt nền móng cho nhiều lĩnh vực quan trọng của đời sống xã hội hiện đại và được các thế hệ sau kế thừa, phát triển và trở thành một bộ phận quan trọng trong kho tàng văn minh nhân loại.',
    points: [
      {
        heading: 'Về chính trị và pháp luật',
        detail: 'Hình thức dân chủ ở A-ten trở thành cơ sở cho sự hình thành và phát triển các nền dân chủ phương Tây sau này. Luật pháp La Mã đặt nền móng cho nhiều hệ thống pháp luật hiện đại, đặc biệt là luật dân sự.'
      },
      {
        heading: 'Về khoa học và triết học',
        detail: 'Những kiến thức về toán học, thiên văn học và y học… đã đặt nền móng cho nhiều ngành khoa học như Toán học, Vật lí, Thiên văn học, Y học… Những tư tưởng triết học đề cao lí trí, tư duy logic và khả năng nhận thức của con người góp phần thúc đẩy sự phát triển của khoa học và tri thức nhân loại.'
      },
      {
        heading: 'Về văn học và nghệ thuật',
        detail: 'Các tác phẩm văn học như sử thi, thần thoại, kịch của Hy Lạp – La Mã trở thành nguồn cảm hứng cho văn học phương Tây. Những thành tựu về kiến trúc, điêu khắc với các công trình như đền Pác-tê-nông, đấu trường Cô-li-dê góp phần định hình phong cách nghệ thuật phương Tây.'
      },
      {
        heading: 'Về chữ viết và giáo dục',
        detail: 'Bảng chữ cái La-tinh có nguồn gốc từ chữ cái Hy Lạp thông qua quá trình tiếp biến, được sử dụng rộng rãi và trở thành cơ sở của nhiều ngôn ngữ hiện đại. Những thành tựu về tri thức, tư duy và giáo dục được kế thừa, phát triển trong các nền giáo dục sau này.'
      },
      {
        heading: 'Về văn hóa và đời sống nhân loại',
        detail: 'Các giá trị về tư duy khoa học, lí trí, sáng tạo, tự do và dân chủ được kế thừa, phát triển qua nhiều thời đại. Những thành tựu của Hy Lạp - La Mã được các nền văn minh sau tiếp thu, đặc biệt là thời Phục hưng, góp phần thúc đẩy sự phát triển của văn minh phương Tây và thế giới.'
      }
    ]
  },
  {
    id: 3,
    topic: 'bai5',
    question: 'Phân tích được ý nghĩa của văn minh thời Phục hưng trên lĩnh vực tư tưởng, văn học, nghệ thuật, khoa học kĩ thuật, thiên văn học.',
    table: {
      headers: ['Lĩnh vực', 'Ý nghĩa'],
      rows: [
        ['Tư tưởng', 'Đề cao giá trị con người, quyền tự do cá nhân, tính nhân văn. Phê phán những quan điểm lỗi thời của chế độ phong kiến và Giáo hội, góp phần giải phóng tư tưởng con người.'],
        ['Văn học', 'Phản ánh cuộc sống, tình cảm, khát vọng của con người; đề cao phẩm giá con người, góp phần làm phong phú nền văn học thế giới.'],
        ['Nghệ thuật', 'Đạt nhiều thành tựu rực rỡ về hội họa, điêu khắc, kiến trúc; đề cao vẻ đẹp con người và tự nhiên, tạo nền tảng cho nghệ thuật phương Tây phát triển.'],
        ['Khoa học - kĩ thuật', 'Thúc đẩy tư duy khoa học, tinh thần quan sát, thực nghiệm và sáng tạo; tạo tiền đề cho những tiến bộ khoa học - kĩ thuật trong các thời kì sau.'],
        ['Thiên văn học', 'Thuyết Nhật tâm của Cô-péc-ních làm thay đổi nhận thức về vũ trụ, bác bỏ quan niệm Trái Đất là trung tâm; mở đường cho sự phát triển của thiên văn học hiện đại.']
      ]
    },
    points: []
  },
  {
    id: 4,
    topic: 'bai6',
    question: 'Đánh giá được tác động của cuộc Cách mạng công nghiệp lần thứ nhất và lần thứ hai đối với xã hội châu Âu và Bắc Mỹ?',
    points: [
      {
        heading: 'Đô thị hóa và hình thành trung tâm công nghiệp',
        detail: 'Góp phần hình thành và phát triển nhiều trung tâm công nghiệp mới và thành thị đông dân.'
      },
      {
        heading: 'Hình thành hai giai cấp đối kháng',
        detail: 'Hình thành hai giai cấp đối kháng là tư sản công nghiệp và vô sản làm thuê. Trong đó, tư sản công nghiệp nắm trong tay tư liệu sản xuất nên rất giàu có và nắm lấy quyền thống trị; còn vô sản làm thuê không có tư liệu sản xuất trong tay nên phải đi làm công ăn lương và bị bóc lột nặng nề, đặc biệt là phụ nữ và trẻ em.'
      },
      {
        heading: 'Mâu thuẫn xã hội và phong trào đấu tranh',
        detail: 'Vô sản mâu thuẫn với tư sản ngày càng gay gắt, dẫn đến các cuộc đấu tranh của giai cấp vô sản chống lại giai cấp tư sản.'
      }
    ]
  },
  {
    id: 5,
    topic: 'bai6',
    question: 'Vận dụng những hiểu biết về tác động tích cực của Cách mạng công nghiệp lần thứ nhất và lần thứ hai, em hãy liên hệ và nêu những chuyển biến nổi bật của ngành nông nghiệp Việt Nam hiện nay.',
    points: [
      {
        heading: 'Cơ giới hóa và điện khí hóa sản xuất',
        detail: 'Thay thế dần sức kéo gia súc và lao động thủ công bằng máy cày, máy gặt đập liên hợp, máy bơm nước chạy điện/động cơ đốt trong, hệ thống sấy và bảo quản nông sản hiện đại → giảm nặng nhọc và nâng cao năng suất.'
      },
      {
        heading: 'Ứng dụng khoa học - kĩ thuật và công nghệ mới',
        detail: 'Sử dụng giống cây trồng, vật nuôi năng suất cao, phân bón hóa học, hệ thống tưới nhỏ giọt, nhà kính và bước đầu ứng dụng nông nghiệp công nghệ cao (cảm biến, thiết bị bay không người lái phun thuốc…).'
      },
      {
        heading: 'Chuyển đổi cơ cấu và nâng cao giá trị nông sản',
        detail: 'Chuyển từ sản xuất nhỏ lẻ, tự cung tự cấp sang sản xuất hàng hóa tập trung quy mô lớn, gắn với công nghiệp chế biến sâu; đưa Việt Nam trở thành nước xuất khẩu hàng đầu về gạo, cà phê, hồ tiêu, trái cây, thủy sản.'
      },
      {
        heading: 'Cải thiện đời sống nông dân và nông thôn',
        detail: 'Hạ tầng điện, đường, thủy lợi nông thôn được đầu tư đồng bộ; thu nhập và đời sống vật chất, tinh thần của người nông dân ngày càng được nâng cao.'
      }
    ]
  },
  {
    id: 6,
    topic: 'bai6',
    question: 'Từ những thành tựu của Cách mạng công nghiệp lần thứ nhất và lần thứ hai, em hãy liên hệ, nhận xét những thay đổi tích cực của ngành giao thông vận tải Việt Nam hiện nay.',
    points: [
      {
        heading: 'Đa dạng hóa và hiện đại hóa phương tiện vận tải',
        detail: 'Kế thừa các thành tựu về động cơ đốt trong, điện, ô tô, tàu thủy, máy bay… Việt Nam phát triển đầy đủ các loại hình vận tải: đường bộ, đường sắt, đường thủy, đường hàng không và đường sắt đô thị (metro tại Hà Nội, TP. Hồ Chí Minh).'
      },
      {
        heading: 'Phát triển mạnh mẽ kết cấu hạ tầng giao thông',
        detail: 'Xây dựng hàng nghìn ki-lô-mét đường bộ cao tốc Bắc – Nam, các cầu lớn, hầm xuyên núi, cảng biển nước sâu (Hải Phòng, Cái Mép – Thị Vải) và nâng cấp các cảng hàng không quốc tế (Nội Bài, Tân Sơn Nhất, Long Thành…).'
      },
      {
        heading: 'Rút ngắn thời gian di chuyển, thúc đẩy kinh tế - xã hội',
        detail: 'Tăng tốc độ vận chuyển hành khách và hàng hóa, giảm chi phí logistics, tăng cường kết nối giữa các vùng miền trong nước và hội nhập kinh tế quốc tế.'
      },
      {
        heading: 'Xu hướng giao thông xanh và thông minh',
        detail: 'Từng bước chuyển dịch sang phương tiện sử dụng năng lượng sạch (xe buýt điện, ô tô điện, xe máy điện), áp dụng thu phí không dừng (ETC) và quản lí giao thông thông minh.'
      }
    ]
  }
];

const STUDY_TIPS = [
  {
    title: 'Mốc thời gian & Sự kiện dễ nhầm',
    items: [
      '776 TCN: Đại hội thể thao Ô-lim-píc đầu tiên tại Hy Lạp (4 năm/lần).',
      '1764: Giêm Ha-gri-vơ chế tạo máy kéo sợi Gien-ni.',
      '1784: Giêm Oát phát minh máy hơi nước (CMCN lần 1).',
      '1804: Tơ-re-vi-thích chế tạo đầu máy xe lửa đầu tiên; 1807: Phơn-tơn chế tạo tàu thủy hơi nước.',
      '1821: Pha-ra-đây phát minh động cơ điện; 1879: Ê-đi-xơn phát minh bóng đèn sợi đốt; 1903: Anh em nhà Rai thử nghiệm máy bay.'
    ]
  },
  {
    title: 'Phân biệt nhanh CMCN lần 1 & lần 2',
    items: [
      'Lần 1 (giữa TK XVIII – giữa TK XIX): Khởi đầu ở Anh; đặc trưng là Cơ khí hóa; năng lượng hơi nước & than đá; ngành mũi nhọn: dệt, luyện kim, GTVT.',
      'Lần 2 (giữa TK XIX – đầu TK XX): Khởi đầu ở Mỹ, Đức; đặc trưng là Điện khí hóa (chưa phải tự động hóa!); năng lượng điện & dầu mỏ; thành tựu chính: điện, động cơ đốt trong, lò cao luyện thép.'
    ]
  },
  {
    title: 'Mẹo làm bài Đúng / Sai đọc tư liệu',
    items: [
      'Đọc kĩ từng mốc thế kỉ (VD: thập niên 1780 là cuối thế kỉ XVIII, không phải thế kỉ XVII).',
      'Kiểm tra số liệu tính toán cẩn thận (VD: 15 000 / 321 ≈ 46,7 lần; tỉ lệ tăng Đức 910% so với Anh 377% chỉ gấp ~2,4 lần).',
      'Chú ý các từ khóa bẫy: “toàn diện”, “chỉ”, “tự động hóa”, “người Ba Tư” (Hê-rô-đốt là người Hy Lạp).'
    ]
  }
];

const QUICK_REF_TABLES = {
  vanhoa: {
    title: 'Phân biệt nhanh: Văn hóa & Văn minh',
    headers: ['Khái niệm', 'Bản chất & Đặc trưng', 'Tiêu chuẩn nhận diện'],
    rows: [
      ['Văn hóa', 'Tổng thể những giá trị vật chất và tinh thần mà con người sáng tạo ra trong quá trình lịch sử.', 'Xuất hiện đồng thời với sự xuất hiện của loài người.'],
      ['Văn minh', 'Trạng thái tiến bộ cả về vật chất và tinh thần của xã hội loài người (trạng thái phát triển cao của văn hóa).', 'Có chữ viết, nhà nước, đô thị và sự phát triển của kỹ thuật.']
    ]
  },
  vanminh: {
    title: 'So sánh nhanh: Các nền văn minh phương Đông & phương Tây',
    headers: ['Nền văn minh', 'Cơ sở / Lưu vực', 'Chữ viết & Chữ số', 'Thành tựu tiêu biểu'],
    rows: [
      ['Ai Cập cổ đại', 'Sông Nin', 'Chữ tượng hình (trên giấy pa-pi-rút); hệ thập tiến vị; số π ≈ 3,1416', 'Kim tự tháp Kê-ốp, Tượng Nhân sư, tục ướp xác, sùng bái tự nhiên'],
      ['Trung Quốc cổ - trung đại', 'Hoàng Hà & Trường Giang', 'Giáp cốt văn (trên mai rùa, xương thú); Tổ Xung Chi tính π đến 7 chữ số thập phân', '4 phát minh kĩ thuật (giấy, in, la bàn, thuốc súng), lịch thời Thương (thêm tháng nhuận), Bản thảo cương mục'],
      ['Ấn Độ cổ - trung đại', 'Sông Ấn & sông Hằng', 'Chữ Bra-mi, chữ Phạn; sáng tạo 10 chữ số (0–9)', 'Quê hương Hin-đu giáo và Phật giáo; Đỉnh trụ cột đá A-sô-ca (quốc huy Ấn Độ)'],
      ['Hy Lạp - La Mã cổ đại', 'Địa Trung Hải', 'Hệ chữ cái A, B, C (La-tinh) và chữ số La Mã (I, II, III…)', 'Sử thi I-li-át, Ô-đi-xê; Sử gia Hê-rô-đốt, Tuy-xi-dít; Đền Pác-tê-nông, Đấu trường Cô-li-dê; Dương lịch (365 ngày ¼); Đại hội Ô-lim-píc (776 TCN); Cơ Đốc giáo']
    ]
  },
  cmcn: {
    title: 'So sánh nhanh: Hai cuộc Cách mạng công nghiệp thời cận đại',
    headers: ['Tiêu chí', 'Cách mạng công nghiệp lần thứ nhất', 'Cách mạng công nghiệp lần thứ hai'],
    rows: [
      ['Thời gian & Khởi đầu', 'Giữa thế kỉ XVIII – giữa thế kỉ XIX · Khởi đầu tại Anh', 'Giữa thế kỉ XIX – đầu thế kỉ XX · Khởi đầu tại Mỹ, Đức'],
      ['Đặc trưng sản xuất', 'Chuyển từ lao động thủ công sang cơ khí hóa', 'Chuyển từ cơ khí hóa sang điện khí hóa'],
      ['Thành tựu tiêu biểu', 'Máy kéo sợi Gien-ni (Giêm Ha-gri-vơ, 1764); Máy hơi nước (Giêm Oát, 1784); Đầu máy xe lửa (Tơ-re-vi-thích, 1804); Tàu thủy hơi nước (Phơn-tơn, 1807)', 'Động cơ điện (Pha-ra-đây, 1821); Bóng đèn sợi đốt (Ê-đi-xơn, 1879); Điện xoay chiều (Tét-la); Động cơ đốt trong; Ô tô phổ biến (Hen-ri Pho); Máy bay (anh em nhà Rai, 1903); Lò cao luyện kim'],
      ['Tác động xã hội', 'Hình thành nhiều trung tâm công nghiệp, thành thị đông dân; hình thành 2 giai cấp đối kháng là tư sản và vô sản, làm nảy sinh phong trào đấu tranh của giai cấp công nhân.', '__COLSPAN__']
    ]
  }
};

function getRefTableForQuestion(q, kind = 'mcq') {
  if (!q) return null;
  if (kind === 'mcq') {
    if (q.id >= 1 && q.id <= 4) {
      return { table: QUICK_REF_TABLES.vanhoa, highlightRow: q.id <= 2 ? 0 : 1 };
    }
    if (q.id >= 5 && q.id <= 13) {
      return { table: QUICK_REF_TABLES.vanminh, highlightRow: 0 };
    }
    if ((q.id >= 14 && q.id <= 17) || q.id === 23) {
      return { table: QUICK_REF_TABLES.vanminh, highlightRow: 1 };
    }
    if (q.id >= 18 && q.id <= 22) {
      return { table: QUICK_REF_TABLES.vanminh, highlightRow: 2 };
    }
    if (q.id >= 24 && q.id <= 30) {
      return { table: QUICK_REF_TABLES.vanminh, highlightRow: 3 };
    }
    if (q.topic === 'bai6') {
      let row = 2;
      if ([31, 37, 38].includes(q.id)) row = 0;
      else if (q.id === 50) row = 3;
      return { table: QUICK_REF_TABLES.cmcn, highlightRow: row };
    }
  } else if (kind === 'tf') {
    if (q.topic === 'bai5') {
      return { table: QUICK_REF_TABLES.vanminh, highlightRow: 3 };
    }
    if (q.topic === 'bai6') {
      let row = 2;
      if (q.id === 3) row = 1;
      else if (q.id === 4) row = 0;
      return { table: QUICK_REF_TABLES.cmcn, highlightRow: row };
    }
  }
  return null;
}

