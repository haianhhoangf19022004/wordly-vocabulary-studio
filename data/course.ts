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
      ]
    ],
    "scenarios": [
      {
        "q": "Khách bước vào spa. Bạn nên mở lời thế nào?",
        "options": [
          "Welcome to Sorella! Do you have an appointment today?",
          "Your skin may need some time to recover.",
          "Please follow the aftercare instructions."
        ],
        "a": 0,
        "why": "Đây là câu chào đón và xác nhận lịch hẹn."
      },
      {
        "q": "Khách nói: “Yes, I have an appointment at 2 PM.” Bạn cần hỏi gì tiếp theo?",
        "options": [
          "May I have your name, please?",
          "May I cleanse your face now?",
          "Is the pressure okay?"
        ],
        "a": 0,
        "why": "Lễ tân cần xin tên để kiểm tra booking."
      },
      {
        "q": "Khách chưa đặt lịch và nói: “I’d like to have a facial.” Bạn nên hỏi gì?",
        "options": [
          "May I ask what your main skin concern is?",
          "Would you like an extra blanket?",
          "Your treatment is now complete."
        ],
        "a": 0,
        "why": "Hỏi vấn đề da khách quan tâm trước khi hướng dẫn gặp tư vấn viên."
      },
      {
        "q": "Khách muốn đổi lịch. Bạn nên nói gì?",
        "options": [
          "Let me check our availability for you.",
          "Everything is confirmed.",
          "I’ll stop now."
        ],
        "a": 0,
        "why": "Đây là câu cần nhớ trong bài tập Chương 2."
      }
    ],
    "matching": [
      [
        "Do you have an appointment today?",
        "Hôm nay bạn có lịch hẹn không?"
      ],
      [
        "May I have your name, please?",
        "Cho tôi xin tên của bạn nhé?"
      ],
      [
        "Please have a seat.",
        "Mời bạn ngồi."
      ],
      [
        "Would you like some water?",
        "Bạn có muốn dùng chút nước không?"
      ],
      [
        "Let me check our availability for you.",
        "Để tôi kiểm tra khung giờ còn trống giúp bạn."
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
      ]
    ],
    "scenarios": [
      {
        "q": "Bạn chuẩn bị chạm vào mặt khách để làm sạch. Bạn nên nói gì trước?",
        "options": [
          "May I cleanse your face now?",
          "Your treatment is complete.",
          "I’ll get back to you."
        ],
        "a": 0,
        "why": "Cần thông báo và xin phép trước khi thao tác."
      },
      {
        "q": "Khách nói: “The pressure is too strong.” Bạn phản hồi thế nào?",
        "options": [
          "I’ll make it gentler. Is this better?",
          "It’s normal. Don't worry.",
          "Let's continue."
        ],
        "a": 0,
        "why": "Cần ghi nhận phản hồi và điều chỉnh theo quy trình."
      },
      {
        "q": "Khách nói: “Please stop.” Bạn nên chọn câu nào?",
        "options": [
          "Of course. I’ll stop now.",
          "Please wait until the end.",
          "It won't hurt."
        ],
        "a": 0,
        "why": "Tôn trọng quyền dừng của khách."
      },
      {
        "q": "Thứ tự đúng trong công thức giao tiếp tại phòng treatment là gì?",
        "options": [
          "TELL → ASK → DO → CHECK",
          "DO → TELL → CHECK → ASK",
          "ASK → DO → LEAVE → CHECK"
        ],
        "a": 0,
        "why": "Nói trước → xin phép → thực hiện → kiểm tra cảm nhận."
      }
    ],
    "matching": [
      [
        "May I begin the treatment?",
        "Tôi có thể bắt đầu liệu trình được chưa?"
      ],
      [
        "Is the pressure okay?",
        "Lực tay như vậy đã phù hợp chưa?"
      ],
      [
        "Of course. I’ll stop now.",
        "Tất nhiên rồi. Tôi sẽ dừng ngay."
      ],
      [
        "Would you like an extra blanket?",
        "Bạn có muốn thêm chăn không?"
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
      ]
    ],
    "scenarios": [
      {
        "q": "Khách nói: “I need to think about it.” Bạn nên phản hồi thế nào?",
        "options": [
          "Of course. Is there anything you’d like me to clarify before you decide?",
          "You must book today.",
          "This is the only option."
        ],
        "a": 0,
        "why": "Tôn trọng quyết định và đề nghị giải thích thêm nếu khách cần."
      },
      {
        "q": "Khách đến muộn. Bạn chưa biết có thể tiếp nhận hay không. Nên nói gì?",
        "options": [
          "Let me check whether we can still accommodate your appointment.",
          "No problem, we will extend your appointment.",
          "You are too late."
        ],
        "a": 0,
        "why": "Cần kiểm tra khả năng tiếp nhận trước khi xác nhận."
      },
      {
        "q": "Khách hỏi giá nhưng bạn chưa chắc mức giá hiện tại. Bạn nói gì?",
        "options": [
          "Let me check the current treatment menu for you.",
          "The price is definitely...",
          "I can make any discount."
        ],
        "a": 0,
        "why": "Tài liệu yêu cầu kiểm tra menu, không tự đoán giá hoặc ưu đãi."
      },
      {
        "q": "Công thức xử lý tình huống theo tài liệu là gì?",
        "options": [
          "LISTEN → ACKNOWLEDGE → CLARIFY → ACT → FOLLOW UP",
          "SELL → PROMISE → CLOSE",
          "IGNORE → RESPOND"
        ],
        "a": 0,
        "why": "Đây là công thức xử lý tình huống trong Chương 7."
      }
    ],
    "matching": [
      [
        "Fully booked",
        "Đã kín lịch"
      ],
      [
        "Availability",
        "Lịch trống / khả năng tiếp nhận"
      ],
      [
        "Clarify",
        "Làm rõ"
      ],
      [
        "Follow up",
        "Phản hồi / liên hệ lại"
      ],
      [
        "Take your time",
        "Cứ dành thời gian cân nhắc"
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
