export type Card = { en: string; vi: string; pronunciation?: string; note?: string };
export type Scenario = { q: string; options: string[]; a: number; why: string };
export type Chapter = { id:number; title:string; subtitle:string; status:string; goal:string; cards:string[][]; scenarios:Scenario[]; matching:string[][] };
export const chapters: Chapter[] = [
  {
    "id": 1,
    "title": "Nền tảng giao tiếp",
    "subtitle": "Chào hỏi, nói lịch sự và xử lý khi chưa nghe rõ",
    "status": "ready",
    "goal": "Biết mở lời, sử dụng từ lịch sự, hỏi câu đơn giản và phản hồi khi chưa nghe rõ khách.",
    "cards": [
      [
        "Hello / Hi",
        "Xin chào",
        "he-lâu / hai",
        "Từ chào hỏi cơ bản."
      ],
      [
        "Please",
        "Vui lòng / nhé",
        "pliiz",
        "Dùng để câu nói lịch sự hơn."
      ],
      [
        "Thank you",
        "Cảm ơn",
        "thenk diu",
        "Dùng để cảm ơn khách."
      ],
      [
        "You're welcome",
        "Không có gì",
        "yo wơ-com",
        "Đáp lại lời cảm ơn."
      ],
      [
        "Excuse me",
        "Xin lỗi / cho phép tôi",
        "ik-skiuz mi",
        "Dùng khi muốn khách chú ý hoặc xin phép."
      ],
      [
        "Sorry",
        "Xin lỗi",
        "so-ri",
        "Dùng khi xin lỗi khách."
      ],
      [
        "Of course",
        "Tất nhiên rồi",
        "ờv co",
        "Cách phản hồi thân thiện."
      ],
      [
        "Certainly",
        "Chắc chắn rồi / dạ được",
        "sơ-tần-li",
        "Cách xác nhận lịch sự."
      ],
      [
        "One moment, please",
        "Vui lòng chờ một chút",
        "wan mô-mần pliiz",
        "Khi cần kiểm tra thông tin."
      ],
      [
        "I understand",
        "Tôi hiểu rồi",
        "ai ân-đờ-stand",
        "Xác nhận đã hiểu khách."
      ],
      [
        "I don't understand",
        "Tôi chưa hiểu",
        "ai đôn ân-đờ-stand",
        "Dùng khi chưa hiểu ý khách."
      ],
      [
        "Could you repeat that?",
        "Bạn có thể nhắc lại không?",
        "kud diu ri-piit đæt",
        "Xin khách nhắc lại."
      ],
      [
        "A little slower, please",
        "Vui lòng nói chậm hơn một chút",
        "ờ li-tồ slâu-ờ pliiz",
        "Xin khách nói chậm hơn."
      ],
      [
        "I’m sorry, could you repeat that?",
        "Xin lỗi, bạn có thể nhắc lại không?",
        "",
        "Mẫu câu cứu nguy khi chưa nghe rõ."
      ],
      [
        "Could you speak a little more slowly, please?",
        "Bạn có thể nói chậm hơn một chút không?",
        "",
        "Xin khách nói chậm hơn."
      ],
      [
        "Let me check that for you.",
        "Để tôi kiểm tra lại giúp bạn.",
        "",
        "Khi cần xác minh thông tin."
      ],
      [
        "One moment, please.",
        "Vui lòng chờ tôi một chút.",
        "",
        "Xin khách chờ trong lúc kiểm tra."
      ],
      [
        "I’ll ask my manager to assist you.",
        "Tôi sẽ nhờ quản lý hỗ trợ bạn.",
        "",
        "Khi cần người phụ trách hỗ trợ."
      ],
      [
        "Do you…?",
        "Bạn có… / Bạn có muốn…?",
        "",
        "Mẫu mở đầu câu hỏi đơn giản."
      ],
      [
        "Would you like…?",
        "Bạn có muốn…? (lịch sự hơn)",
        "",
        "Mẫu hỏi lịch sự."
      ],
      [
        "May I…?",
        "Tôi có thể…?",
        "",
        "Mẫu xin phép."
      ],
      [
        "Could you…?",
        "Bạn có thể…? (lịch sự)",
        "",
        "Mẫu nhờ khách hỗ trợ."
      ]
    ],
    "scenarios": [
      {
        "q": "Bạn không nghe rõ khách vừa nói gì. Bạn nên nói câu nào?",
        "options": [
          "Could you repeat that, please?",
          "Please have a seat.",
          "Your treatment is complete."
        ],
        "a": 0,
        "why": "Xin khách nhắc lại là cách xử lý lịch sự khi chưa nghe rõ."
      },
      {
        "q": "Bạn cần kiểm tra lại thông tin. Bạn nói gì?",
        "options": [
          "Let me check that for you.",
          "I don't understand you.",
          "Please stop now."
        ],
        "a": 0,
        "why": "Câu này có nghĩa: Để tôi kiểm tra lại giúp bạn."
      },
      {
        "q": "Bạn muốn hỏi khách có muốn dùng nước không. Cấu trúc nào phù hợp?",
        "options": [
          "Would you like…?",
          "I don't understand…",
          "I’ll ask my manager…"
        ],
        "a": 0,
        "why": "Would you like…? là mẫu hỏi lịch sự."
      }
    ],
    "matching": [
      [
        "Thank you",
        "Cảm ơn"
      ],
      [
        "One moment, please",
        "Vui lòng chờ một chút"
      ],
      [
        "I understand",
        "Tôi hiểu rồi"
      ],
      [
        "Could you repeat that?",
        "Bạn có thể nhắc lại không?"
      ]
    ]
  },
  {
    "id": 2,
    "title": "Đón tiếp khách & đặt lịch",
    "subtitle": "Chào đón, xác nhận booking và hướng dẫn khách",
    "status": "ready",
    "goal": "Biết chào đón khách, xác nhận lịch hẹn, hướng dẫn khách ngồi chờ và hỏi nhu cầu ban đầu khi khách chưa đặt lịch.",
    "cards": [
      [
        "Welcome to Sorella!",
        "Chào mừng bạn đến Sorella!",
        "",
        "Câu chào đón khách."
      ],
      [
        "Do you have an appointment today?",
        "Hôm nay bạn có lịch hẹn không?",
        "",
        "Xác nhận khách có lịch hẹn."
      ],
      [
        "Yes, I have an appointment at 2 PM.",
        "Có, tôi có lịch hẹn lúc 2 giờ chiều.",
        "",
        "Khách xác nhận lịch hẹn."
      ],
      [
        "Wonderful.",
        "Tuyệt vời.",
        "",
        "Phản hồi thân thiện."
      ],
      [
        "May I have your name, please?",
        "Cho tôi xin tên của bạn nhé?",
        "",
        "Xin tên để kiểm tra booking."
      ],
      [
        "My name is Anna.",
        "Tôi tên Anna.",
        "",
        "Khách giới thiệu tên."
      ],
      [
        "Thank you, Anna. Let me check your booking.",
        "Cảm ơn Anna. Để tôi kiểm tra lịch hẹn nhé.",
        "",
        "Thông báo đang kiểm tra booking."
      ],
      [
        "Everything is confirmed.",
        "Mọi thông tin đã được xác nhận.",
        "",
        "Xác nhận lịch hẹn."
      ],
      [
        "Please have a seat.",
        "Mời bạn ngồi.",
        "",
        "Hướng dẫn khách ngồi chờ."
      ],
      [
        "Would you like some water?",
        "Bạn có muốn dùng chút nước không?",
        "",
        "Mời khách dùng nước."
      ],
      [
        "How may I help you today?",
        "Hôm nay tôi có thể hỗ trợ gì cho bạn?",
        "",
        "Mở đầu khi khách chưa có lịch hẹn."
      ],
      [
        "I’d like to have a facial.",
        "Tôi muốn chăm sóc da mặt.",
        "",
        "Khách nói nhu cầu dịch vụ."
      ],
      [
        "Of course.",
        "Dĩ nhiên rồi.",
        "",
        "Phản hồi lịch sự."
      ],
      [
        "May I ask what your main skin concern is?",
        "Tôi có thể hỏi vấn đề da bạn quan tâm nhất là gì không?",
        "",
        "Hỏi nhu cầu ban đầu."
      ],
      [
        "Our consultant can have a look at your skin and guide you.",
        "Chuyên viên tư vấn có thể kiểm tra da và hướng dẫn bạn.",
        "",
        "Hướng dẫn khách gặp chuyên viên tư vấn."
      ],
      [
        "Let me check our availability for you.",
        "Để tôi kiểm tra khung giờ còn trống giúp bạn.",
        "",
        "Khi khách muốn đổi lịch."
      ],
      [
        "May I help you reschedule?",
        "Tôi có thể hỗ trợ bạn đổi lịch không?",
        "",
        "Câu luyện tập đổi lịch."
      ],
      [
        "Appointment",
        "Lịch hẹn",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Booking",
        "Đặt lịch",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Reservation",
        "Đặt chỗ / lịch hẹn",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Reception",
        "Quầy lễ tân",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Receptionist",
        "Nhân viên lễ tân",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Availability",
        "Khung giờ còn trống",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Available time slot",
        "Khung giờ còn trống",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Fully booked",
        "Đã kín lịch",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Walk-in customer",
        "Khách không đặt lịch trước",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Guest",
        "Khách",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Full name",
        "Họ và tên",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Contact number",
        "Số điện thoại liên hệ",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Confirmation",
        "Sự xác nhận",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Reschedule",
        "Đổi lịch",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Cancel an appointment",
        "Hủy lịch hẹn",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Waiting area",
        "Khu vực chờ",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Consultation",
        "Buổi tư vấn",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Skin concern",
        "Vấn đề da quan tâm",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Service menu",
        "Danh mục dịch vụ",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Check the booking",
        "Kiểm tra lịch đặt",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Our therapist will be with you shortly.",
        "Kỹ thuật viên sẽ đến hỗ trợ bạn ngay.",
        "",
        "Thông báo khách chờ kỹ thuật viên."
      ],
      [
        "Everything is confirmed. Please have a seat.",
        "Mọi thông tin đã được xác nhận. Mời bạn ngồi.",
        "",
        "Xác nhận booking và hướng dẫn khách."
      ],
      [
        "Let me check your booking.",
        "Để tôi kiểm tra lịch hẹn của bạn.",
        "",
        "Kiểm tra thông tin đặt lịch."
      ]
    ],
    "scenarios": [
      {
        "q": "Khách bước vào spa và chưa nói rõ nhu cầu. Bạn nên mở lời thế nào?",
        "options": [
          "Please follow the aftercare instructions.",
          "How may I help you today?",
          "Is the pressure okay?"
        ],
        "a": 1,
        "why": "Đây là câu hỏi mở đầu tại quầy lễ tân."
      },
      {
        "q": "Khách xác nhận có lịch lúc 2 PM. Bạn cần xin thông tin gì để kiểm tra?",
        "options": [
          "May I have your name, please?",
          "Would you like an extra blanket?",
          "May I cleanse your face now?"
        ],
        "a": 0,
        "why": "Xin tên khách để kiểm tra booking."
      },
      {
        "q": "Bạn cần kiểm tra lịch đặt trước khi xác nhận. Câu nào phù hợp?",
        "options": [
          "Everything is cancelled.",
          "I’ll stop the treatment.",
          "Let me check your booking."
        ],
        "a": 2,
        "why": "Không xác nhận trước khi kiểm tra booking."
      },
      {
        "q": "Khách đang chờ ở quầy. Bạn mời khách ngồi thế nào?",
        "options": [
          "Please leave now.",
          "Please have a seat.",
          "Please stand here."
        ],
        "a": 1,
        "why": "Đây là cách mời khách ngồi lịch sự."
      },
      {
        "q": "Bạn muốn hỏi khách có muốn dùng nước không. Chọn câu phù hợp.",
        "options": [
          "Would you like some water?",
          "Do you have any allergies?",
          "Is the temperature comfortable?"
        ],
        "a": 0,
        "why": "Đây là câu mời khách dùng nước."
      },
      {
        "q": "Khách muốn làm facial nhưng chưa đặt lịch. Bạn nên làm gì?",
        "options": [
          "Confirm a booking without checking.",
          "Promise an immediate treatment slot.",
          "Ask about their main skin concern and guide them to the consultant."
        ],
        "a": 2,
        "why": "Khách chưa đặt lịch cần được hỏi nhu cầu và hướng dẫn đúng người."
      },
      {
        "q": "Khách muốn đổi lịch. Bạn nên nói gì?",
        "options": [
          "The treatment is complete.",
          "Let me check our availability for you.",
          "Everything is confirmed."
        ],
        "a": 1,
        "why": "Cần kiểm tra lịch trống trước khi trả lời."
      },
      {
        "q": "Khách đến sớm 20 phút. Bạn nên làm gì trước?",
        "options": [
          "Welcome the guest, confirm their name and check the booking.",
          "Tell them the treatment is ready without checking.",
          "Ask them to leave and return later."
        ],
        "a": 0,
        "why": "Tình huống đóng vai của tài liệu yêu cầu chào khách, xác nhận tên và mời chờ."
      },
      {
        "q": "Khách hỏi có thể đặt lịch vào một khung giờ cụ thể không, nhưng bạn chưa kiểm tra lịch. Bạn nói gì?",
        "options": [
          "That time is definitely available.",
          "We are always available.",
          "Let me check our availability for you."
        ],
        "a": 2,
        "why": "Không tự xác nhận slot khi chưa kiểm tra."
      },
      {
        "q": "Khách nói: “I’d like to have a facial.” Bạn nên hỏi gì để tìm hiểu nhu cầu?",
        "options": [
          "Would you like me to stop?",
          "May I ask what your main skin concern is?",
          "Is the pressure okay?"
        ],
        "a": 1,
        "why": "Câu hỏi giúp xác định mối quan tâm chính của khách."
      },
      {
        "q": "Bạn đã kiểm tra và lịch hẹn được xác nhận. Câu nào phù hợp?",
        "options": [
          "Everything is confirmed.",
          "I don't understand.",
          "I’ll report this incident."
        ],
        "a": 0,
        "why": "Câu xác nhận booking đã được kiểm tra."
      },
      {
        "q": "Bạn cần báo khách kỹ thuật viên sẽ đến hỗ trợ sớm. Chọn câu đúng.",
        "options": [
          "Our manager will refund you shortly.",
          "Your skin will recover shortly.",
          "Our therapist will be with you shortly."
        ],
        "a": 2,
        "why": "Đây là câu có trong danh sách 8 câu nhân viên cần nói thành thạo."
      },
      {
        "q": "Khách hỏi quầy lễ tân ở đâu. Từ nào chỉ quầy lễ tân?",
        "options": [
          "Waiting area",
          "Reception",
          "Treatment bed"
        ],
        "a": 1,
        "why": "Reception là quầy lễ tân."
      },
      {
        "q": "Khách hỏi nơi ngồi chờ. Từ nào phù hợp?",
        "options": [
          "Waiting area",
          "Treatment area",
          "Service menu"
        ],
        "a": 0,
        "why": "Waiting area là khu vực chờ."
      },
      {
        "q": "Khách muốn hủy lịch. Từ nào diễn tả hành động này?",
        "options": [
          "Reschedule",
          "Confirm",
          "Cancel"
        ],
        "a": 2,
        "why": "Cancel có nghĩa là hủy."
      },
      {
        "q": "Khách muốn chuyển lịch sang ngày khác. Từ nào phù hợp?",
        "options": [
          "Accommodate",
          "Reschedule",
          "Cancel"
        ],
        "a": 1,
        "why": "Reschedule là đổi lịch."
      },
      {
        "q": "Bạn cần xin số điện thoại khách. Cụm từ nào phù hợp?",
        "options": [
          "Phone number",
          "Treatment steps",
          "Skin concern"
        ],
        "a": 0,
        "why": "Phone number là số điện thoại."
      },
      {
        "q": "Khách không có booking và đến trực tiếp. Cụm từ nào mô tả khách này?",
        "options": [
          "Fully booked guest",
          "Confirmed therapist",
          "Walk-in customer"
        ],
        "a": 2,
        "why": "Walk-in customer là khách đến trực tiếp không đặt lịch."
      },
      {
        "q": "Khách hỏi lịch đã được xác nhận chưa. Từ nào diễn tả sự xác nhận?",
        "options": [
          "Discomfort",
          "Confirmation",
          "Cancellation"
        ],
        "a": 1,
        "why": "Confirmation là sự xác nhận."
      },
      {
        "q": "Sau khi xác nhận booking, bạn nên hướng dẫn khách làm gì?",
        "options": [
          "Please have a seat. Would you like some water?",
          "Please leave immediately.",
          "Let me stop the treatment."
        ],
        "a": 0,
        "why": "Phù hợp với flow đón tiếp trong hội thoại mẫu."
      }
    ],
    "matching": [
      [
        "Appointment",
        "Lịch hẹn"
      ],
      [
        "Reservation",
        "Đặt chỗ / đặt lịch"
      ],
      [
        "Guest / Client",
        "Khách hàng"
      ],
      [
        "Reception",
        "Quầy lễ tân"
      ],
      [
        "Treatment room",
        "Phòng điều trị / phòng dịch vụ"
      ],
      [
        "Waiting area",
        "Khu vực chờ"
      ],
      [
        "Name",
        "Tên"
      ],
      [
        "Phone number",
        "Số điện thoại"
      ],
      [
        "Available",
        "Còn trống / có thể sắp xếp"
      ],
      [
        "Fully booked",
        "Đã kín lịch"
      ],
      [
        "Reschedule",
        "Đổi lịch"
      ],
      [
        "Cancel",
        "Hủy"
      ],
      [
        "Refreshments",
        "Đồ uống / đồ ăn nhẹ"
      ],
      [
        "Please have a seat",
        "Mời bạn ngồi"
      ],
      [
        "Receptionist",
        "Nhân viên lễ tân"
      ],
      [
        "Availability",
        "Khả năng sắp xếp / lịch trống"
      ],
      [
        "Available time slot",
        "Khung giờ còn trống"
      ],
      [
        "Walk-in customer",
        "Khách đến trực tiếp không đặt lịch"
      ],
      [
        "Confirmation",
        "Xác nhận"
      ],
      [
        "Skin concern",
        "Vấn đề da quan tâm"
      ]
    ]
  },
  {
    "id": 3,
    "title": "Tư vấn tình trạng da cơ bản",
    "subtitle": "Hỏi nhu cầu, hiểu mô tả da và ghi nhận thông tin",
    "status": "ready",
    "goal": "Biết hỏi khách về mối quan tâm chính, hiểu từ mô tả da và chuyển thông tin cho chuyên viên phụ trách. Nhân viên chỉ mô tả và ghi nhận; không tự chẩn đoán hoặc cam kết kết quả.",
    "cards": [
      [
        "Oily skin",
        "Da dầu",
        "",
        "Your skin looks oily. – Da bạn có vẻ dầu."
      ],
      [
        "Dry skin",
        "Da khô",
        "",
        "Is your skin usually dry? – Da bạn thường khô không?"
      ],
      [
        "Combination skin",
        "Da hỗn hợp",
        "",
        "Do you have combination skin? – Da bạn thuộc loại hỗn hợp không?"
      ],
      [
        "Sensitive skin",
        "Da nhạy cảm",
        "",
        "Is your skin sensitive? – Da bạn có da nhạy cảm không?"
      ],
      [
        "Normal skin",
        "Da thường",
        "",
        ""
      ],
      [
        "Dehydrated skin",
        "Da thiếu nước",
        "",
        "Dehydrated skin can feel tight. – Da thiếu nước có thể có cảm giác căng."
      ],
      [
        "Acne",
        "Mụn trứng cá / mụn",
        "",
        ""
      ],
      [
        "Hidden acne",
        "Mụn ẩn",
        "",
        ""
      ],
      [
        "Whiteheads",
        "Mụn đầu trắng",
        "",
        ""
      ],
      [
        "Blackheads",
        "Mụn đầu đen",
        "",
        ""
      ],
      [
        "Enlarged pores",
        "Lỗ chân lông to",
        "",
        ""
      ],
      [
        "Pigmentation",
        "Tăng sắc tố",
        "",
        ""
      ],
      [
        "Melasma",
        "Nám",
        "",
        ""
      ],
      [
        "Freckles",
        "Tàn nhang",
        "",
        ""
      ],
      [
        "Acne scars",
        "Sẹo mụn",
        "",
        ""
      ],
      [
        "Uneven skin tone",
        "Da không đều màu",
        "",
        ""
      ],
      [
        "Dull skin",
        "Da xỉn màu",
        "",
        ""
      ],
      [
        "Fine lines",
        "Nếp nhăn nhỏ",
        "",
        ""
      ],
      [
        "Sagging skin",
        "Da chảy xệ",
        "",
        ""
      ],
      [
        "Redness",
        "Tình trạng đỏ da",
        "",
        ""
      ],
      [
        "Irritation",
        "Kích ứng",
        "",
        ""
      ],
      [
        "What is your main skin concern?",
        "Vấn đề da bạn quan tâm nhất là gì?",
        "",
        "Câu hỏi khai thác nhu cầu."
      ],
      [
        "What would you most like to improve today?",
        "Hôm nay bạn muốn cải thiện điều gì nhất?",
        "",
        "Câu hỏi xác định mục tiêu."
      ],
      [
        "How long have you had this concern?",
        "Bạn gặp tình trạng này bao lâu rồi?",
        "",
        "Hỏi thời gian xuất hiện."
      ],
      [
        "Have you had any treatments before?",
        "Trước đây bạn đã từng thực hiện treatment nào chưa?",
        "",
        "Hỏi tiền sử treatment."
      ],
      [
        "Is your skin sensitive or irritated recently?",
        "Gần đây da bạn có nhạy cảm hoặc kích ứng không?",
        "",
        "Hỏi tình trạng gần đây."
      ],
      [
        "Are you currently using any skincare products?",
        "Hiện tại bạn có đang sử dụng sản phẩm chăm sóc da nào không?",
        "",
        "Hỏi sản phẩm đang dùng."
      ],
      [
        "Do you have any known allergies?",
        "Bạn có dị ứng nào đã biết không?",
        "",
        "Ghi nhận dị ứng."
      ],
      [
        "I’m concerned about my acne.",
        "Tôi đang lo lắng về tình trạng mụn.",
        "",
        "Cách khách mô tả vấn đề da."
      ],
      [
        "My skin feels dry and tight.",
        "Da tôi cảm thấy khô và căng.",
        "",
        "Cách khách mô tả cảm giác da."
      ],
      [
        "I have enlarged pores around my nose.",
        "Tôi có lỗ chân lông to quanh vùng mũi.",
        "",
        "Cách khách mô tả vấn đề da."
      ],
      [
        "I have some dark spots on my cheeks.",
        "Tôi có một vài đốm sẫm màu ở hai bên má.",
        "",
        "Cách khách mô tả vấn đề da."
      ],
      [
        "My skin looks dull and uneven.",
        "Da tôi trông xỉn màu và không đều.",
        "",
        "Cách khách mô tả vấn đề da."
      ],
      [
        "Before recommending a treatment, I’d love to understand more about your current concerns.",
        "Trước khi đề xuất liệu trình, tôi muốn tìm hiểu thêm về những vấn đề da bạn đang quan tâm.",
        "",
        "Mở đầu hội thoại tư vấn."
      ],
      [
        "Thank you for sharing. I’ll note that down for our consultant.",
        "Cảm ơn bạn đã chia sẻ. Tôi sẽ ghi lại thông tin này để chuyên viên tư vấn hỗ trợ.",
        "",
        "Ghi nhận và chuyển thông tin."
      ],
      [
        "I’ll note that down for our consultant.",
        "Tôi sẽ ghi lại thông tin này để chuyên viên tư vấn hỗ trợ.",
        "",
        "Câu xác nhận sau khi nghe khách chia sẻ."
      ]
    ],
    "scenarios": [
      {
        "q": "Khách nói: “My skin feels dry and tight.” Khách đang mô tả điều gì?",
        "options": [
          "Da khô và căng",
          "Da dầu và bóng",
          "Da bị sưng"
        ],
        "a": 0,
        "why": "Dry = khô; tight = căng."
      },
      {
        "q": "Bạn cần hỏi mối quan tâm chính của khách. Chọn câu đúng.",
        "options": [
          "What is your main skin concern?",
          "Would you like some water?",
          "May I begin the treatment?"
        ],
        "a": 0,
        "why": "Đây là câu hỏi trực tiếp về vấn đề da khách quan tâm."
      },
      {
        "q": "Khách nói: “I’m concerned about acne and enlarged pores.” Bạn cần hỏi thêm điều gì?",
        "options": [
          "How long have you had this concern?",
          "Would you like an extra blanket?",
          "Please have a seat."
        ],
        "a": 0,
        "why": "Câu hỏi về thời gian khách gặp tình trạng nằm trong phần khai thác nhu cầu."
      },
      {
        "q": "Sau khi nghe khách chia sẻ, bạn nên phản hồi thế nào?",
        "options": [
          "Thank you for sharing. I’ll note that down for our consultant.",
          "I guarantee the result.",
          "You definitely need this treatment."
        ],
        "a": 0,
        "why": "Nhân viên ghi nhận thông tin để chuyên viên đánh giá, không tự chẩn đoán hoặc cam kết kết quả."
      },
      {
        "q": "Theo mẹo nhớ nhanh của Chương 3, 3 bước hỏi khách là gì?",
        "options": [
          "ASK – LISTEN – NOTE",
          "SELL – PROMISE – CLOSE",
          "TELL – ASK – DO"
        ],
        "a": 0,
        "why": "ASK: hỏi; LISTEN: lắng nghe; NOTE: ghi nhận."
      }
    ],
    "matching": [
      [
        "Oily skin",
        "Da dầu"
      ],
      [
        "Sensitive skin",
        "Da nhạy cảm"
      ],
      [
        "Dehydrated skin",
        "Da thiếu nước"
      ],
      [
        "Enlarged pores",
        "Lỗ chân lông to"
      ],
      [
        "Uneven skin tone",
        "Da không đều màu"
      ],
      [
        "Fine lines",
        "Nếp nhăn nhỏ"
      ]
    ]
  },
  {
    "id": 4,
    "title": "Từ vựng & kiến thức dịch vụ",
    "subtitle": "Facial, mụn, peel, mesotherapy, HIFU và các dịch vụ khác",
    "status": "ready",
    "goal": "Hiểu và sử dụng đúng tên dịch vụ, thuật ngữ cơ bản và cách giải thích ngắn gọn cho khách nước ngoài. Đây là tài liệu ngôn ngữ giao tiếp, không thay thế SOP chuyên môn.",
    "cards": [
      [
        "Facial treatment",
        "Liệu trình chăm sóc da mặt",
        "",
        "Facial = chăm sóc da mặt."
      ],
      [
        "Deep cleansing",
        "Làm sạch sâu",
        "",
        "Deep = sâu; cleansing = làm sạch."
      ],
      [
        "Makeup removal",
        "Tẩy trang",
        "",
        "Remove makeup = tẩy trang."
      ],
      [
        "Cleanser",
        "Sữa rửa mặt / sản phẩm làm sạch",
        "",
        "Cleanse = làm sạch."
      ],
      [
        "Excess oil",
        "Dầu thừa",
        "",
        "Excess = dư thừa."
      ],
      [
        "Clogged pores",
        "Lỗ chân lông bị bít tắc",
        "",
        "Clogged = tắc nghẽn."
      ],
      [
        "Blackheads",
        "Mụn đầu đen",
        "",
        ""
      ],
      [
        "Whiteheads",
        "Mụn đầu trắng",
        "",
        ""
      ],
      [
        "Exfoliation",
        "Tẩy tế bào chết",
        "",
        ""
      ],
      [
        "Hydration",
        "Cấp nước / cấp ẩm",
        "",
        ""
      ],
      [
        "Soothing",
        "Làm dịu",
        "",
        ""
      ],
      [
        "Skin barrier",
        "Hàng rào bảo vệ da",
        "",
        ""
      ],
      [
        "Toner",
        "Nước cân bằng",
        "",
        ""
      ],
      [
        "Mask",
        "Mặt nạ",
        "",
        ""
      ],
      [
        "Moisturizer",
        "Kem dưỡng ẩm",
        "",
        ""
      ],
      [
        "Acne-prone skin",
        "Da dễ nổi mụn",
        "",
        ""
      ],
      [
        "Comedones",
        "Nhân mụn / tổn thương nhân trứng cá",
        "",
        ""
      ],
      [
        "Closed comedones",
        "Mụn đầu trắng / nhân kín",
        "",
        ""
      ],
      [
        "Open comedones",
        "Mụn đầu đen / nhân hở",
        "",
        ""
      ],
      [
        "Inflammatory acne",
        "Mụn viêm",
        "",
        ""
      ],
      [
        "Papule",
        "Sẩn viêm",
        "",
        "Nốt gồ đỏ, không thấy mủ rõ."
      ],
      [
        "Pustule",
        "Mụn mủ",
        "",
        "Có đầu mủ."
      ],
      [
        "Acne marks",
        "Thâm sau mụn",
        "",
        ""
      ],
      [
        "Acne scars",
        "Sẹo mụn",
        "",
        ""
      ],
      [
        "Congestion",
        "Tình trạng bít tắc",
        "",
        ""
      ],
      [
        "Extraction",
        "Lấy nhân mụn",
        "",
        ""
      ],
      [
        "Sterile / Sterility",
        "Vô khuẩn / tính vô khuẩn",
        "",
        ""
      ],
      [
        "Chemical peel",
        "Peel hóa học / thay da hóa học",
        "",
        ""
      ],
      [
        "Peeling solution",
        "Dung dịch peel",
        "",
        ""
      ],
      [
        "Skin renewal",
        "Tái tạo bề mặt da",
        "",
        ""
      ],
      [
        "Dead skin cells",
        "Tế bào da chết",
        "",
        ""
      ],
      [
        "Skin texture",
        "Kết cấu / bề mặt da",
        "",
        ""
      ],
      [
        "Neutralization",
        "Trung hòa",
        "",
        ""
      ],
      [
        "Neutralizing solution",
        "Dung dịch trung hòa",
        "",
        ""
      ],
      [
        "Erythema",
        "Ban đỏ / đỏ da",
        "",
        ""
      ],
      [
        "Frosting",
        "Hiện tượng frosting trong peel",
        "",
        ""
      ],
      [
        "Sun sensitivity",
        "Độ nhạy cảm với ánh nắng",
        "",
        ""
      ],
      [
        "Skin recovery",
        "Quá trình phục hồi da",
        "",
        ""
      ],
      [
        "Mesotherapy",
        "Mesotherapy / liệu pháp meso",
        "",
        ""
      ],
      [
        "Skin booster",
        "Liệu pháp cải thiện chất lượng da / skin booster",
        "",
        ""
      ],
      [
        "Infusion",
        "Đưa truyền / truyền dưỡng chất (theo tên dịch vụ)",
        "",
        ""
      ],
      [
        "Active ingredients",
        "Hoạt chất",
        "",
        ""
      ],
      [
        "Skin regeneration",
        "Tái tạo da",
        "",
        ""
      ],
      [
        "Skin repair",
        "Phục hồi da",
        "",
        ""
      ],
      [
        "Elasticity",
        "Độ đàn hồi",
        "",
        ""
      ],
      [
        "Skin quality",
        "Chất lượng da",
        "",
        ""
      ],
      [
        "Dermis",
        "Lớp trung bì",
        "",
        ""
      ],
      [
        "Customized protocol",
        "Phác đồ cá nhân hóa",
        "",
        ""
      ],
      [
        "HIFU",
        "Sóng siêu âm hội tụ cường độ cao",
        "",
        "Viết tắt của High-Intensity Focused Ultrasound."
      ],
      [
        "Non-invasive",
        "Không xâm lấn",
        "",
        ""
      ],
      [
        "Lifting",
        "Nâng cơ / nâng đường nét",
        "",
        ""
      ],
      [
        "Skin tightening",
        "Làm săn chắc da",
        "",
        ""
      ],
      [
        "Collagen stimulation",
        "Kích thích collagen",
        "",
        ""
      ],
      [
        "Collagen remodeling",
        "Tái cấu trúc collagen",
        "",
        ""
      ],
      [
        "Facial contour",
        "Đường nét / đường viền gương mặt",
        "",
        ""
      ],
      [
        "Skin laxity",
        "Tình trạng da chùng nhão",
        "",
        ""
      ],
      [
        "Treatment mapping",
        "Lập bản đồ vùng điều trị",
        "",
        ""
      ],
      [
        "Treatment depth",
        "Độ sâu điều trị",
        "",
        ""
      ],
      [
        "Energy level",
        "Mức năng lượng",
        "",
        ""
      ],
      [
        "Pigmentation",
        "Tăng sắc tố",
        "",
        ""
      ],
      [
        "Hyperpigmentation",
        "Tăng sắc tố da",
        "",
        ""
      ],
      [
        "Melasma",
        "Nám",
        "",
        ""
      ],
      [
        "Freckles",
        "Tàn nhang",
        "",
        ""
      ],
      [
        "Dark spots",
        "Đốm sẫm màu",
        "",
        ""
      ],
      [
        "Sun spots",
        "Đốm sắc tố do nắng",
        "",
        ""
      ],
      [
        "Post-inflammatory hyperpigmentation (PIH)",
        "Tăng sắc tố sau viêm",
        "",
        ""
      ],
      [
        "Uneven skin tone",
        "Da không đều màu",
        "",
        ""
      ],
      [
        "Sun protection",
        "Bảo vệ da khỏi ánh nắng",
        "",
        ""
      ],
      [
        "Lymphatic system",
        "Hệ bạch huyết",
        "",
        ""
      ],
      [
        "Lymphatic drainage",
        "Dẫn lưu bạch huyết",
        "",
        ""
      ],
      [
        "Facial puffiness",
        "Tình trạng mặt sưng phù",
        "",
        ""
      ],
      [
        "Facial sculpting",
        "Tạo hình / định hình gương mặt",
        "",
        ""
      ],
      [
        "Jawline",
        "Đường viền hàm",
        "",
        ""
      ],
      [
        "Muscle tension",
        "Căng cứng cơ",
        "",
        ""
      ],
      [
        "Muscle release",
        "Giải phóng căng cơ",
        "",
        ""
      ],
      [
        "Personalized skincare",
        "Chăm sóc da cá nhân hóa",
        "",
        ""
      ],
      [
        "Loss of facial definition",
        "Mất đường nét gương mặt",
        "",
        ""
      ],
      [
        "Hair removal",
        "Triệt lông / loại bỏ lông",
        "",
        ""
      ],
      [
        "Hair reduction",
        "Giảm lông",
        "",
        ""
      ],
      [
        "Long-term hair reduction",
        "Giảm lông lâu dài",
        "",
        ""
      ],
      [
        "Diode laser",
        "Laser Diode",
        "",
        ""
      ],
      [
        "Intense Pulsed Light (IPL)",
        "Ánh sáng xung cường độ cao",
        "",
        "IPL không phải laser."
      ],
      [
        "Hair follicle",
        "Nang lông",
        "",
        ""
      ],
      [
        "Hair growth cycle",
        "Chu kỳ phát triển của lông",
        "",
        ""
      ],
      [
        "Melanin",
        "Melanin / sắc tố",
        "",
        ""
      ],
      [
        "Wavelength",
        "Bước sóng",
        "",
        ""
      ],
      [
        "Treatment area",
        "Vùng điều trị",
        "",
        ""
      ],
      [
        "Patch test / Test spot",
        "Thử điểm",
        "",
        ""
      ],
      [
        "Sunburn",
        "Cháy nắng",
        "",
        ""
      ],
      [
        "Protective eyewear",
        "Kính bảo hộ mắt",
        "",
        ""
      ],
      [
        "This facial focuses on deep cleansing and hydration.",
        "Liệu trình facial này tập trung làm sạch sâu và cấp ẩm.",
        "",
        "Mẫu câu giải thích facial."
      ],
      [
        "Please let me know if your skin feels uncomfortable.",
        "Hãy cho tôi biết nếu da bạn cảm thấy khó chịu.",
        "",
        "Câu nhắc khách báo khi khó chịu."
      ],
      [
        "The treatment plan will be customized to your skin condition.",
        "Phác đồ sẽ được cá nhân hóa theo tình trạng da của bạn.",
        "",
        "Mẫu câu tư vấn."
      ],
      [
        "Your treatment areas will be mapped individually.",
        "Các vùng điều trị sẽ được lập bản đồ riêng cho bạn.",
        "",
        "Mẫu câu giải thích HIFU."
      ],
      [
        "Which area would you like to treat?",
        "Bạn muốn thực hiện ở vùng nào?",
        "",
        "Câu hỏi dùng khi tư vấn hair removal."
      ]
    ],
    "scenarios": [
      {
        "q": "Khách hỏi: “Is IPL a laser?” Bạn nên hiểu và trả lời theo tài liệu thế nào?",
        "options": [
          "No. IPL is Intense Pulsed Light, not a laser.",
          "Yes, IPL and Diode are the same.",
          "IPL means intensive laser peel."
        ],
        "a": 0,
        "why": "Tài liệu Chương 4 nhấn mạnh IPL không phải laser."
      },
      {
        "q": "“Clogged pores” có nghĩa là gì?",
        "options": [
          "Lỗ chân lông bị bít tắc",
          "Nếp nhăn nhỏ",
          "Da chảy xệ"
        ],
        "a": 0,
        "why": "Clogged pores = lỗ chân lông bị bít tắc."
      },
      {
        "q": "Khách hỏi về mức năng lượng hoặc độ sâu HIFU. KTV nên làm gì?",
        "options": [
          "Chuyển chuyên viên/người phụ trách chuyên môn",
          "Tự chọn thông số",
          "Cam kết kết quả"
        ],
        "a": 0,
        "why": "Các câu hỏi kỹ thuật cần chuyển người phụ trách chuyên môn."
      },
      {
        "q": "“Lymphatic drainage” là gì?",
        "options": [
          "Dẫn lưu bạch huyết",
          "Tẩy tế bào chết",
          "Triệt lông"
        ],
        "a": 0,
        "why": "Đây là thuật ngữ trong nhóm Thanh Diện."
      }
    ],
    "matching": [
      [
        "Deep cleansing",
        "Làm sạch sâu"
      ],
      [
        "Skin barrier",
        "Hàng rào bảo vệ da"
      ],
      [
        "Skin booster",
        "Liệu pháp cải thiện chất lượng da"
      ],
      [
        "Skin laxity",
        "Tình trạng da chùng nhão"
      ],
      [
        "Lymphatic drainage",
        "Dẫn lưu bạch huyết"
      ],
      [
        "Hair follicle",
        "Nang lông"
      ]
    ]
  },
  {
    "id": 5,
    "title": "Giao tiếp trong quá trình treatment",
    "subtitle": "Thông báo, xin phép và kiểm tra cảm giác của khách",
    "status": "ready",
    "goal": "Biết nói đúng lúc, xin phép trước khi thao tác, theo dõi cảm nhận và tạo cảm giác an tâm cho khách.",
    "cards": [
      [
        "Before we begin, I’ll briefly explain the treatment steps.",
        "Trước khi bắt đầu, tôi sẽ giải thích ngắn gọn các bước của liệu trình.",
        "",
        "Mở đầu trước treatment."
      ],
      [
        "Today, we’ll focus on your main skin concerns.",
        "Hôm nay, chúng ta sẽ tập trung vào những vấn đề da bạn quan tâm nhất.",
        "",
        "Giới thiệu mục tiêu buổi treatment."
      ],
      [
        "Please let me know if you have any questions.",
        "Hãy cho tôi biết nếu bạn có bất kỳ câu hỏi nào.",
        "",
        "Mời khách đặt câu hỏi."
      ],
      [
        "Are you comfortable lying in this position?",
        "Bạn nằm ở tư thế này có thoải mái không?",
        "",
        "Kiểm tra tư thế."
      ],
      [
        "Would you like an extra blanket?",
        "Bạn có muốn thêm chăn không?",
        "",
        "Hỏi nhu cầu của khách."
      ],
      [
        "May I begin the treatment?",
        "Tôi có thể bắt đầu liệu trình được chưa?",
        "",
        "Xin phép bắt đầu."
      ],
      [
        "May I cleanse your face now?",
        "Tôi có thể làm sạch mặt cho bạn bây giờ không?",
        "",
        "Xin phép trước thao tác."
      ],
      [
        "I’m going to work on this area first. Is that okay?",
        "Tôi sẽ thao tác vùng này trước. Như vậy có được không?",
        "",
        "Thông báo vùng thao tác và xin phép."
      ],
      [
        "You can ask me to stop at any time.",
        "Bạn có thể yêu cầu tôi dừng bất cứ lúc nào.",
        "",
        "Tôn trọng quyền yêu cầu dừng."
      ],
      [
        "Of course. I’ll stop now.",
        "Tất nhiên rồi. Tôi sẽ dừng ngay.",
        "",
        "Khi khách yêu cầu dừng."
      ],
      [
        "Are you comfortable?",
        "Bạn có thoải mái không?",
        "",
        "Kiểm tra cảm nhận."
      ],
      [
        "Is the pressure okay?",
        "Lực tay như vậy đã phù hợp chưa?",
        "",
        "Kiểm tra lực tay."
      ],
      [
        "Is the temperature comfortable?",
        "Nhiệt độ như vậy có dễ chịu không?",
        "",
        "Kiểm tra nhiệt độ."
      ],
      [
        "Does your skin feel too warm?",
        "Da bạn có cảm thấy nóng quá không?",
        "",
        "Kiểm tra cảm giác nóng."
      ],
      [
        "Are you feeling any discomfort?",
        "Bạn có cảm thấy khó chịu ở đâu không?",
        "",
        "Kiểm tra khó chịu."
      ],
      [
        "Would you like me to adjust the pressure?",
        "Bạn có muốn tôi điều chỉnh lực tay không?",
        "",
        "Đề nghị điều chỉnh."
      ],
      [
        "Please tell me if anything feels uncomfortable.",
        "Hãy báo cho tôi nếu có bất kỳ điều gì khiến bạn khó chịu.",
        "",
        "Nhắc khách phản hồi."
      ],
      [
        "I’ll start by cleansing your skin.",
        "Tôi sẽ bắt đầu bằng bước làm sạch da.",
        "",
        "Câu chuyển bước."
      ],
      [
        "I’m going to remove your makeup first.",
        "Tôi sẽ tẩy trang trước.",
        "",
        "Câu chuyển bước."
      ],
      [
        "I’ll apply a mask now. Please relax.",
        "Tôi sẽ đắp mặt nạ. Bạn cứ thư giãn nhé.",
        "",
        "Câu chuyển bước."
      ],
      [
        "I’ll make it gentler. Is this better?",
        "Tôi sẽ thao tác nhẹ nhàng hơn. Như vậy đã dễ chịu hơn chưa?",
        "",
        "Khi khách thấy lực tay mạnh."
      ],
      [
        "Treatment steps",
        "Các bước liệu trình",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Skin concerns",
        "Các vấn đề da",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Treatment room",
        "Phòng treatment",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Treatment bed",
        "Giường treatment",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Position",
        "Tư thế",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Comfortable",
        "Thoải mái",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Extra blanket",
        "Chăn thêm",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Cleanse",
        "Làm sạch",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Cleanser",
        "Sản phẩm làm sạch",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Makeup removal",
        "Tẩy trang",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Treatment area",
        "Vùng điều trị",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Pressure",
        "Lực tay / áp lực",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Temperature",
        "Nhiệt độ",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Discomfort",
        "Cảm giác khó chịu",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Adjust",
        "Điều chỉnh",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Gentle",
        "Nhẹ nhàng",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Apply",
        "Thoa / đắp",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Remove",
        "Loại bỏ / lấy đi",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Mask",
        "Mặt nạ",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Pause the treatment",
        "Tạm dừng liệu trình",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "I’ll make sure you’re comfortable before we start.",
        "Tôi sẽ đảm bảo bạn thoải mái trước khi bắt đầu.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "Would you be comfortable if I adjusted the towel?",
        "Bạn có thoải mái nếu tôi điều chỉnh khăn không?",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "I’d like to explain this step before proceeding.",
        "Tôi muốn giải thích bước này trước khi thực hiện.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "You may feel mild tingling during this step.",
        "Bạn có thể cảm thấy châm chích nhẹ ở bước này.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "I’ll explain the next step before we proceed.",
        "Tôi sẽ giải thích bước tiếp theo trước khi thực hiện.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "We’ll follow the personalized treatment mapping.",
        "Chúng tôi sẽ thực hiện theo bản đồ điều trị cá nhân hóa.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "I’ll begin with gentle movements around this area.",
        "Tôi sẽ bắt đầu bằng những thao tác nhẹ nhàng quanh vùng này.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "The treatment is now complete. Please take your time.",
        "Liệu trình đã hoàn tất. Bạn cứ từ từ nhé.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "I’m sorry. I’ll stop and check.",
        "Tôi xin lỗi. Tôi sẽ dừng lại và kiểm tra.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "I’ll stop for a moment and check.",
        "Tôi sẽ dừng lại một chút để kiểm tra.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "Of course. I’ll make it gentler.",
        "Tất nhiên rồi. Tôi sẽ điều chỉnh nhẹ nhàng hơn.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "Thank you for telling me. I’ll stop.",
        "Cảm ơn bạn đã cho tôi biết. Tôi sẽ dừng lại.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "Before we begin, I’ll explain the treatment steps. We’ll start with cleansing, followed by the steps selected for your skin condition.",
        "Trước khi bắt đầu, tôi sẽ giải thích các bước của liệu trình. Chúng ta sẽ bắt đầu với bước làm sạch, sau đó là các bước được lựa chọn theo tình trạng da của bạn.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "Of course. I’ll explain each step before proceeding. Please let me know if you feel uncomfortable at any time.",
        "Tất nhiên. Tôi sẽ giải thích từng bước trước khi thực hiện. Vui lòng cho tôi biết bất cứ khi nào bạn cảm thấy không thoải mái.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "Thank you for telling me. I’ll stop for a moment and check your skin. Please let me know if the sensation continues.",
        "Cảm ơn bạn đã cho tôi biết. Tôi sẽ dừng lại một chút và kiểm tra da. Vui lòng cho tôi biết nếu cảm giác này tiếp tục.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "You’re welcome.",
        "Không có gì.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "I’ll inform the person in charge so we can follow the appropriate procedure.",
        "Tôi sẽ thông báo cho người phụ trách để chúng tôi thực hiện theo quy trình phù hợp.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "Of course. I’ll stop now. Are you comfortable? I’ll let the manager know and assist you.",
        "Tất nhiên. Tôi sẽ dừng ngay. Bạn có thoải mái không? Tôi sẽ báo quản lý và hỗ trợ bạn.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ]
    ],
    "scenarios": [
      {
        "q": "Trước khi bắt đầu treatment, bạn nên làm gì?",
        "options": [
          "Discuss another guest’s information.",
          "Briefly explain the treatment steps.",
          "Start without telling the guest."
        ],
        "a": 1,
        "why": "Sorella yêu cầu thông báo và giải thích ngắn gọn trước khi thao tác."
      },
      {
        "q": "Bạn chuẩn bị làm sạch mặt khách. Câu nào cần nói trước?",
        "options": [
          "May I cleanse your face now?",
          "The treatment is complete.",
          "I’ll get back to you."
        ],
        "a": 0,
        "why": "Cần xin phép trước khi chạm và thao tác."
      },
      {
        "q": "Bạn sẽ thao tác vùng này trước. Cách nói nào đúng?",
        "options": [
          "I have already finished this area.",
          "You cannot ask me to stop.",
          "I’m going to work on this area first. Is that okay?"
        ],
        "a": 2,
        "why": "Thông báo vùng thao tác và xin phép khách."
      },
      {
        "q": "Khách có thể yêu cầu dừng treatment khi nào?",
        "options": [
          "Only with another booking.",
          "At any time.",
          "Only after the session."
        ],
        "a": 1,
        "why": "Khách có quyền yêu cầu dừng bất cứ lúc nào."
      },
      {
        "q": "Khách nói: “The pressure is too strong.” Bạn nên phản hồi thế nào?",
        "options": [
          "Of course. I’ll make it gentler.",
          "It’s normal. Don’t worry.",
          "You must continue."
        ],
        "a": 0,
        "why": "Ghi nhận phản hồi và điều chỉnh nếu phù hợp theo quy trình."
      },
      {
        "q": "Khách nói: “I want to stop.” Bạn cần nói gì?",
        "options": [
          "Please wait until the end.",
          "It won't hurt.",
          "Of course. I’ll stop now."
        ],
        "a": 2,
        "why": "Tôn trọng yêu cầu dừng của khách."
      },
      {
        "q": "Bạn cần kiểm tra khách có thoải mái không. Chọn câu phù hợp.",
        "options": [
          "What is your budget?",
          "Are you comfortable?",
          "Are you fully booked?"
        ],
        "a": 1,
        "why": "Đây là câu hỏi kiểm tra cảm nhận."
      },
      {
        "q": "Bạn cần hỏi nhiệt độ có dễ chịu không. Chọn câu đúng.",
        "options": [
          "Is the temperature comfortable?",
          "Is the price comfortable?",
          "Is your appointment confirmed?"
        ],
        "a": 0,
        "why": "Câu hỏi dùng để kiểm tra cảm nhận về nhiệt độ."
      },
      {
        "q": "Khách nói da đang cảm thấy quá nóng. Bạn nên làm gì?",
        "options": [
          "Tell the guest it is definitely normal.",
          "Continue without checking.",
          "Stop for a moment and check according to the protocol."
        ],
        "a": 2,
        "why": "Tài liệu yêu cầu dừng/kiểm tra theo protocol và không tự kết luận."
      },
      {
        "q": "Bạn chuẩn bị đắp mask. Câu chuyển tiếp phù hợp là gì?",
        "options": [
          "Your price depends on the menu.",
          "I’ll apply a mask now. Please relax.",
          "I’ll cancel your booking now."
        ],
        "a": 1,
        "why": "Đây là câu chuyển tiếp cho bước đắp mask."
      },
      {
        "q": "Bạn chuẩn bị tẩy trang. Câu nào phù hợp?",
        "options": [
          "I’m going to remove your makeup first.",
          "I’ll report this to our manager.",
          "Would you like to reschedule?"
        ],
        "a": 0,
        "why": "Đây là câu thông báo bước tẩy trang."
      },
      {
        "q": "Khi thực hiện peel, khách có thể cảm thấy gì theo câu mẫu?",
        "options": [
          "A guaranteed result.",
          "No sensation at all.",
          "Mild tingling."
        ],
        "a": 2,
        "why": "Câu mẫu nói khách có thể cảm thấy châm chích nhẹ."
      },
      {
        "q": "Khi thực hiện HIFU, câu nào mô tả đúng nội dung trong tài liệu?",
        "options": [
          "The result is guaranteed for everyone.",
          "We’ll follow the personalized treatment mapping.",
          "We’ll change the treatment without asking."
        ],
        "a": 1,
        "why": "Tài liệu nêu câu về bản đồ điều trị cá nhân hóa."
      },
      {
        "q": "Khi thực hiện Thanh Diện, câu chuyển tiếp nào có trong tài liệu?",
        "options": [
          "I’ll begin with gentle movements around this area.",
          "I’ll give you a discount now.",
          "Your booking is fully booked."
        ],
        "a": 0,
        "why": "Đây là câu giao tiếp mẫu cho Thanh Diện."
      },
      {
        "q": "Khách cảm thấy không thoải mái. Câu nào phù hợp để phản hồi?",
        "options": [
          "You are overreacting.",
          "We cannot stop now.",
          "Thank you for telling me. I’ll stop."
        ],
        "a": 2,
        "why": "Không tranh luận với cảm nhận của khách."
      },
      {
        "q": "Bạn cần điều chỉnh lực tay theo mong muốn của khách. Hỏi thế nào?",
        "options": [
          "Would you like a new price?",
          "Would you like me to adjust the pressure?",
          "Would you like to cancel your booking?"
        ],
        "a": 1,
        "why": "Đây là câu hỏi trong phần kiểm tra mức độ thoải mái."
      },
      {
        "q": "Trình tự giao tiếp trong phòng treatment theo tài liệu là gì?",
        "options": [
          "TELL → ASK → DO → CHECK",
          "DO → TELL → CHECK → ASK",
          "ASK → LEAVE → DO → TELL"
        ],
        "a": 0,
        "why": "Đây là công thức ghi nhớ của Chương 5."
      },
      {
        "q": "Khách hỏi về bước tiếp theo. Bạn nên làm gì?",
        "options": [
          "Proceed without explaining.",
          "Ignore the question.",
          "Explain the next step before proceeding."
        ],
        "a": 2,
        "why": "Khách cần được thông báo trước mỗi bước."
      },
      {
        "q": "Khách báo đau trong treatment. Bạn nên phản hồi thế nào?",
        "options": [
          "Please be quiet.",
          "I’m sorry. I’ll stop and check.",
          "It’s normal. Don’t worry."
        ],
        "a": 1,
        "why": "Tài liệu yêu cầu dừng thao tác, kiểm tra và báo người phụ trách nếu cần."
      },
      {
        "q": "Sau khi treatment hoàn tất, câu nào phù hợp?",
        "options": [
          "The treatment is now complete. Please take your time.",
          "Your treatment has not started.",
          "Your appointment is cancelled."
        ],
        "a": 0,
        "why": "Đây là câu kết thúc có trong phần chuyển tiếp các bước dịch vụ."
      }
    ],
    "matching": [
      [
        "Treatment steps",
        "Các bước liệu trình"
      ],
      [
        "Skin concerns",
        "Những vấn đề da quan tâm"
      ],
      [
        "Treatment room",
        "Phòng treatment"
      ],
      [
        "Treatment bed",
        "Giường treatment"
      ],
      [
        "Position",
        "Tư thế"
      ],
      [
        "Comfortable",
        "Thoải mái"
      ],
      [
        "Extra blanket",
        "Chăn thêm"
      ],
      [
        "Cleanse",
        "Làm sạch"
      ],
      [
        "Cleanser",
        "Sản phẩm làm sạch"
      ],
      [
        "Makeup removal",
        "Tẩy trang"
      ],
      [
        "Treatment area",
        "Vùng thực hiện liệu trình"
      ],
      [
        "Pressure",
        "Lực tay / áp lực"
      ],
      [
        "Temperature",
        "Nhiệt độ"
      ],
      [
        "Discomfort",
        "Sự khó chịu"
      ],
      [
        "Adjust",
        "Điều chỉnh"
      ],
      [
        "Gentle",
        "Nhẹ nhàng"
      ],
      [
        "Apply",
        "Thoa / đắp"
      ],
      [
        "Remove",
        "Loại bỏ / lấy đi"
      ],
      [
        "Mask",
        "Mặt nạ"
      ],
      [
        "Pause the treatment",
        "Tạm dừng liệu trình"
      ]
    ]
  },
  {
    "id": 6,
    "title": "Chăm sóc sau điều trị & hỏi thăm",
    "subtitle": "Hướng dẫn aftercare và follow-up khách hàng",
    "status": "ready",
    "goal": "Biết hướng dẫn khách sau dịch vụ, dùng từ vựng về chăm sóc tại nhà, phục hồi và theo dõi tình trạng da; follow-up theo quy trình Sorella.",
    "cards": [
      [
        "Aftercare",
        "Chăm sóc sau điều trị",
        "",
        "Aftercare instructions."
      ],
      [
        "Post-treatment",
        "Sau điều trị",
        "",
        "Post-treatment care."
      ],
      [
        "Recovery",
        "Phục hồi",
        "",
        "Skin recovery."
      ],
      [
        "Skin reaction",
        "Phản ứng da",
        "",
        "Any skin reaction."
      ],
      [
        "Redness",
        "Đỏ da",
        "",
        "Mild redness."
      ],
      [
        "Irritation",
        "Kích ứng",
        "",
        "Skin irritation."
      ],
      [
        "Sensitivity",
        "Độ nhạy cảm",
        "",
        "Skin sensitivity."
      ],
      [
        "Swelling",
        "Sưng",
        "",
        "Swelling or discomfort."
      ],
      [
        "Dryness",
        "Khô da",
        "",
        "Skin dryness."
      ],
      [
        "Flaking",
        "Bong / vảy da",
        "",
        "Skin flaking."
      ],
      [
        "Sun exposure",
        "Tiếp xúc ánh nắng",
        "",
        "Avoid excessive sun exposure."
      ],
      [
        "Sunscreen",
        "Kem chống nắng",
        "",
        "Apply sunscreen."
      ],
      [
        "Homecare routine",
        "Quy trình chăm sóc tại nhà",
        "",
        "Follow your homecare routine."
      ],
      [
        "Follow-up",
        "Hỏi thăm / theo dõi sau điều trị",
        "",
        "Follow-up message."
      ],
      [
        "Your treatment is now complete.",
        "Liệu trình của bạn đã hoàn tất.",
        "",
        "Kết thúc treatment."
      ],
      [
        "Please take your time before getting up.",
        "Bạn cứ từ từ trước khi ngồi dậy.",
        "",
        "Hướng dẫn khách ngồi dậy."
      ],
      [
        "Would you like some water?",
        "Bạn có muốn dùng một chút nước không?",
        "",
        "Mời khách dùng nước."
      ],
      [
        "How are you feeling right now?",
        "Hiện tại bạn cảm thấy thế nào?",
        "",
        "Hỏi cảm nhận ngay sau treatment."
      ],
      [
        "I’ll explain the aftercare steps before you leave.",
        "Tôi sẽ hướng dẫn chăm sóc sau điều trị trước khi bạn rời đi.",
        "",
        "Báo khách về phần aftercare."
      ],
      [
        "Here are your aftercare instructions.",
        "Đây là hướng dẫn chăm sóc sau điều trị của bạn.",
        "",
        "Gửi hướng dẫn."
      ],
      [
        "If you have any concerns, please contact us.",
        "Nếu có điều gì khiến bạn lo lắng, hãy liên hệ với chúng tôi.",
        "",
        "Câu hướng dẫn liên hệ."
      ],
      [
        "Your skin may need some time to recover.",
        "Da của bạn có thể cần thời gian để phục hồi.",
        "",
        "Giải thích quá trình phục hồi."
      ],
      [
        "Please contact us if you notice anything unusual.",
        "Vui lòng liên hệ nếu bạn nhận thấy dấu hiệu bất thường.",
        "",
        "Hướng dẫn khi có dấu hiệu bất thường."
      ],
      [
        "I’m sending you the aftercare instructions for your treatment.",
        "Em gửi bạn hướng dẫn chăm sóc sau điều trị.",
        "",
        "Câu nhắn follow-up."
      ]
    ],
    "scenarios": [
      {
        "q": "“Aftercare instructions” có nghĩa là gì?",
        "options": [
          "Hướng dẫn chăm sóc sau điều trị",
          "Lịch hẹn tiếp theo",
          "Phiếu thanh toán"
        ],
        "a": 0,
        "why": "Aftercare instructions là hướng dẫn chăm sóc sau điều trị."
      },
      {
        "q": "Theo SOP trong tài liệu, với dịch vụ đặc biệt như peel, meso, lăn kim, HIFU, cần gửi aftercare khi nào?",
        "options": [
          "Trong vòng 1 tiếng sau khi kết thúc trị liệu tại spa",
          "Sau 3 ngày",
          "Chỉ khi khách nhắc"
        ],
        "a": 0,
        "why": "Tài liệu Chương 6 nêu gửi hướng dẫn trong vòng 1 tiếng sau khi kết thúc trị liệu tại spa."
      },
      {
        "q": "Khi nào mới mời khách chia sẻ Google feedback?",
        "options": [
          "Khi khách vui vẻ và hài lòng",
          "Ngay khi khách vừa bước vào",
          "Trước khi hỏi thăm khách"
        ],
        "a": 0,
        "why": "Nguyên tắc của SOP: CARE FIRST → FEEDBACK SECOND."
      }
    ],
    "matching": [
      [
        "Recovery",
        "Phục hồi"
      ],
      [
        "Redness",
        "Đỏ da"
      ],
      [
        "Homecare routine",
        "Quy trình chăm sóc tại nhà"
      ],
      [
        "Follow-up",
        "Hỏi thăm / theo dõi sau điều trị"
      ],
      [
        "Flaking",
        "Bong / vảy da"
      ]
    ]
  },
  {
    "id": 7,
    "title": "Xử lý tình huống thực tế",
    "subtitle": "Booking, hỏi giá, phân vân và phản hồi khách",
    "status": "ready",
    "goal": "Biết phản hồi linh hoạt, lịch sự và đúng thẩm quyền trong các tình huống thường gặp với khách nước ngoài.",
    "cards": [
      [
        "I understand. Please tell me a little more.",
        "Tôi hiểu. Bạn vui lòng chia sẻ thêm một chút nhé.",
        "",
        "Lắng nghe khách."
      ],
      [
        "Thank you for letting us know.",
        "Cảm ơn bạn đã cho chúng tôi biết.",
        "",
        "Ghi nhận phản hồi."
      ],
      [
        "Could you clarify what happened?",
        "Bạn có thể nói rõ hơn chuyện gì đã xảy ra không?",
        "",
        "Làm rõ tình huống."
      ],
      [
        "Let me check that for you.",
        "Để tôi kiểm tra lại giúp bạn.",
        "",
        "Kiểm tra thông tin."
      ],
      [
        "I’ll speak with our manager.",
        "Tôi sẽ trao đổi với quản lý của chúng tôi.",
        "",
        "Chuyển cấp khi cần."
      ],
      [
        "I’ll get back to you as soon as I can.",
        "Tôi sẽ phản hồi bạn sớm nhất có thể.",
        "",
        "Xác nhận bước tiếp theo."
      ],
      [
        "May I have your name and appointment time, please?",
        "Tôi xin tên và giờ hẹn của bạn được không?",
        "",
        "Xác nhận lịch hẹn."
      ],
      [
        "We’d be happy to check our availability for you.",
        "Chúng tôi rất sẵn lòng kiểm tra lịch trống cho bạn.",
        "",
        "Khách chưa có lịch."
      ],
      [
        "Thank you for letting us know. Let me check whether we can still accommodate your appointment.",
        "Cảm ơn bạn đã báo. Để tôi kiểm tra xem chúng tôi có thể tiếp nhận lịch hẹn của bạn không.",
        "",
        "Khách đến muộn."
      ],
      [
        "Of course. What date and time would work best for you?",
        "Được ạ. Ngày và giờ nào phù hợp nhất với bạn?",
        "",
        "Đổi lịch."
      ],
      [
        "I’m sorry, that time is fully booked. May I suggest another available time?",
        "Xin lỗi, khung giờ đó đã kín. Tôi có thể đề xuất khung giờ khác không?",
        "",
        "Không còn slot."
      ],
      [
        "The price depends on the treatment and your skin condition.",
        "Chi phí phụ thuộc vào liệu trình và tình trạng da của bạn.",
        "",
        "Giải thích giá."
      ],
      [
        "Let me check the current treatment menu for you.",
        "Để tôi kiểm tra menu dịch vụ hiện tại cho bạn.",
        "",
        "Khi chưa chắc giá."
      ],
      [
        "There’s no pressure. Please take your time to decide.",
        "Bạn không cần vội quyết định. Hãy cứ dành thời gian cân nhắc.",
        "",
        "Khi khách phân vân."
      ],
      [
        "I understand. We can review the options and see what may fit your budget.",
        "Tôi hiểu. Chúng ta có thể xem lại các lựa chọn phù hợp ngân sách.",
        "",
        "Khi khách thấy giá cao."
      ],
      [
        "Results vary from person to person.",
        "Kết quả khác nhau ở mỗi người.",
        "",
        "Không cam kết kết quả giống nhau."
      ],
      [
        "Customer concern",
        "Mối quan tâm của khách",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Complaint",
        "Khiếu nại",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Feedback",
        "Phản hồi",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Clarify",
        "Làm rõ",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Incident",
        "Sự cố",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Manager",
        "Quản lý",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Supervisor",
        "Người giám sát / phụ trách",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Appointment time",
        "Giờ hẹn",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Fully booked",
        "Đã kín lịch",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Availability",
        "Khung giờ còn trống",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Accommodate",
        "Sắp xếp tiếp nhận / đáp ứng",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Alternative time",
        "Khung giờ thay thế",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Treatment menu",
        "Menu dịch vụ",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Current price",
        "Giá hiện tại",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Budget",
        "Ngân sách",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Treatment option",
        "Lựa chọn liệu trình",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Results vary",
        "Kết quả khác nhau",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Follow up",
        "Theo dõi / liên hệ lại",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Get back to you",
        "Phản hồi lại cho bạn",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "Escalate the issue",
        "Chuyển vấn đề lên người phụ trách",
        "",
        "Từ vựng trọng tâm của chương."
      ],
      [
        "I’m sorry to hear that your experience wasn’t what you expected.",
        "Tôi rất tiếc khi trải nghiệm của bạn chưa được như mong đợi.",
        "",
        "Phản hồi khi khách chưa hài lòng."
      ],
      [
        "Thank you for bringing this to our attention.",
        "Cảm ơn bạn đã cho chúng tôi biết vấn đề này.",
        "",
        "Ghi nhận phản ánh của khách."
      ],
      [
        "I’ll report this to our manager so we can review it properly.",
        "Tôi sẽ báo cáo quản lý để chúng tôi xem xét đầy đủ.",
        "",
        "Chuyển phản ánh đến quản lý."
      ],
      [
        "We’ll follow up with you after reviewing the situation.",
        "Chúng tôi sẽ liên hệ lại sau khi xem xét tình huống.",
        "",
        "Xác nhận bước follow-up."
      ],
      [
        "I can explain what is included in this treatment.",
        "Tôi có thể giải thích những gì bao gồm trong liệu trình này.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "Would you like me to explain the difference between these two options?",
        "Bạn có muốn tôi giải thích sự khác nhau giữa hai lựa chọn này không?",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "We can discuss a suitable option based on your goals and budget.",
        "Chúng ta có thể trao đổi lựa chọn phù hợp dựa trên mục tiêu và ngân sách của bạn.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "Of course. Is there anything you’d like me to clarify before you decide?",
        "Tất nhiên. Có điều gì bạn muốn tôi giải thích rõ hơn trước khi quyết định không?",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "I understand your concern. The sensation varies by treatment and individual. Our specialist can explain what to expect.",
        "Tôi hiểu lo lắng của bạn. Cảm giác tùy thuộc vào liệu trình và từng người. Chuyên viên của chúng tôi có thể giải thích điều bạn có thể trải nghiệm.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "That’s completely fine. Thank you for considering Sorella.",
        "Hoàn toàn không sao. Cảm ơn bạn đã cân nhắc Sorella.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "Results vary depending on your skin condition and individual response.",
        "Kết quả phụ thuộc vào tình trạng da và phản ứng của từng người.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "Our specialist will assess your skin before recommending a treatment.",
        "Chuyên viên sẽ đánh giá da trước khi đề xuất liệu trình.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "I don’t want to give you inaccurate information. Let me check with our specialist.",
        "Tôi không muốn cung cấp thông tin thiếu chính xác. Để tôi kiểm tra với chuyên viên.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "The sensation can vary from person to person.",
        "Cảm giác có thể khác nhau tùy từng người.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "If you notice an unusual reaction, please contact us so our team can assist you.",
        "Nếu bạn nhận thấy phản ứng bất thường, vui lòng liên hệ để đội ngũ của chúng tôi hỗ trợ.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "I’ll ask the person in charge to speak with you.",
        "Tôi sẽ nhờ người phụ trách trao đổi với bạn.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "Could you tell me a little more about what happened?",
        "Bạn có thể chia sẻ thêm một chút về điều đã xảy ra không?",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "I understand why this is concerning for you.",
        "Tôi hiểu vì sao điều này khiến bạn lo lắng.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "I’m sorry. I’ll stop the treatment and call the person in charge.",
        "Tôi xin lỗi. Tôi sẽ dừng liệu trình và gọi người phụ trách.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "Thank you for telling me. I’ll stop and inform our specialist immediately.",
        "Cảm ơn bạn đã cho tôi biết. Tôi sẽ dừng lại và thông báo ngay cho chuyên viên.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "I’ll stay with you and call our team for assistance.",
        "Tôi sẽ ở bên bạn và gọi đội ngũ hỗ trợ.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "I understand. Let me make sure you’re assisted safely.",
        "Tôi hiểu. Để tôi đảm bảo bạn được hỗ trợ an toàn.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "I’ll get back to you shortly.",
        "Tôi sẽ phản hồi lại bạn sớm.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ],
      [
        "Feel free to contact us if you have any questions.",
        "Đừng ngần ngại liên hệ với chúng tôi nếu bạn có bất kỳ câu hỏi nào.",
        "",
        "Mẫu câu giao tiếp trong tình huống thực tế."
      ]
    ],
    "scenarios": [
      {
        "q": "Khách đến muộn 20 phút và hỏi có thể đến không. Bạn nên phản hồi thế nào?",
        "options": [
          "Yes, we will extend your appointment for sure.",
          "You are too late. Leave.",
          "Let me check with our team whether we can still accommodate your appointment."
        ],
        "a": 2,
        "why": "Cần kiểm tra với đội ngũ trước khi xác nhận."
      },
      {
        "q": "Khách hỏi giá nhưng bạn chưa chắc giá hiện tại. Bạn nói gì?",
        "options": [
          "I can offer any discount.",
          "Let me check the current treatment menu for you.",
          "The price is definitely this amount."
        ],
        "a": 1,
        "why": "Không tự đoán giá hoặc tạo ưu đãi."
      },
      {
        "q": "Khách nói dịch vụ quá đắt. Bạn nên phản hồi thế nào?",
        "options": [
          "I understand. We can review the options and see what may fit your budget.",
          "You must book today.",
          "This is the only option."
        ],
        "a": 0,
        "why": "Tôn trọng ngân sách, không gây áp lực."
      },
      {
        "q": "Khách đang nóng rát trong treatment. Bạn cần nói và làm gì?",
        "options": [
          "This is normal. Don’t worry.",
          "Please continue until the end.",
          "I’ll stop and inform our specialist immediately."
        ],
        "a": 2,
        "why": "Dừng và báo người phụ trách, không tự đánh giá mức độ."
      },
      {
        "q": "Khách không hài lòng và muốn gặp quản lý. Bạn phản hồi thế nào?",
        "options": [
          "Please leave a positive review first.",
          "I’ll ask our manager to speak with you.",
          "You cannot speak to the manager."
        ],
        "a": 1,
        "why": "Chuyển người phụ trách khi khách yêu cầu hoặc vượt thẩm quyền."
      },
      {
        "q": "Khách hỏi liệu trình có chắc chắn hiệu quả không. Câu nào trung thực?",
        "options": [
          "Results vary from person to person.",
          "The result is guaranteed.",
          "Everyone gets the same result."
        ],
        "a": 0,
        "why": "Không cam kết kết quả; phản hồi theo nguyên tắc tài liệu."
      },
      {
        "q": "Khách cần cân nhắc thêm trước khi đặt lịch. Bạn nói gì?",
        "options": [
          "You must decide now.",
          "The offer will disappear in five minutes.",
          "Of course. Is there anything you’d like me to clarify before you decide?"
        ],
        "a": 2,
        "why": "Tôn trọng quyết định và đề nghị giải thích nếu cần."
      },
      {
        "q": "Khách nói họ không muốn đặt lịch hôm nay. Bạn nên phản hồi thế nào?",
        "options": [
          "We cannot help you anymore.",
          "That’s completely fine. Thank you for considering Sorella.",
          "You have to book today."
        ],
        "a": 1,
        "why": "Không gây áp lực khi khách từ chối."
      },
      {
        "q": "Khách hỏi hai lựa chọn treatment khác nhau thế nào. Bạn nên đề nghị gì?",
        "options": [
          "Would you like me to explain the difference between these two options?",
          "You should choose the expensive one.",
          "There is no difference without checking."
        ],
        "a": 0,
        "why": "Đây là câu mẫu giải thích giá trị và lựa chọn."
      },
      {
        "q": "Khách hỏi liệu trình có đau không. Bạn nên phản hồi thế nào?",
        "options": [
          "It never hurts.",
          "It always hurts.",
          "The sensation varies by treatment and individual. Our specialist can explain what to expect."
        ],
        "a": 2,
        "why": "Cảm giác tùy liệu trình và từng người; chuyên viên giải thích thêm."
      },
      {
        "q": "Khách lo lắng về phản ứng bất thường sau treatment. Bạn nên làm gì?",
        "options": [
          "Recommend medication without authorization.",
          "Ask them to contact the team so the appropriate person can assist.",
          "Diagnose the reaction yourself."
        ],
        "a": 1,
        "why": "Nhân viên không tự chẩn đoán hoặc kê thuốc."
      },
      {
        "q": "Khách phàn nàn về trải nghiệm. Bạn nên mở lời thế nào?",
        "options": [
          "I’m sorry to hear that your experience wasn’t what you expected.",
          "That is not our problem.",
          "You must be mistaken."
        ],
        "a": 0,
        "why": "Ghi nhận cảm xúc, không tranh luận."
      },
      {
        "q": "Bạn cần hiểu rõ điều gì đã xảy ra. Câu hỏi nào phù hợp?",
        "options": [
          "Why are you complaining?",
          "Can you leave now?",
          "Could you tell me a little more about what happened?"
        ],
        "a": 2,
        "why": "Hỏi làm rõ mà không gây đối đầu."
      },
      {
        "q": "Khách cảm thấy chóng mặt trong treatment. Bạn nên nói gì?",
        "options": [
          "This is completely normal.",
          "I’m sorry. I’ll stop the treatment and call the person in charge.",
          "Please sit quietly and continue."
        ],
        "a": 1,
        "why": "Dừng theo SOP và báo người phụ trách."
      },
      {
        "q": "Khách nói da đang nóng rát. Bạn nên phản hồi thế nào?",
        "options": [
          "Thank you for telling me. I’ll stop and inform our specialist immediately.",
          "It’s normal for everyone.",
          "Please ignore the feeling."
        ],
        "a": 0,
        "why": "Không tự đánh giá mức độ; dừng và báo chuyên viên."
      },
      {
        "q": "Khách không hài lòng sau dịch vụ. Có nên xin Google review ngay không?",
        "options": [
          "Yes, ask repeatedly.",
          "Ask them to give five stars.",
          "No. Listen, resolve the issue and follow up first."
        ],
        "a": 2,
        "why": "SOP yêu cầu không xin review khi khách chưa hài lòng."
      },
      {
        "q": "Khách phản hồi tích cực sau trải nghiệm. Khi nào mới có thể mời review?",
        "options": [
          "Even if the guest is upset.",
          "When the guest is happy and satisfied.",
          "Immediately before asking how they feel."
        ],
        "a": 1,
        "why": "SOP chỉ mời review sau phản hồi tích cực."
      },
      {
        "q": "Bạn chưa chắc thông tin chuyên môn về phản ứng da. Bạn nên nói gì?",
        "options": [
          "I don’t want to give you inaccurate information. Let me check with our specialist.",
          "I know exactly what happened.",
          "You do not need to ask anyone."
        ],
        "a": 0,
        "why": "Chuyển câu hỏi cho chuyên viên thay vì tự suy đoán."
      },
      {
        "q": "Bạn cần báo cáo phản ánh để được xem xét đầy đủ. Câu nào phù hợp?",
        "options": [
          "I’ll ignore your feedback.",
          "I’ll promise a refund right now.",
          "I’ll report this to our manager so we can review it properly."
        ],
        "a": 2,
        "why": "Không tự cam kết bồi thường; báo cáo quản lý."
      },
      {
        "q": "Công thức xử lý tình huống theo tài liệu là gì?",
        "options": [
          "IGNORE → ARGUE → LEAVE",
          "LISTEN → ACKNOWLEDGE → CLARIFY → ACT → FOLLOW UP",
          "SELL → PROMISE → CLOSE"
        ],
        "a": 1,
        "why": "Đây là flow xử lý tình huống của Chương 7."
      }
    ],
    "matching": [
      [
        "Customer concern",
        "Mối quan tâm của khách"
      ],
      [
        "Complaint",
        "Khiếu nại / phàn nàn"
      ],
      [
        "Feedback",
        "Phản hồi"
      ],
      [
        "Clarify",
        "Làm rõ"
      ],
      [
        "Incident",
        "Sự cố"
      ],
      [
        "Manager",
        "Quản lý"
      ],
      [
        "Supervisor",
        "Người giám sát / phụ trách"
      ],
      [
        "Appointment time",
        "Giờ hẹn"
      ],
      [
        "Fully booked",
        "Đã kín lịch"
      ],
      [
        "Availability",
        "Lịch trống / khả năng tiếp nhận"
      ],
      [
        "Accommodate",
        "Sắp xếp tiếp nhận"
      ],
      [
        "Alternative time",
        "Khung giờ thay thế"
      ],
      [
        "Treatment menu",
        "Menu dịch vụ"
      ],
      [
        "Current price",
        "Giá hiện tại"
      ],
      [
        "Budget",
        "Ngân sách"
      ],
      [
        "Treatment option",
        "Lựa chọn liệu trình"
      ],
      [
        "Results vary",
        "Kết quả khác nhau"
      ],
      [
        "Follow up",
        "Liên hệ / theo dõi lại"
      ],
      [
        "Get back to you",
        "Phản hồi lại cho bạn"
      ],
      [
        "Escalate the issue",
        "Chuyển vấn đề lên người phụ trách"
      ]
    ]
  },
  {
    "id": 8,
    "title": "Thực hành giao tiếp tổng hợp",
    "subtitle": "Đóng vai theo tình huống thực tế tại spa",
    "status": "ready",
    "goal": "Biến từ vựng và mẫu câu ở các chương trước thành phản xạ giao tiếp có thể sử dụng trong ca làm việc thực tế.",
    "cards": [
      [
        "Receptionist",
        "Lễ tân",
        "",
        "Chào hỏi, xác nhận booking, hướng dẫn chờ và đổi lịch theo quy định."
      ],
      [
        "Consultant / Sale",
        "Tư vấn viên / bán hàng",
        "",
        "Hỏi nhu cầu, xác nhận mục tiêu, giải thích dịch vụ và giá đã duyệt."
      ],
      [
        "Therapist",
        "Kỹ thuật viên",
        "",
        "Thông báo bước làm, xin phép, kiểm tra cảm giác và giải thích aftercare."
      ],
      [
        "Customer Care",
        "Chăm sóc khách hàng",
        "",
        "Follow-up, gửi aftercare, kiểm tra hài lòng và chuyển phản hồi."
      ],
      [
        "What would you most like to improve today?",
        "Hôm nay bạn muốn cải thiện điều gì nhất?",
        "",
        "Mở đầu tư vấn."
      ],
      [
        "We’ll assess your skin first, then explain the options.",
        "Chúng tôi sẽ đánh giá da trước, sau đó giải thích các lựa chọn.",
        "",
        "Không tự chẩn đoán."
      ],
      [
        "I’ll start by cleansing your skin. Is that okay with you?",
        "Tôi sẽ bắt đầu bằng bước làm sạch da. Như vậy có được không?",
        "",
        "KTV xin phép trước thao tác."
      ],
      [
        "Thank you for telling me. I’ll stop for a moment and check your skin.",
        "Cảm ơn bạn đã báo. Tôi sẽ dừng một chút và kiểm tra da.",
        "",
        "Khi khách thấy nóng hoặc khó chịu."
      ],
      [
        "I’m sending you the aftercare instructions.",
        "Tôi gửi bạn hướng dẫn chăm sóc sau điều trị.",
        "",
        "CSKH gửi aftercare."
      ]
    ],
    "scenarios": [
      {
        "q": "Khách nước ngoài đến lúc 2 giờ chiều và nói có lịch hẹn. Bạn là lễ tân. Câu tiếp theo phù hợp nhất?",
        "options": [
          "Certainly. May I have your name, please?",
          "May I cleanse your face now?",
          "Please follow the aftercare instructions."
        ],
        "a": 0,
        "why": "Lễ tân xin tên để kiểm tra booking."
      },
      {
        "q": "Khách muốn cải thiện da xỉn màu và thiếu ẩm. Bạn là tư vấn viên. Nên hỏi gì?",
        "options": [
          "How long have you been experiencing this?",
          "Would you like an extra blanket?",
          "Is the pressure okay?"
        ],
        "a": 0,
        "why": "Hỏi thêm thời gian khách gặp tình trạng."
      },
      {
        "q": "Bạn là KTV, khách nói da cảm thấy quá nóng. Phản hồi nào đúng?",
        "options": [
          "I’ll stop for a moment and check your skin.",
          "It’s normal. Let's continue.",
          "You should ignore it."
        ],
        "a": 0,
        "why": "Dừng và kiểm tra theo quy trình; không tự kết luận là bình thường."
      },
      {
        "q": "Bạn là CSKH, khách chưa hài lòng. Cách phản hồi phù hợp là gì?",
        "options": [
          "Thank you for telling us. Could you tell me a little more about your concern?",
          "You are wrong.",
          "Please leave a review."
        ],
        "a": 0,
        "why": "Lắng nghe, ghi nhận và làm rõ trước khi chuyển người phụ trách."
      }
    ],
    "matching": [
      [
        "Receptionist",
        "Lễ tân"
      ],
      [
        "Therapist",
        "Kỹ thuật viên"
      ],
      [
        "Customer Care",
        "Chăm sóc khách hàng"
      ],
      [
        "Role-play",
        "Đóng vai / thực hành tình huống"
      ]
    ]
  }
];
