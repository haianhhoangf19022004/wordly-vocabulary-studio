export type Card = { en: string; vi: string; pronunciation?: string; note?: string };
export type Scenario = { q: string; options: string[]; a: number; why: string };
export type MatchPair = { en: string; vi: string };
export type Chapter = { id:number; title:string; subtitle:string; status:string; goal:string; vocabulary:Card[]; sentences:Card[]; scenarios:Scenario[]; matching:MatchPair[]; sourceNote:string };
export const chapters: Chapter[] = [
  {
    "id": 1,
    "title": "Nền tảng giao tiếp",
    "subtitle": "Chào hỏi, nói lịch sự và xử lý khi chưa nghe rõ",
    "status": "ready",
    "goal": "Biết mở lời, sử dụng từ lịch sự, hỏi câu đơn giản và phản hồi khi chưa nghe rõ khách.",
    "vocabulary": [
      {
        "en": "Hello / Hi",
        "vi": "Xin chào",
        "pronunciation": "he-lâu / hai",
        "note": "Từ chào hỏi cơ bản."
      },
      {
        "en": "Please",
        "vi": "Vui lòng / nhé",
        "pronunciation": "pliiz",
        "note": "Dùng để câu nói lịch sự hơn."
      },
      {
        "en": "Thank you",
        "vi": "Cảm ơn",
        "pronunciation": "thenk diu",
        "note": "Dùng để cảm ơn khách."
      },
      {
        "en": "You're welcome",
        "vi": "Không có gì",
        "pronunciation": "yo wơ-com",
        "note": "Đáp lại lời cảm ơn."
      },
      {
        "en": "Excuse me",
        "vi": "Xin lỗi / cho phép tôi",
        "pronunciation": "ik-skiuz mi",
        "note": "Dùng khi muốn khách chú ý hoặc xin phép."
      },
      {
        "en": "Sorry",
        "vi": "Xin lỗi",
        "pronunciation": "so-ri",
        "note": "Dùng khi xin lỗi khách."
      },
      {
        "en": "Of course",
        "vi": "Tất nhiên rồi",
        "pronunciation": "ờv co",
        "note": "Cách phản hồi thân thiện."
      },
      {
        "en": "Certainly",
        "vi": "Chắc chắn rồi / dạ được",
        "pronunciation": "sơ-tần-li",
        "note": "Cách xác nhận lịch sự."
      },
      {
        "en": "I understand",
        "vi": "Tôi hiểu rồi",
        "pronunciation": "ai ân-đờ-stand",
        "note": "Xác nhận đã hiểu khách."
      },
      {
        "en": "I don't understand",
        "vi": "Tôi chưa hiểu",
        "pronunciation": "ai đôn ân-đờ-stand",
        "note": "Dùng khi chưa hiểu ý khách."
      },
      {
        "en": "Repeat",
        "vi": "Nhắc lại",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Slowly",
        "vi": "Chậm rãi",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Understand",
        "vi": "Hiểu",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Check",
        "vi": "Kiểm tra",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Assist",
        "vi": "Hỗ trợ",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Manager",
        "vi": "Quản lý",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Appointment",
        "vi": "Lịch hẹn",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Water",
        "vi": "Nước",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Name",
        "vi": "Tên",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Help",
        "vi": "Giúp đỡ",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Question",
        "vi": "Câu hỏi",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Speak",
        "vi": "Nói",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Listen",
        "vi": "Lắng nghe",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Could you",
        "vi": "Bạn có thể…?",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "May I",
        "vi": "Tôi có thể…?",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Would you like",
        "vi": "Bạn có muốn…?",
        "pronunciation": "",
        "note": ""
      }
    ],
    "sentences": [
      {
        "en": "One moment, please",
        "vi": "Vui lòng chờ một chút",
        "pronunciation": "wan mô-mần pliiz",
        "note": "Khi cần kiểm tra thông tin."
      },
      {
        "en": "Could you repeat that?",
        "vi": "Bạn có thể nhắc lại không?",
        "pronunciation": "kud diu ri-piit đæt",
        "note": "Xin khách nhắc lại."
      },
      {
        "en": "A little slower, please",
        "vi": "Vui lòng nói chậm hơn một chút",
        "pronunciation": "ờ li-tồ slâu-ờ pliiz",
        "note": "Xin khách nói chậm hơn."
      },
      {
        "en": "I’m sorry, could you repeat that?",
        "vi": "Xin lỗi, bạn có thể nhắc lại không?",
        "pronunciation": "",
        "note": "Mẫu câu cứu nguy khi chưa nghe rõ."
      },
      {
        "en": "Could you speak a little more slowly, please?",
        "vi": "Bạn có thể nói chậm hơn một chút không?",
        "pronunciation": "",
        "note": "Xin khách nói chậm hơn."
      },
      {
        "en": "Let me check that for you.",
        "vi": "Để tôi kiểm tra lại giúp bạn.",
        "pronunciation": "",
        "note": "Khi cần xác minh thông tin."
      },
      {
        "en": "One moment, please.",
        "vi": "Vui lòng chờ tôi một chút.",
        "pronunciation": "",
        "note": "Xin khách chờ trong lúc kiểm tra."
      },
      {
        "en": "I’ll ask my manager to assist you.",
        "vi": "Tôi sẽ nhờ quản lý hỗ trợ bạn.",
        "pronunciation": "",
        "note": "Khi cần người phụ trách hỗ trợ."
      },
      {
        "en": "Do you…?",
        "vi": "Bạn có… / Bạn có muốn…?",
        "pronunciation": "",
        "note": "Mẫu mở đầu câu hỏi đơn giản."
      },
      {
        "en": "Would you like…?",
        "vi": "Bạn có muốn…? (lịch sự hơn)",
        "pronunciation": "",
        "note": "Mẫu hỏi lịch sự."
      },
      {
        "en": "May I…?",
        "vi": "Tôi có thể…?",
        "pronunciation": "",
        "note": "Mẫu xin phép."
      },
      {
        "en": "Could you…?",
        "vi": "Bạn có thể…? (lịch sự)",
        "pronunciation": "",
        "note": "Mẫu nhờ khách hỗ trợ."
      },
      {
        "en": "How may I help you today?",
        "vi": "Hôm nay tôi có thể hỗ trợ gì cho bạn?",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Could you repeat that, please?",
        "vi": "Bạn có thể nhắc lại được không?",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Would you like some water?",
        "vi": "Bạn có muốn dùng chút nước không?",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "May I have your name, please?",
        "vi": "Cho tôi xin tên được không?",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Thank you for your patience.",
        "vi": "Cảm ơn bạn đã kiên nhẫn.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "I’ll be right with you.",
        "vi": "Tôi sẽ hỗ trợ bạn ngay.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Please let me know if you need help.",
        "vi": "Hãy cho tôi biết nếu bạn cần hỗ trợ.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "I’m happy to help.",
        "vi": "Tôi rất sẵn lòng hỗ trợ.",
        "pronunciation": "",
        "note": ""
      }
    ],
    "matching": [
      {
        "en": "Hello / Hi",
        "vi": "Xin chào"
      },
      {
        "en": "Please",
        "vi": "Vui lòng / nhé"
      },
      {
        "en": "Thank you",
        "vi": "Cảm ơn"
      },
      {
        "en": "You're welcome",
        "vi": "Không có gì"
      },
      {
        "en": "Excuse me",
        "vi": "Xin lỗi / cho phép tôi"
      },
      {
        "en": "Sorry",
        "vi": "Xin lỗi"
      },
      {
        "en": "Of course",
        "vi": "Tất nhiên rồi"
      },
      {
        "en": "Certainly",
        "vi": "Chắc chắn rồi / dạ được"
      },
      {
        "en": "I understand",
        "vi": "Tôi hiểu rồi"
      },
      {
        "en": "I don't understand",
        "vi": "Tôi chưa hiểu"
      },
      {
        "en": "Repeat",
        "vi": "Nhắc lại"
      },
      {
        "en": "Slowly",
        "vi": "Chậm rãi"
      },
      {
        "en": "Understand",
        "vi": "Hiểu"
      },
      {
        "en": "Check",
        "vi": "Kiểm tra"
      },
      {
        "en": "Assist",
        "vi": "Hỗ trợ"
      },
      {
        "en": "Manager",
        "vi": "Quản lý"
      },
      {
        "en": "Appointment",
        "vi": "Lịch hẹn"
      },
      {
        "en": "Water",
        "vi": "Nước"
      },
      {
        "en": "Name",
        "vi": "Tên"
      },
      {
        "en": "Help",
        "vi": "Giúp đỡ"
      }
    ],
    "scenarios": [
      {
        "q": "Tình huống giao tiếp tại spa: Vui lòng chờ một chút Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Let me check that for you.",
          "One moment, please",
          "Could you…?"
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Bạn có thể nhắc lại không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "How may I help you today?",
          "One moment, please.",
          "Could you repeat that?"
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Vui lòng nói chậm hơn một chút Chọn câu tiếng Anh phù hợp.",
        "options": [
          "A little slower, please",
          "I’ll ask my manager to assist you.",
          "Could you repeat that, please?"
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Xin lỗi, bạn có thể nhắc lại không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Do you…?",
          "I’m sorry, could you repeat that?",
          "Would you like some water?"
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Bạn có thể nói chậm hơn một chút không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "May I have your name, please?",
          "Would you like…?",
          "Could you speak a little more slowly, please?"
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Để tôi kiểm tra lại giúp bạn. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Let me check that for you.",
          "May I…?",
          "Thank you for your patience."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Vui lòng chờ tôi một chút. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Could you…?",
          "One moment, please.",
          "I’ll be right with you."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Tôi sẽ nhờ quản lý hỗ trợ bạn. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Please let me know if you need help.",
          "How may I help you today?",
          "I’ll ask my manager to assist you."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Bạn có… / Bạn có muốn…? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Do you…?",
          "Could you repeat that, please?",
          "I’m happy to help."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Bạn có muốn…? (lịch sự hơn) Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Would you like some water?",
          "Would you like…?",
          "One moment, please"
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Tôi có thể…? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Could you repeat that?",
          "May I have your name, please?",
          "May I…?"
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Bạn có thể…? (lịch sự) Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Could you…?",
          "Thank you for your patience.",
          "A little slower, please"
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Hôm nay tôi có thể hỗ trợ gì cho bạn? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’ll be right with you.",
          "How may I help you today?",
          "I’m sorry, could you repeat that?"
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Bạn có thể nhắc lại được không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Could you speak a little more slowly, please?",
          "Please let me know if you need help.",
          "Could you repeat that, please?"
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Bạn có muốn dùng chút nước không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Would you like some water?",
          "I’m happy to help.",
          "Let me check that for you."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Cho tôi xin tên được không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "One moment, please",
          "May I have your name, please?",
          "One moment, please."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Cảm ơn bạn đã kiên nhẫn. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’ll ask my manager to assist you.",
          "Could you repeat that?",
          "Thank you for your patience."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Tôi sẽ hỗ trợ bạn ngay. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’ll be right with you.",
          "A little slower, please",
          "Do you…?"
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Hãy cho tôi biết nếu bạn cần hỗ trợ. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’m sorry, could you repeat that?",
          "Please let me know if you need help.",
          "Would you like…?"
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Tôi rất sẵn lòng hỗ trợ. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "May I…?",
          "Could you speak a little more slowly, please?",
          "I’m happy to help."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      }
    ],
    "sourceNote": "Giáo trình English for Spa Professionals – Chương 1–3"
  },
  {
    "id": 2,
    "title": "Đón tiếp khách & đặt lịch",
    "subtitle": "Chào đón, xác nhận booking và hướng dẫn khách",
    "status": "ready",
    "goal": "Biết chào đón khách, xác nhận lịch hẹn, hướng dẫn khách ngồi chờ và hỏi nhu cầu ban đầu khi khách chưa đặt lịch.",
    "vocabulary": [
      {
        "en": "Appointment",
        "vi": "Lịch hẹn",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Reservation",
        "vi": "Đặt chỗ / đặt lịch",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Guest",
        "vi": "Khách",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Client",
        "vi": "Khách hàng",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Reception",
        "vi": "Quầy lễ tân",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Receptionist",
        "vi": "Nhân viên lễ tân",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Treatment room",
        "vi": "Phòng dịch vụ",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Waiting area",
        "vi": "Khu vực chờ",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Name",
        "vi": "Tên",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Phone number",
        "vi": "Số điện thoại",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Available",
        "vi": "Còn trống / có thể sắp xếp",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Availability",
        "vi": "Khung giờ còn trống",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Fully booked",
        "vi": "Đã kín lịch",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Reschedule",
        "vi": "Đổi lịch",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Cancel",
        "vi": "Hủy lịch",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Booking",
        "vi": "Lịch đặt",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Refreshments",
        "vi": "Đồ ăn nhẹ / thức uống",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Therapist",
        "vi": "Kỹ thuật viên",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Consultant",
        "vi": "Chuyên viên tư vấn",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Facial",
        "vi": "Chăm sóc da mặt",
        "pronunciation": "",
        "note": ""
      }
    ],
    "sentences": [
      {
        "en": "Welcome to Sorella!",
        "vi": "Chào mừng bạn đến Sorella!",
        "pronunciation": "",
        "note": "Câu chào đón khách."
      },
      {
        "en": "Do you have an appointment today?",
        "vi": "Hôm nay bạn có lịch hẹn không?",
        "pronunciation": "",
        "note": "Xác nhận khách có lịch hẹn."
      },
      {
        "en": "Yes, I have an appointment at 2 PM.",
        "vi": "Có, tôi có lịch hẹn lúc 2 giờ chiều.",
        "pronunciation": "",
        "note": "Khách xác nhận lịch hẹn."
      },
      {
        "en": "Wonderful.",
        "vi": "Tuyệt vời.",
        "pronunciation": "",
        "note": "Phản hồi thân thiện."
      },
      {
        "en": "May I have your name, please?",
        "vi": "Cho tôi xin tên của bạn nhé?",
        "pronunciation": "",
        "note": "Xin tên để kiểm tra booking."
      },
      {
        "en": "My name is Anna.",
        "vi": "Tôi tên Anna.",
        "pronunciation": "",
        "note": "Khách giới thiệu tên."
      },
      {
        "en": "Thank you, Anna. Let me check your booking.",
        "vi": "Cảm ơn Anna. Để tôi kiểm tra lịch hẹn nhé.",
        "pronunciation": "",
        "note": "Thông báo đang kiểm tra booking."
      },
      {
        "en": "Everything is confirmed.",
        "vi": "Mọi thông tin đã được xác nhận.",
        "pronunciation": "",
        "note": "Xác nhận lịch hẹn."
      },
      {
        "en": "Please have a seat.",
        "vi": "Mời bạn ngồi.",
        "pronunciation": "",
        "note": "Hướng dẫn khách ngồi chờ."
      },
      {
        "en": "Would you like some water?",
        "vi": "Bạn có muốn dùng chút nước không?",
        "pronunciation": "",
        "note": "Mời khách dùng nước."
      },
      {
        "en": "How may I help you today?",
        "vi": "Hôm nay tôi có thể hỗ trợ gì cho bạn?",
        "pronunciation": "",
        "note": "Mở đầu khi khách chưa có lịch hẹn."
      },
      {
        "en": "I’d like to have a facial.",
        "vi": "Tôi muốn chăm sóc da mặt.",
        "pronunciation": "",
        "note": "Khách nói nhu cầu dịch vụ."
      },
      {
        "en": "Of course.",
        "vi": "Dĩ nhiên rồi.",
        "pronunciation": "",
        "note": "Phản hồi lịch sự."
      },
      {
        "en": "May I ask what your main skin concern is?",
        "vi": "Tôi có thể hỏi vấn đề da bạn quan tâm nhất là gì không?",
        "pronunciation": "",
        "note": "Hỏi nhu cầu ban đầu."
      },
      {
        "en": "Our consultant can have a look at your skin and guide you.",
        "vi": "Chuyên viên tư vấn có thể kiểm tra da và hướng dẫn bạn.",
        "pronunciation": "",
        "note": "Hướng dẫn khách gặp chuyên viên tư vấn."
      },
      {
        "en": "Let me check our availability for you.",
        "vi": "Để tôi kiểm tra khung giờ còn trống giúp bạn.",
        "pronunciation": "",
        "note": "Khi khách muốn đổi lịch."
      },
      {
        "en": "May I help you reschedule?",
        "vi": "Tôi có thể hỗ trợ bạn đổi lịch không?",
        "pronunciation": "",
        "note": "Câu luyện tập đổi lịch."
      },
      {
        "en": "Let me check your booking.",
        "vi": "Để tôi kiểm tra lịch hẹn của bạn.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Our therapist will be with you shortly.",
        "vi": "Kỹ thuật viên sẽ đến hỗ trợ bạn ngay.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "We’d be happy to check our availability for you.",
        "vi": "Chúng tôi rất sẵn lòng kiểm tra lịch trống cho bạn.",
        "pronunciation": "",
        "note": ""
      }
    ],
    "matching": [
      {
        "en": "Appointment",
        "vi": "Lịch hẹn"
      },
      {
        "en": "Reservation",
        "vi": "Đặt chỗ / đặt lịch"
      },
      {
        "en": "Guest",
        "vi": "Khách"
      },
      {
        "en": "Client",
        "vi": "Khách hàng"
      },
      {
        "en": "Reception",
        "vi": "Quầy lễ tân"
      },
      {
        "en": "Receptionist",
        "vi": "Nhân viên lễ tân"
      },
      {
        "en": "Treatment room",
        "vi": "Phòng dịch vụ"
      },
      {
        "en": "Waiting area",
        "vi": "Khu vực chờ"
      },
      {
        "en": "Name",
        "vi": "Tên"
      },
      {
        "en": "Phone number",
        "vi": "Số điện thoại"
      },
      {
        "en": "Available",
        "vi": "Còn trống / có thể sắp xếp"
      },
      {
        "en": "Availability",
        "vi": "Khung giờ còn trống"
      },
      {
        "en": "Fully booked",
        "vi": "Đã kín lịch"
      },
      {
        "en": "Reschedule",
        "vi": "Đổi lịch"
      },
      {
        "en": "Cancel",
        "vi": "Hủy lịch"
      },
      {
        "en": "Booking",
        "vi": "Lịch đặt"
      },
      {
        "en": "Refreshments",
        "vi": "Đồ ăn nhẹ / thức uống"
      },
      {
        "en": "Therapist",
        "vi": "Kỹ thuật viên"
      },
      {
        "en": "Consultant",
        "vi": "Chuyên viên tư vấn"
      },
      {
        "en": "Facial",
        "vi": "Chăm sóc da mặt"
      }
    ],
    "scenarios": [
      {
        "q": "Tình huống đón tiếp: Chào mừng bạn đến Sorella! Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’d like to have a facial.",
          "My name is Anna.",
          "Welcome to Sorella!"
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống đón tiếp: Hôm nay bạn có lịch hẹn không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Do you have an appointment today?",
          "Thank you, Anna. Let me check your booking.",
          "Of course."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống đón tiếp: Có, tôi có lịch hẹn lúc 2 giờ chiều. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Everything is confirmed.",
          "Yes, I have an appointment at 2 PM.",
          "May I ask what your main skin concern is?"
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống đón tiếp: Tuyệt vời. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Our consultant can have a look at your skin and guide you.",
          "Please have a seat.",
          "Wonderful."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống đón tiếp: Cho tôi xin tên của bạn nhé? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "May I have your name, please?",
          "Would you like some water?",
          "Let me check our availability for you."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống đón tiếp: Tôi tên Anna. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "How may I help you today?",
          "My name is Anna.",
          "May I help you reschedule?"
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống đón tiếp: Cảm ơn Anna. Để tôi kiểm tra lịch hẹn nhé. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Let me check your booking.",
          "I’d like to have a facial.",
          "Thank you, Anna. Let me check your booking."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống đón tiếp: Mọi thông tin đã được xác nhận. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Everything is confirmed.",
          "Of course.",
          "Our therapist will be with you shortly."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Mời bạn ngồi. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "May I ask what your main skin concern is?",
          "Please have a seat.",
          "We’d be happy to check our availability for you."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Bạn có muốn dùng chút nước không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Welcome to Sorella!",
          "Our consultant can have a look at your skin and guide you.",
          "Would you like some water?"
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Hôm nay tôi có thể hỗ trợ gì cho bạn? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "How may I help you today?",
          "Let me check our availability for you.",
          "Do you have an appointment today?"
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Tôi muốn chăm sóc da mặt. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "May I help you reschedule?",
          "I’d like to have a facial.",
          "Yes, I have an appointment at 2 PM."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Dĩ nhiên rồi. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Wonderful.",
          "Let me check your booking.",
          "Of course."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Tôi có thể hỏi vấn đề da bạn quan tâm nhất là gì không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "May I ask what your main skin concern is?",
          "Our therapist will be with you shortly.",
          "May I have your name, please?"
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Chuyên viên tư vấn có thể kiểm tra da và hướng dẫn bạn. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "We’d be happy to check our availability for you.",
          "Our consultant can have a look at your skin and guide you.",
          "My name is Anna."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Để tôi kiểm tra khung giờ còn trống giúp bạn. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Thank you, Anna. Let me check your booking.",
          "Welcome to Sorella!",
          "Let me check our availability for you."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Tôi có thể hỗ trợ bạn đổi lịch không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "May I help you reschedule?",
          "Do you have an appointment today?",
          "Everything is confirmed."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Để tôi kiểm tra lịch hẹn của bạn. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Yes, I have an appointment at 2 PM.",
          "Let me check your booking.",
          "Please have a seat."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Kỹ thuật viên sẽ đến hỗ trợ bạn ngay. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Would you like some water?",
          "Wonderful.",
          "Our therapist will be with you shortly."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Chúng tôi rất sẵn lòng kiểm tra lịch trống cho bạn. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "We’d be happy to check our availability for you.",
          "May I have your name, please?",
          "How may I help you today?"
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      }
    ],
    "sourceNote": "Giáo trình English for Spa Professionals – Chương 1–3"
  },
  {
    "id": 3,
    "title": "Tư vấn tình trạng da cơ bản",
    "subtitle": "Hỏi nhu cầu, hiểu mô tả da và ghi nhận thông tin",
    "status": "ready",
    "goal": "Biết hỏi khách về mối quan tâm chính, hiểu từ mô tả da và chuyển thông tin cho chuyên viên phụ trách. Nhân viên chỉ mô tả và ghi nhận; không tự chẩn đoán hoặc cam kết kết quả.",
    "vocabulary": [
      {
        "en": "Oily skin",
        "vi": "Da dầu",
        "pronunciation": "",
        "note": "Your skin looks oily. – Da bạn có vẻ dầu."
      },
      {
        "en": "Dry skin",
        "vi": "Da khô",
        "pronunciation": "",
        "note": "Is your skin usually dry? – Da bạn thường khô không?"
      },
      {
        "en": "Combination skin",
        "vi": "Da hỗn hợp",
        "pronunciation": "",
        "note": "Do you have combination skin? – Da bạn thuộc loại hỗn hợp không?"
      },
      {
        "en": "Sensitive skin",
        "vi": "Da nhạy cảm",
        "pronunciation": "",
        "note": "Is your skin sensitive? – Da bạn có da nhạy cảm không?"
      },
      {
        "en": "Normal skin",
        "vi": "Da thường",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Dehydrated skin",
        "vi": "Da thiếu nước",
        "pronunciation": "",
        "note": "Dehydrated skin can feel tight. – Da thiếu nước có thể có cảm giác căng."
      },
      {
        "en": "Acne",
        "vi": "Mụn trứng cá / mụn",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Hidden acne",
        "vi": "Mụn ẩn",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Whiteheads",
        "vi": "Mụn đầu trắng",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Blackheads",
        "vi": "Mụn đầu đen",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Enlarged pores",
        "vi": "Lỗ chân lông to",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Pigmentation",
        "vi": "Tăng sắc tố",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Melasma",
        "vi": "Nám",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Freckles",
        "vi": "Tàn nhang",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Acne scars",
        "vi": "Sẹo mụn",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Uneven skin tone",
        "vi": "Da không đều màu",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Dull skin",
        "vi": "Da xỉn màu",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Fine lines",
        "vi": "Nếp nhăn nhỏ",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Sagging skin",
        "vi": "Da chảy xệ",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Redness",
        "vi": "Tình trạng đỏ da",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Irritation",
        "vi": "Kích ứng",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Skin type",
        "vi": "Loại da",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Skin concern",
        "vi": "Vấn đề da",
        "pronunciation": "",
        "note": ""
      }
    ],
    "sentences": [
      {
        "en": "What is your main skin concern?",
        "vi": "Vấn đề da bạn quan tâm nhất là gì?",
        "pronunciation": "",
        "note": "Câu hỏi khai thác nhu cầu."
      },
      {
        "en": "What would you most like to improve today?",
        "vi": "Hôm nay bạn muốn cải thiện điều gì nhất?",
        "pronunciation": "",
        "note": "Câu hỏi xác định mục tiêu."
      },
      {
        "en": "How long have you had this concern?",
        "vi": "Bạn gặp tình trạng này bao lâu rồi?",
        "pronunciation": "",
        "note": "Hỏi thời gian xuất hiện."
      },
      {
        "en": "Have you had any treatments before?",
        "vi": "Trước đây bạn đã từng thực hiện treatment nào chưa?",
        "pronunciation": "",
        "note": "Hỏi tiền sử treatment."
      },
      {
        "en": "Is your skin sensitive or irritated recently?",
        "vi": "Gần đây da bạn có nhạy cảm hoặc kích ứng không?",
        "pronunciation": "",
        "note": "Hỏi tình trạng gần đây."
      },
      {
        "en": "Are you currently using any skincare products?",
        "vi": "Hiện tại bạn có đang sử dụng sản phẩm chăm sóc da nào không?",
        "pronunciation": "",
        "note": "Hỏi sản phẩm đang dùng."
      },
      {
        "en": "Do you have any known allergies?",
        "vi": "Bạn có dị ứng nào đã biết không?",
        "pronunciation": "",
        "note": "Ghi nhận dị ứng."
      },
      {
        "en": "I’m concerned about my acne.",
        "vi": "Tôi đang lo lắng về tình trạng mụn.",
        "pronunciation": "",
        "note": "Cách khách mô tả vấn đề da."
      },
      {
        "en": "My skin feels dry and tight.",
        "vi": "Da tôi cảm thấy khô và căng.",
        "pronunciation": "",
        "note": "Cách khách mô tả cảm giác da."
      },
      {
        "en": "I have enlarged pores around my nose.",
        "vi": "Tôi có lỗ chân lông to quanh vùng mũi.",
        "pronunciation": "",
        "note": "Cách khách mô tả vấn đề da."
      },
      {
        "en": "I have some dark spots on my cheeks.",
        "vi": "Tôi có một vài đốm sẫm màu ở hai bên má.",
        "pronunciation": "",
        "note": "Cách khách mô tả vấn đề da."
      },
      {
        "en": "My skin looks dull and uneven.",
        "vi": "Da tôi trông xỉn màu và không đều.",
        "pronunciation": "",
        "note": "Cách khách mô tả vấn đề da."
      },
      {
        "en": "Before recommending a treatment, I’d love to understand more about your current concerns.",
        "vi": "Trước khi đề xuất liệu trình, tôi muốn tìm hiểu thêm về những vấn đề da bạn đang quan tâm.",
        "pronunciation": "",
        "note": "Mở đầu hội thoại tư vấn."
      },
      {
        "en": "Thank you for sharing. I’ll note that down for our consultant.",
        "vi": "Cảm ơn bạn đã chia sẻ. Tôi sẽ ghi lại thông tin này để chuyên viên tư vấn hỗ trợ.",
        "pronunciation": "",
        "note": "Ghi nhận và chuyển thông tin."
      },
      {
        "en": "I’ll note that down for our consultant.",
        "vi": "Tôi sẽ ghi lại thông tin này để chuyên viên tư vấn hỗ trợ.",
        "pronunciation": "",
        "note": "Câu xác nhận sau khi nghe khách chia sẻ."
      },
      {
        "en": "What would you most like to improve?",
        "vi": "Bạn muốn cải thiện điều gì nhất?",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Let me assess your skin first.",
        "vi": "Để tôi đánh giá da trước.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Your treatment plan will be personalized.",
        "vi": "Liệu trình của bạn sẽ được cá nhân hóa.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Could you tell me about your main skin concern?",
        "vi": "Bạn có thể cho tôi biết vấn đề da chính không?",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "When did you first notice it?",
        "vi": "Bạn bắt đầu nhận thấy điều này từ khi nào?",
        "pronunciation": "",
        "note": ""
      }
    ],
    "matching": [
      {
        "en": "Oily skin",
        "vi": "Da dầu"
      },
      {
        "en": "Dry skin",
        "vi": "Da khô"
      },
      {
        "en": "Combination skin",
        "vi": "Da hỗn hợp"
      },
      {
        "en": "Sensitive skin",
        "vi": "Da nhạy cảm"
      },
      {
        "en": "Normal skin",
        "vi": "Da thường"
      },
      {
        "en": "Dehydrated skin",
        "vi": "Da thiếu nước"
      },
      {
        "en": "Acne",
        "vi": "Mụn trứng cá / mụn"
      },
      {
        "en": "Hidden acne",
        "vi": "Mụn ẩn"
      },
      {
        "en": "Whiteheads",
        "vi": "Mụn đầu trắng"
      },
      {
        "en": "Blackheads",
        "vi": "Mụn đầu đen"
      },
      {
        "en": "Enlarged pores",
        "vi": "Lỗ chân lông to"
      },
      {
        "en": "Pigmentation",
        "vi": "Tăng sắc tố"
      },
      {
        "en": "Melasma",
        "vi": "Nám"
      },
      {
        "en": "Freckles",
        "vi": "Tàn nhang"
      },
      {
        "en": "Acne scars",
        "vi": "Sẹo mụn"
      },
      {
        "en": "Uneven skin tone",
        "vi": "Da không đều màu"
      },
      {
        "en": "Dull skin",
        "vi": "Da xỉn màu"
      },
      {
        "en": "Fine lines",
        "vi": "Nếp nhăn nhỏ"
      },
      {
        "en": "Sagging skin",
        "vi": "Da chảy xệ"
      },
      {
        "en": "Redness",
        "vi": "Tình trạng đỏ da"
      }
    ],
    "scenarios": [
      {
        "q": "Trong buổi tư vấn da, bạn cần nói: Vấn đề da bạn quan tâm nhất là gì? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "What is your main skin concern?",
          "Are you currently using any skincare products?",
          "My skin looks dull and uneven."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong buổi tư vấn da, bạn cần nói: Hôm nay bạn muốn cải thiện điều gì nhất? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Do you have any known allergies?",
          "What would you most like to improve today?",
          "Before recommending a treatment, I’d love to understand more about your current concerns."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong buổi tư vấn da, bạn cần nói: Bạn gặp tình trạng này bao lâu rồi? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Thank you for sharing. I’ll note that down for our consultant.",
          "I’m concerned about my acne.",
          "How long have you had this concern?"
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong buổi tư vấn da, bạn cần nói: Trước đây bạn đã từng thực hiện treatment nào chưa? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Have you had any treatments before?",
          "My skin feels dry and tight.",
          "I’ll note that down for our consultant."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong buổi tư vấn da, bạn cần nói: Gần đây da bạn có nhạy cảm hoặc kích ứng không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I have enlarged pores around my nose.",
          "Is your skin sensitive or irritated recently?",
          "What would you most like to improve?"
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong buổi tư vấn da, bạn cần nói: Hiện tại bạn có đang sử dụng sản phẩm chăm sóc da nào không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Let me assess your skin first.",
          "I have some dark spots on my cheeks.",
          "Are you currently using any skincare products?"
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong buổi tư vấn da, bạn cần nói: Bạn có dị ứng nào đã biết không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Do you have any known allergies?",
          "My skin looks dull and uneven.",
          "Your treatment plan will be personalized."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong buổi tư vấn da, bạn cần nói: Tôi đang lo lắng về tình trạng mụn. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Before recommending a treatment, I’d love to understand more about your current concerns.",
          "I’m concerned about my acne.",
          "Could you tell me about your main skin concern?"
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong buổi tư vấn da, bạn cần nói: Da tôi cảm thấy khô và căng. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "When did you first notice it?",
          "Thank you for sharing. I’ll note that down for our consultant.",
          "My skin feels dry and tight."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong buổi tư vấn da, bạn cần nói: Tôi có lỗ chân lông to quanh vùng mũi. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I have enlarged pores around my nose.",
          "I’ll note that down for our consultant.",
          "What is your main skin concern?"
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong buổi tư vấn da, bạn cần nói: Tôi có một vài đốm sẫm màu ở hai bên má. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "What would you most like to improve?",
          "I have some dark spots on my cheeks.",
          "What would you most like to improve today?"
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong buổi tư vấn da, bạn cần nói: Da tôi trông xỉn màu và không đều. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "How long have you had this concern?",
          "Let me assess your skin first.",
          "My skin looks dull and uneven."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong buổi tư vấn da, bạn cần nói: Trước khi đề xuất liệu trình, tôi muốn tìm hiểu thêm về những vấn đề da bạn đang quan tâm. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Before recommending a treatment, I’d love to understand more about your current concerns.",
          "Your treatment plan will be personalized.",
          "Have you had any treatments before?"
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong buổi tư vấn da, bạn cần nói: Cảm ơn bạn đã chia sẻ. Tôi sẽ ghi lại thông tin này để chuyên viên tư vấn hỗ trợ. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Could you tell me about your main skin concern?",
          "Thank you for sharing. I’ll note that down for our consultant.",
          "Is your skin sensitive or irritated recently?"
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong buổi tư vấn da, bạn cần nói: Tôi sẽ ghi lại thông tin này để chuyên viên tư vấn hỗ trợ. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Are you currently using any skincare products?",
          "When did you first notice it?",
          "I’ll note that down for our consultant."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong buổi tư vấn da, bạn cần nói: Bạn muốn cải thiện điều gì nhất? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "What would you most like to improve?",
          "What is your main skin concern?",
          "Do you have any known allergies?"
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong buổi tư vấn da, bạn cần nói: Để tôi đánh giá da trước. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "What would you most like to improve today?",
          "Let me assess your skin first.",
          "I’m concerned about my acne."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong buổi tư vấn da, bạn cần nói: Liệu trình của bạn sẽ được cá nhân hóa. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "My skin feels dry and tight.",
          "How long have you had this concern?",
          "Your treatment plan will be personalized."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong buổi tư vấn da, bạn cần nói: Bạn có thể cho tôi biết vấn đề da chính không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Could you tell me about your main skin concern?",
          "Have you had any treatments before?",
          "I have enlarged pores around my nose."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong buổi tư vấn da, bạn cần nói: Bạn bắt đầu nhận thấy điều này từ khi nào? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Is your skin sensitive or irritated recently?",
          "When did you first notice it?",
          "I have some dark spots on my cheeks."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      }
    ],
    "sourceNote": "Giáo trình English for Spa Professionals – Chương 1–3"
  },
  {
    "id": 4,
    "title": "Từ vựng & kiến thức dịch vụ",
    "subtitle": "Facial, mụn, peel, mesotherapy, HIFU và các dịch vụ khác",
    "status": "ready",
    "goal": "Hiểu và sử dụng đúng tên dịch vụ, thuật ngữ cơ bản và cách giải thích ngắn gọn cho khách nước ngoài. Đây là tài liệu ngôn ngữ giao tiếp, không thay thế SOP chuyên môn.",
    "vocabulary": [
      {
        "en": "Facial treatment",
        "vi": "Liệu trình chăm sóc da mặt",
        "pronunciation": "",
        "note": "Facial = chăm sóc da mặt."
      },
      {
        "en": "Deep cleansing",
        "vi": "Làm sạch sâu",
        "pronunciation": "",
        "note": "Deep = sâu; cleansing = làm sạch."
      },
      {
        "en": "Makeup removal",
        "vi": "Tẩy trang",
        "pronunciation": "",
        "note": "Remove makeup = tẩy trang."
      },
      {
        "en": "Cleanser",
        "vi": "Sữa rửa mặt / sản phẩm làm sạch",
        "pronunciation": "",
        "note": "Cleanse = làm sạch."
      },
      {
        "en": "Excess oil",
        "vi": "Dầu thừa",
        "pronunciation": "",
        "note": "Excess = dư thừa."
      },
      {
        "en": "Clogged pores",
        "vi": "Lỗ chân lông bị bít tắc",
        "pronunciation": "",
        "note": "Clogged = tắc nghẽn."
      },
      {
        "en": "Blackheads",
        "vi": "Mụn đầu đen",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Whiteheads",
        "vi": "Mụn đầu trắng",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Exfoliation",
        "vi": "Tẩy tế bào chết",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Hydration",
        "vi": "Cấp nước / cấp ẩm",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Soothing",
        "vi": "Làm dịu",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Skin barrier",
        "vi": "Hàng rào bảo vệ da",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Toner",
        "vi": "Nước cân bằng",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Mask",
        "vi": "Mặt nạ",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Moisturizer",
        "vi": "Kem dưỡng ẩm",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Acne-prone skin",
        "vi": "Da dễ nổi mụn",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Comedones",
        "vi": "Nhân mụn / tổn thương nhân trứng cá",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Closed comedones",
        "vi": "Mụn đầu trắng / nhân kín",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Open comedones",
        "vi": "Mụn đầu đen / nhân hở",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Inflammatory acne",
        "vi": "Mụn viêm",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Papule",
        "vi": "Sẩn viêm",
        "pronunciation": "",
        "note": "Nốt gồ đỏ, không thấy mủ rõ."
      },
      {
        "en": "Pustule",
        "vi": "Mụn mủ",
        "pronunciation": "",
        "note": "Có đầu mủ."
      },
      {
        "en": "Acne marks",
        "vi": "Thâm sau mụn",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Acne scars",
        "vi": "Sẹo mụn",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Congestion",
        "vi": "Tình trạng bít tắc",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Extraction",
        "vi": "Lấy nhân mụn",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Sterile / Sterility",
        "vi": "Vô khuẩn / tính vô khuẩn",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Chemical peel",
        "vi": "Peel hóa học / thay da hóa học",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Peeling solution",
        "vi": "Dung dịch peel",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Skin renewal",
        "vi": "Tái tạo bề mặt da",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Dead skin cells",
        "vi": "Tế bào da chết",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Skin texture",
        "vi": "Kết cấu / bề mặt da",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Neutralization",
        "vi": "Trung hòa",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Neutralizing solution",
        "vi": "Dung dịch trung hòa",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Erythema",
        "vi": "Ban đỏ / đỏ da",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Frosting",
        "vi": "Hiện tượng frosting trong peel",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Sun sensitivity",
        "vi": "Độ nhạy cảm với ánh nắng",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Skin recovery",
        "vi": "Quá trình phục hồi da",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Mesotherapy",
        "vi": "Mesotherapy / liệu pháp meso",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Skin booster",
        "vi": "Liệu pháp cải thiện chất lượng da / skin booster",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Infusion",
        "vi": "Đưa truyền / truyền dưỡng chất (theo tên dịch vụ)",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Active ingredients",
        "vi": "Hoạt chất",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Skin regeneration",
        "vi": "Tái tạo da",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Skin repair",
        "vi": "Phục hồi da",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Elasticity",
        "vi": "Độ đàn hồi",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Skin quality",
        "vi": "Chất lượng da",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Dermis",
        "vi": "Lớp trung bì",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Customized protocol",
        "vi": "Phác đồ cá nhân hóa",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "HIFU",
        "vi": "Sóng siêu âm hội tụ cường độ cao",
        "pronunciation": "",
        "note": "Viết tắt của High-Intensity Focused Ultrasound."
      },
      {
        "en": "Non-invasive",
        "vi": "Không xâm lấn",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Lifting",
        "vi": "Nâng cơ / nâng đường nét",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Skin tightening",
        "vi": "Làm săn chắc da",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Collagen stimulation",
        "vi": "Kích thích collagen",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Collagen remodeling",
        "vi": "Tái cấu trúc collagen",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Facial contour",
        "vi": "Đường nét / đường viền gương mặt",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Skin laxity",
        "vi": "Tình trạng da chùng nhão",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Treatment mapping",
        "vi": "Lập bản đồ vùng điều trị",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Treatment depth",
        "vi": "Độ sâu điều trị",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Energy level",
        "vi": "Mức năng lượng",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Pigmentation",
        "vi": "Tăng sắc tố",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Hyperpigmentation",
        "vi": "Tăng sắc tố da",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Melasma",
        "vi": "Nám",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Freckles",
        "vi": "Tàn nhang",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Dark spots",
        "vi": "Đốm sẫm màu",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Sun spots",
        "vi": "Đốm sắc tố do nắng",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Post-inflammatory hyperpigmentation (PIH)",
        "vi": "Tăng sắc tố sau viêm",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Uneven skin tone",
        "vi": "Da không đều màu",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Sun protection",
        "vi": "Bảo vệ da khỏi ánh nắng",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Lymphatic system",
        "vi": "Hệ bạch huyết",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Lymphatic drainage",
        "vi": "Dẫn lưu bạch huyết",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Facial puffiness",
        "vi": "Tình trạng mặt sưng phù",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Facial sculpting",
        "vi": "Tạo hình / định hình gương mặt",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Jawline",
        "vi": "Đường viền hàm",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Muscle tension",
        "vi": "Căng cứng cơ",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Muscle release",
        "vi": "Giải phóng căng cơ",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Personalized skincare",
        "vi": "Chăm sóc da cá nhân hóa",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Hair removal",
        "vi": "Triệt lông / loại bỏ lông",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Hair reduction",
        "vi": "Giảm lông",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Long-term hair reduction",
        "vi": "Giảm lông lâu dài",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Diode laser",
        "vi": "Laser Diode",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Hair follicle",
        "vi": "Nang lông",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Hair growth cycle",
        "vi": "Chu kỳ phát triển của lông",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Melanin",
        "vi": "Melanin / sắc tố",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Wavelength",
        "vi": "Bước sóng",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Treatment area",
        "vi": "Vùng điều trị",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Sunburn",
        "vi": "Cháy nắng",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Protective eyewear",
        "vi": "Kính bảo hộ mắt",
        "pronunciation": "",
        "note": ""
      }
    ],
    "sentences": [
      {
        "en": "Loss of facial definition",
        "vi": "Mất đường nét gương mặt",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Intense Pulsed Light (IPL)",
        "vi": "Ánh sáng xung cường độ cao",
        "pronunciation": "",
        "note": "IPL không phải laser."
      },
      {
        "en": "Patch test / Test spot",
        "vi": "Thử điểm",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "This facial focuses on deep cleansing and hydration.",
        "vi": "Liệu trình facial này tập trung làm sạch sâu và cấp ẩm.",
        "pronunciation": "",
        "note": "Mẫu câu giải thích facial."
      },
      {
        "en": "Please let me know if your skin feels uncomfortable.",
        "vi": "Hãy cho tôi biết nếu da bạn cảm thấy khó chịu.",
        "pronunciation": "",
        "note": "Câu nhắc khách báo khi khó chịu."
      },
      {
        "en": "The treatment plan will be customized to your skin condition.",
        "vi": "Phác đồ sẽ được cá nhân hóa theo tình trạng da của bạn.",
        "pronunciation": "",
        "note": "Mẫu câu tư vấn."
      },
      {
        "en": "Your treatment areas will be mapped individually.",
        "vi": "Các vùng điều trị sẽ được lập bản đồ riêng cho bạn.",
        "pronunciation": "",
        "note": "Mẫu câu giải thích HIFU."
      },
      {
        "en": "Which area would you like to treat?",
        "vi": "Bạn muốn thực hiện ở vùng nào?",
        "pronunciation": "",
        "note": "Câu hỏi dùng khi tư vấn hair removal."
      },
      {
        "en": "We’ll start with a consultation.",
        "vi": "Chúng ta sẽ bắt đầu bằng buổi tư vấn.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "A skin assessment is needed first.",
        "vi": "Cần đánh giá tình trạng da trước.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Your protocol will be personalized.",
        "vi": "Phác đồ của bạn sẽ được cá nhân hóa.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Let me explain what is included in this treatment.",
        "vi": "Để tôi giải thích những gì bao gồm trong liệu trình này.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Our specialist will explain the treatment in detail.",
        "vi": "Chuyên viên sẽ giải thích chi tiết về liệu trình.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "I can explain the basic steps of this service.",
        "vi": "Tôi có thể giải thích các bước cơ bản của dịch vụ này.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "This treatment focuses on your skin concerns.",
        "vi": "Liệu trình này tập trung vào các vấn đề da của bạn.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "The specialist will explain the protocol.",
        "vi": "Chuyên viên sẽ giải thích phác đồ.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "We will assess your skin before proceeding.",
        "vi": "Chúng tôi sẽ đánh giá da trước khi thực hiện.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Please ask our specialist about technical details.",
        "vi": "Vui lòng hỏi chuyên viên về chi tiết chuyên môn.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "The treatment plan depends on your skin assessment.",
        "vi": "Kế hoạch điều trị phụ thuộc vào đánh giá da.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Please ask our specialist about technical details.",
        "vi": "Vui lòng hỏi chuyên viên về các chi tiết chuyên môn.",
        "pronunciation": "",
        "note": ""
      }
    ],
    "matching": [
      {
        "en": "Facial treatment",
        "vi": "Liệu trình chăm sóc da mặt"
      },
      {
        "en": "Deep cleansing",
        "vi": "Làm sạch sâu"
      },
      {
        "en": "Makeup removal",
        "vi": "Tẩy trang"
      },
      {
        "en": "Cleanser",
        "vi": "Sữa rửa mặt / sản phẩm làm sạch"
      },
      {
        "en": "Excess oil",
        "vi": "Dầu thừa"
      },
      {
        "en": "Clogged pores",
        "vi": "Lỗ chân lông bị bít tắc"
      },
      {
        "en": "Blackheads",
        "vi": "Mụn đầu đen"
      },
      {
        "en": "Whiteheads",
        "vi": "Mụn đầu trắng"
      },
      {
        "en": "Exfoliation",
        "vi": "Tẩy tế bào chết"
      },
      {
        "en": "Hydration",
        "vi": "Cấp nước / cấp ẩm"
      },
      {
        "en": "Soothing",
        "vi": "Làm dịu"
      },
      {
        "en": "Skin barrier",
        "vi": "Hàng rào bảo vệ da"
      },
      {
        "en": "Toner",
        "vi": "Nước cân bằng"
      },
      {
        "en": "Mask",
        "vi": "Mặt nạ"
      },
      {
        "en": "Moisturizer",
        "vi": "Kem dưỡng ẩm"
      },
      {
        "en": "Acne-prone skin",
        "vi": "Da dễ nổi mụn"
      },
      {
        "en": "Comedones",
        "vi": "Nhân mụn / tổn thương nhân trứng cá"
      },
      {
        "en": "Closed comedones",
        "vi": "Mụn đầu trắng / nhân kín"
      },
      {
        "en": "Open comedones",
        "vi": "Mụn đầu đen / nhân hở"
      },
      {
        "en": "Inflammatory acne",
        "vi": "Mụn viêm"
      }
    ],
    "scenarios": [
      {
        "q": "Tình huống giao tiếp tại spa: Mất đường nét gương mặt Chọn câu tiếng Anh phù hợp.",
        "options": [
          "The treatment plan will be customized to your skin condition.",
          "Loss of facial definition",
          "Let me explain what is included in this treatment."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Ánh sáng xung cường độ cao Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Our specialist will explain the treatment in detail.",
          "Your treatment areas will be mapped individually.",
          "Intense Pulsed Light (IPL)"
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Thử điểm Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Patch test / Test spot",
          "Which area would you like to treat?",
          "I can explain the basic steps of this service."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Liệu trình facial này tập trung làm sạch sâu và cấp ẩm. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "We’ll start with a consultation.",
          "This facial focuses on deep cleansing and hydration.",
          "This treatment focuses on your skin concerns."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Hãy cho tôi biết nếu da bạn cảm thấy khó chịu. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "The specialist will explain the protocol.",
          "A skin assessment is needed first.",
          "Please let me know if your skin feels uncomfortable."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Phác đồ sẽ được cá nhân hóa theo tình trạng da của bạn. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "The treatment plan will be customized to your skin condition.",
          "Your protocol will be personalized.",
          "We will assess your skin before proceeding."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Các vùng điều trị sẽ được lập bản đồ riêng cho bạn. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Let me explain what is included in this treatment.",
          "Your treatment areas will be mapped individually.",
          "Please ask our specialist about technical details."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Bạn muốn thực hiện ở vùng nào? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "The treatment plan depends on your skin assessment.",
          "Our specialist will explain the treatment in detail.",
          "Which area would you like to treat?"
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Chúng ta sẽ bắt đầu bằng buổi tư vấn. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "We’ll start with a consultation.",
          "I can explain the basic steps of this service.",
          "Loss of facial definition"
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Cần đánh giá tình trạng da trước. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "This treatment focuses on your skin concerns.",
          "A skin assessment is needed first.",
          "Intense Pulsed Light (IPL)"
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Phác đồ của bạn sẽ được cá nhân hóa. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Patch test / Test spot",
          "The specialist will explain the protocol.",
          "Your protocol will be personalized."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Để tôi giải thích những gì bao gồm trong liệu trình này. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Let me explain what is included in this treatment.",
          "We will assess your skin before proceeding.",
          "This facial focuses on deep cleansing and hydration."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Chuyên viên sẽ giải thích chi tiết về liệu trình. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Please ask our specialist about technical details.",
          "Our specialist will explain the treatment in detail.",
          "Please let me know if your skin feels uncomfortable."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Tôi có thể giải thích các bước cơ bản của dịch vụ này. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "The treatment plan will be customized to your skin condition.",
          "The treatment plan depends on your skin assessment.",
          "I can explain the basic steps of this service."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Liệu trình này tập trung vào các vấn đề da của bạn. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "This treatment focuses on your skin concerns.",
          "Loss of facial definition",
          "Your treatment areas will be mapped individually."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Chuyên viên sẽ giải thích phác đồ. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Intense Pulsed Light (IPL)",
          "The specialist will explain the protocol.",
          "Which area would you like to treat?"
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Chúng tôi sẽ đánh giá da trước khi thực hiện. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "We’ll start with a consultation.",
          "Patch test / Test spot",
          "We will assess your skin before proceeding."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Vui lòng hỏi chuyên viên về chi tiết chuyên môn. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Please ask our specialist about technical details.",
          "This facial focuses on deep cleansing and hydration.",
          "A skin assessment is needed first."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Kế hoạch điều trị phụ thuộc vào đánh giá da. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Please let me know if your skin feels uncomfortable.",
          "The treatment plan depends on your skin assessment.",
          "Your protocol will be personalized."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Khi khách hỏi chi tiết chuyên môn vượt phạm vi của bạn: Vui lòng hỏi chuyên viên về các chi tiết chuyên môn. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Please ask our specialist about technical details.",
          "Please have a seat.",
          "Would you like some water?"
        ],
        "a": 0,
        "why": "Câu này hướng khách đến chuyên viên phụ trách, đúng giới hạn chuyên môn của nhân viên."
      }
    ],
    "sourceNote": "Chapter 04 – Treatment Knowledge"
  },
  {
    "id": 5,
    "title": "Giao tiếp trong quá trình treatment",
    "subtitle": "Thông báo, xin phép và kiểm tra cảm giác của khách",
    "status": "ready",
    "goal": "Biết nói đúng lúc, xin phép trước khi thao tác, theo dõi cảm nhận và tạo cảm giác an tâm cho khách.",
    "vocabulary": [
      {
        "en": "Treatment steps",
        "vi": "Các bước liệu trình",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Consent",
        "vi": "Sự đồng thuận",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Permission",
        "vi": "Sự cho phép",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Comfort",
        "vi": "Sự thoải mái",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Discomfort",
        "vi": "Khó chịu",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Pressure",
        "vi": "Lực tay / áp lực",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Warmth",
        "vi": "Cảm giác ấm nóng",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Burning sensation",
        "vi": "Cảm giác nóng rát",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Cleanse",
        "vi": "Làm sạch",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Cleansing",
        "vi": "Bước làm sạch",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Apply",
        "vi": "Thoa / đắp",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Remove",
        "vi": "Loại bỏ / lau đi",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Mask",
        "vi": "Mặt nạ",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Toner",
        "vi": "Nước cân bằng",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Serum",
        "vi": "Tinh chất",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Peel",
        "vi": "Peel da",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "HIFU",
        "vi": "Công nghệ HIFU",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Mesotherapy",
        "vi": "Mesotherapy / meso",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Facial",
        "vi": "Chăm sóc da mặt",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Stop",
        "vi": "Dừng lại",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Proceed",
        "vi": "Tiếp tục / tiến hành",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Gentle",
        "vi": "Nhẹ nhàng",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Adjust",
        "vi": "Điều chỉnh",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Specialist",
        "vi": "Chuyên viên",
        "pronunciation": "",
        "note": ""
      }
    ],
    "sentences": [
      {
        "en": "Before we begin, I’ll briefly explain the treatment steps.",
        "vi": "Trước khi bắt đầu, tôi sẽ giải thích ngắn gọn các bước của liệu trình.",
        "pronunciation": "",
        "note": "Mở đầu trước treatment."
      },
      {
        "en": "Today, we’ll focus on your main skin concerns.",
        "vi": "Hôm nay, chúng ta sẽ tập trung vào những vấn đề da bạn quan tâm nhất.",
        "pronunciation": "",
        "note": "Giới thiệu mục tiêu buổi treatment."
      },
      {
        "en": "Please let me know if you have any questions.",
        "vi": "Hãy cho tôi biết nếu bạn có bất kỳ câu hỏi nào.",
        "pronunciation": "",
        "note": "Mời khách đặt câu hỏi."
      },
      {
        "en": "Are you comfortable lying in this position?",
        "vi": "Bạn nằm ở tư thế này có thoải mái không?",
        "pronunciation": "",
        "note": "Kiểm tra tư thế."
      },
      {
        "en": "Would you like an extra blanket?",
        "vi": "Bạn có muốn thêm chăn không?",
        "pronunciation": "",
        "note": "Hỏi nhu cầu của khách."
      },
      {
        "en": "May I begin the treatment?",
        "vi": "Tôi có thể bắt đầu liệu trình được chưa?",
        "pronunciation": "",
        "note": "Xin phép bắt đầu."
      },
      {
        "en": "May I cleanse your face now?",
        "vi": "Tôi có thể làm sạch mặt cho bạn bây giờ không?",
        "pronunciation": "",
        "note": "Xin phép trước thao tác."
      },
      {
        "en": "I’m going to work on this area first. Is that okay?",
        "vi": "Tôi sẽ thao tác vùng này trước. Như vậy có được không?",
        "pronunciation": "",
        "note": "Thông báo vùng thao tác và xin phép."
      },
      {
        "en": "You can ask me to stop at any time.",
        "vi": "Bạn có thể yêu cầu tôi dừng bất cứ lúc nào.",
        "pronunciation": "",
        "note": "Tôn trọng quyền yêu cầu dừng."
      },
      {
        "en": "Of course. I’ll stop now.",
        "vi": "Tất nhiên rồi. Tôi sẽ dừng ngay.",
        "pronunciation": "",
        "note": "Khi khách yêu cầu dừng."
      },
      {
        "en": "Are you comfortable?",
        "vi": "Bạn có thoải mái không?",
        "pronunciation": "",
        "note": "Kiểm tra cảm nhận."
      },
      {
        "en": "Is the pressure okay?",
        "vi": "Lực tay như vậy đã phù hợp chưa?",
        "pronunciation": "",
        "note": "Kiểm tra lực tay."
      },
      {
        "en": "Is the temperature comfortable?",
        "vi": "Nhiệt độ như vậy có dễ chịu không?",
        "pronunciation": "",
        "note": "Kiểm tra nhiệt độ."
      },
      {
        "en": "Does your skin feel too warm?",
        "vi": "Da bạn có cảm thấy nóng quá không?",
        "pronunciation": "",
        "note": "Kiểm tra cảm giác nóng."
      },
      {
        "en": "Are you feeling any discomfort?",
        "vi": "Bạn có cảm thấy khó chịu ở đâu không?",
        "pronunciation": "",
        "note": "Kiểm tra khó chịu."
      },
      {
        "en": "Would you like me to adjust the pressure?",
        "vi": "Bạn có muốn tôi điều chỉnh lực tay không?",
        "pronunciation": "",
        "note": "Đề nghị điều chỉnh."
      },
      {
        "en": "Please tell me if anything feels uncomfortable.",
        "vi": "Hãy báo cho tôi nếu có bất kỳ điều gì khiến bạn khó chịu.",
        "pronunciation": "",
        "note": "Nhắc khách phản hồi."
      },
      {
        "en": "I’ll start by cleansing your skin.",
        "vi": "Tôi sẽ bắt đầu bằng bước làm sạch da.",
        "pronunciation": "",
        "note": "Câu chuyển bước."
      },
      {
        "en": "I’m going to remove your makeup first.",
        "vi": "Tôi sẽ tẩy trang trước.",
        "pronunciation": "",
        "note": "Câu chuyển bước."
      },
      {
        "en": "I’ll apply a mask now. Please relax.",
        "vi": "Tôi sẽ đắp mặt nạ. Bạn cứ thư giãn nhé.",
        "pronunciation": "",
        "note": "Câu chuyển bước."
      },
      {
        "en": "I’ll make it gentler. Is this better?",
        "vi": "Tôi sẽ thao tác nhẹ nhàng hơn. Như vậy đã dễ chịu hơn chưa?",
        "pronunciation": "",
        "note": "Khi khách thấy lực tay mạnh."
      },
      {
        "en": "I’ll explain each step before proceeding.",
        "vi": "Tôi sẽ giải thích từng bước trước khi thực hiện.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Is that okay with you?",
        "vi": "Như vậy có được không?",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "May I begin?",
        "vi": "Tôi có thể bắt đầu chưa?",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Please let me know if you feel uncomfortable at any time.",
        "vi": "Hãy báo cho tôi nếu bạn thấy khó chịu bất cứ lúc nào.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Thank you for telling me. I’ll stop for a moment and check your skin.",
        "vi": "Cảm ơn bạn đã báo. Tôi sẽ dừng một chút và kiểm tra da.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "I’ll start by cleansing your skin. Is that okay with you?",
        "vi": "Tôi sẽ bắt đầu bằng bước làm sạch da. Như vậy có được không?",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "The next step is applying the mask.",
        "vi": "Bước tiếp theo là đắp mặt nạ.",
        "pronunciation": "",
        "note": ""
      }
    ],
    "matching": [
      {
        "en": "Treatment steps",
        "vi": "Các bước liệu trình"
      },
      {
        "en": "Consent",
        "vi": "Sự đồng thuận"
      },
      {
        "en": "Permission",
        "vi": "Sự cho phép"
      },
      {
        "en": "Comfort",
        "vi": "Sự thoải mái"
      },
      {
        "en": "Discomfort",
        "vi": "Khó chịu"
      },
      {
        "en": "Pressure",
        "vi": "Lực tay / áp lực"
      },
      {
        "en": "Warmth",
        "vi": "Cảm giác ấm nóng"
      },
      {
        "en": "Burning sensation",
        "vi": "Cảm giác nóng rát"
      },
      {
        "en": "Cleanse",
        "vi": "Làm sạch"
      },
      {
        "en": "Cleansing",
        "vi": "Bước làm sạch"
      },
      {
        "en": "Apply",
        "vi": "Thoa / đắp"
      },
      {
        "en": "Remove",
        "vi": "Loại bỏ / lau đi"
      },
      {
        "en": "Mask",
        "vi": "Mặt nạ"
      },
      {
        "en": "Toner",
        "vi": "Nước cân bằng"
      },
      {
        "en": "Serum",
        "vi": "Tinh chất"
      },
      {
        "en": "Peel",
        "vi": "Peel da"
      },
      {
        "en": "HIFU",
        "vi": "Công nghệ HIFU"
      },
      {
        "en": "Mesotherapy",
        "vi": "Mesotherapy / meso"
      },
      {
        "en": "Facial",
        "vi": "Chăm sóc da mặt"
      },
      {
        "en": "Stop",
        "vi": "Dừng lại"
      }
    ],
    "scenarios": [
      {
        "q": "Trong phòng treatment, bạn cần nói: Trước khi bắt đầu, tôi sẽ giải thích ngắn gọn các bước của liệu trình. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Is the pressure okay?",
          "May I begin the treatment?",
          "Before we begin, I’ll briefly explain the treatment steps."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong phòng treatment, bạn cần nói: Hôm nay, chúng ta sẽ tập trung vào những vấn đề da bạn quan tâm nhất. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Today, we’ll focus on your main skin concerns.",
          "May I cleanse your face now?",
          "Is the temperature comfortable?"
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong phòng treatment, bạn cần nói: Hãy cho tôi biết nếu bạn có bất kỳ câu hỏi nào. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’m going to work on this area first. Is that okay?",
          "Please let me know if you have any questions.",
          "Does your skin feel too warm?"
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong phòng treatment, bạn cần nói: Bạn nằm ở tư thế này có thoải mái không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Are you feeling any discomfort?",
          "You can ask me to stop at any time.",
          "Are you comfortable lying in this position?"
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong phòng treatment, bạn cần nói: Bạn có muốn thêm chăn không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Would you like an extra blanket?",
          "Of course. I’ll stop now.",
          "Would you like me to adjust the pressure?"
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong phòng treatment, bạn cần nói: Tôi có thể bắt đầu liệu trình được chưa? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Are you comfortable?",
          "May I begin the treatment?",
          "Please tell me if anything feels uncomfortable."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong phòng treatment, bạn cần nói: Tôi có thể làm sạch mặt cho bạn bây giờ không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’ll start by cleansing your skin.",
          "Is the pressure okay?",
          "May I cleanse your face now?"
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong phòng treatment, bạn cần nói: Tôi sẽ thao tác vùng này trước. Như vậy có được không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’m going to work on this area first. Is that okay?",
          "Is the temperature comfortable?",
          "I’m going to remove your makeup first."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong phòng treatment, bạn cần nói: Bạn có thể yêu cầu tôi dừng bất cứ lúc nào. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Does your skin feel too warm?",
          "You can ask me to stop at any time.",
          "I’ll apply a mask now. Please relax."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong phòng treatment, bạn cần nói: Tất nhiên rồi. Tôi sẽ dừng ngay. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’ll make it gentler. Is this better?",
          "Are you feeling any discomfort?",
          "Of course. I’ll stop now."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong phòng treatment, bạn cần nói: Bạn có thoải mái không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Are you comfortable?",
          "Would you like me to adjust the pressure?",
          "I’ll explain each step before proceeding."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong phòng treatment, bạn cần nói: Lực tay như vậy đã phù hợp chưa? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Please tell me if anything feels uncomfortable.",
          "Is the pressure okay?",
          "Is that okay with you?"
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong phòng treatment, bạn cần nói: Nhiệt độ như vậy có dễ chịu không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "May I begin?",
          "I’ll start by cleansing your skin.",
          "Is the temperature comfortable?"
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong phòng treatment, bạn cần nói: Da bạn có cảm thấy nóng quá không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Does your skin feel too warm?",
          "I’m going to remove your makeup first.",
          "Please let me know if you feel uncomfortable at any time."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong phòng treatment, bạn cần nói: Bạn có cảm thấy khó chịu ở đâu không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’ll apply a mask now. Please relax.",
          "Are you feeling any discomfort?",
          "Thank you for telling me. I’ll stop for a moment and check your skin."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong phòng treatment, bạn cần nói: Bạn có muốn tôi điều chỉnh lực tay không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’ll start by cleansing your skin. Is that okay with you?",
          "I’ll make it gentler. Is this better?",
          "Would you like me to adjust the pressure?"
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong phòng treatment, bạn cần nói: Hãy báo cho tôi nếu có bất kỳ điều gì khiến bạn khó chịu. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Please tell me if anything feels uncomfortable.",
          "I’ll explain each step before proceeding.",
          "The next step is applying the mask."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong phòng treatment, bạn cần nói: Tôi sẽ bắt đầu bằng bước làm sạch da. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Is that okay with you?",
          "I’ll start by cleansing your skin.",
          "Before we begin, I’ll briefly explain the treatment steps."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong phòng treatment, bạn cần nói: Tôi sẽ tẩy trang trước. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Today, we’ll focus on your main skin concerns.",
          "May I begin?",
          "I’m going to remove your makeup first."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Trong phòng treatment, bạn cần nói: Tôi sẽ đắp mặt nạ. Bạn cứ thư giãn nhé. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’ll apply a mask now. Please relax.",
          "Please let me know if you feel uncomfortable at any time.",
          "Please let me know if you have any questions."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      }
    ],
    "sourceNote": "Chapter 05 – Treatment Communication; Quy trình dịch vụ 2026; Kịch bản tương tác KTV"
  },
  {
    "id": 6,
    "title": "Chăm sóc sau điều trị & hỏi thăm",
    "subtitle": "Hướng dẫn aftercare và follow-up khách hàng",
    "status": "ready",
    "goal": "Biết hướng dẫn khách sau dịch vụ, dùng từ vựng về chăm sóc tại nhà, phục hồi và theo dõi tình trạng da; follow-up theo quy trình Sorella.",
    "vocabulary": [
      {
        "en": "Aftercare",
        "vi": "Chăm sóc sau điều trị",
        "pronunciation": "",
        "note": "Aftercare instructions."
      },
      {
        "en": "Post-treatment",
        "vi": "Sau điều trị",
        "pronunciation": "",
        "note": "Post-treatment care."
      },
      {
        "en": "Recovery",
        "vi": "Phục hồi",
        "pronunciation": "",
        "note": "Skin recovery."
      },
      {
        "en": "Skin reaction",
        "vi": "Phản ứng da",
        "pronunciation": "",
        "note": "Any skin reaction."
      },
      {
        "en": "Redness",
        "vi": "Đỏ da",
        "pronunciation": "",
        "note": "Mild redness."
      },
      {
        "en": "Irritation",
        "vi": "Kích ứng",
        "pronunciation": "",
        "note": "Skin irritation."
      },
      {
        "en": "Sensitivity",
        "vi": "Độ nhạy cảm",
        "pronunciation": "",
        "note": "Skin sensitivity."
      },
      {
        "en": "Swelling",
        "vi": "Sưng",
        "pronunciation": "",
        "note": "Swelling or discomfort."
      },
      {
        "en": "Dryness",
        "vi": "Khô da",
        "pronunciation": "",
        "note": "Skin dryness."
      },
      {
        "en": "Flaking",
        "vi": "Bong / vảy da",
        "pronunciation": "",
        "note": "Skin flaking."
      },
      {
        "en": "Sun exposure",
        "vi": "Tiếp xúc ánh nắng",
        "pronunciation": "",
        "note": "Avoid excessive sun exposure."
      },
      {
        "en": "Sunscreen",
        "vi": "Kem chống nắng",
        "pronunciation": "",
        "note": "Apply sunscreen."
      },
      {
        "en": "Homecare routine",
        "vi": "Quy trình chăm sóc tại nhà",
        "pronunciation": "",
        "note": "Follow your homecare routine."
      },
      {
        "en": "Follow-up",
        "vi": "Hỏi thăm / theo dõi sau điều trị",
        "pronunciation": "",
        "note": "Follow-up message."
      },
      {
        "en": "Refreshments",
        "vi": "Đồ ăn nhẹ / thức uống",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Skincare guide",
        "vi": "Sổ tay hướng dẫn chăm sóc da",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Voucher",
        "vi": "Phiếu ưu đãi",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Feedback",
        "vi": "Phản hồi",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Satisfaction",
        "vi": "Mức độ hài lòng",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Google review",
        "vi": "Đánh giá trên Google",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Concern",
        "vi": "Điều lo lắng",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Unusual reaction",
        "vi": "Phản ứng bất thường",
        "pronunciation": "",
        "note": ""
      }
    ],
    "sentences": [
      {
        "en": "Your treatment is now complete.",
        "vi": "Liệu trình của bạn đã hoàn tất.",
        "pronunciation": "",
        "note": "Kết thúc treatment."
      },
      {
        "en": "Please take your time before getting up.",
        "vi": "Bạn cứ từ từ trước khi ngồi dậy.",
        "pronunciation": "",
        "note": "Hướng dẫn khách ngồi dậy."
      },
      {
        "en": "Would you like some water?",
        "vi": "Bạn có muốn dùng một chút nước không?",
        "pronunciation": "",
        "note": "Mời khách dùng nước."
      },
      {
        "en": "How are you feeling right now?",
        "vi": "Hiện tại bạn cảm thấy thế nào?",
        "pronunciation": "",
        "note": "Hỏi cảm nhận ngay sau treatment."
      },
      {
        "en": "I’ll explain the aftercare steps before you leave.",
        "vi": "Tôi sẽ hướng dẫn chăm sóc sau điều trị trước khi bạn rời đi.",
        "pronunciation": "",
        "note": "Báo khách về phần aftercare."
      },
      {
        "en": "Here are your aftercare instructions.",
        "vi": "Đây là hướng dẫn chăm sóc sau điều trị của bạn.",
        "pronunciation": "",
        "note": "Gửi hướng dẫn."
      },
      {
        "en": "If you have any concerns, please contact us.",
        "vi": "Nếu có điều gì khiến bạn lo lắng, hãy liên hệ với chúng tôi.",
        "pronunciation": "",
        "note": "Câu hướng dẫn liên hệ."
      },
      {
        "en": "Your skin may need some time to recover.",
        "vi": "Da của bạn có thể cần thời gian để phục hồi.",
        "pronunciation": "",
        "note": "Giải thích quá trình phục hồi."
      },
      {
        "en": "Please contact us if you notice anything unusual.",
        "vi": "Vui lòng liên hệ nếu bạn nhận thấy dấu hiệu bất thường.",
        "pronunciation": "",
        "note": "Hướng dẫn khi có dấu hiệu bất thường."
      },
      {
        "en": "I’m sending you the aftercare instructions for your treatment.",
        "vi": "Em gửi bạn hướng dẫn chăm sóc sau điều trị.",
        "pronunciation": "",
        "note": "Câu nhắn follow-up."
      },
      {
        "en": "Would you like some refreshments and water? Please take a moment to relax and enjoy.",
        "vi": "Bạn có muốn dùng chút bánh và nước không? Hãy nghỉ ngơi, thư giãn một chút nhé.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "How are you feeling after your treatment today?",
        "vi": "Hôm nay bạn cảm thấy thế nào sau liệu trình?",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Here’s your skincare guide and a voucher from us.",
        "vi": "Đây là sổ tay chăm sóc da và voucher từ Sorella.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "If you have any questions, please feel free to message us.",
        "vi": "Nếu có câu hỏi, bạn cứ nhắn cho chúng tôi.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Are you happy with your experience and treatment this time?",
        "vi": "Bạn có hài lòng với trải nghiệm và dịch vụ lần này không?",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "We’re so happy to hear that you had a good experience with us today.",
        "vi": "Chúng tôi rất vui khi bạn có trải nghiệm tốt hôm nay.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Thank you for sharing that with us. Could you tell me a little more so we can better assist you?",
        "vi": "Cảm ơn bạn đã chia sẻ. Bạn có thể nói thêm để chúng tôi hỗ trợ tốt hơn không?",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Of course, no worries at all. Thank you so much for visiting Sorella today.",
        "vi": "Không sao đâu ạ. Cảm ơn bạn đã ghé Sorella hôm nay.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Please keep this guide for your reference.",
        "vi": "Bạn hãy giữ lại tài liệu này để tham khảo.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Use the products recommended for your skin.",
        "vi": "Hãy sử dụng sản phẩm được khuyến nghị cho da bạn.",
        "pronunciation": "",
        "note": ""
      }
    ],
    "matching": [
      {
        "en": "Aftercare",
        "vi": "Chăm sóc sau điều trị"
      },
      {
        "en": "Post-treatment",
        "vi": "Sau điều trị"
      },
      {
        "en": "Recovery",
        "vi": "Phục hồi"
      },
      {
        "en": "Skin reaction",
        "vi": "Phản ứng da"
      },
      {
        "en": "Redness",
        "vi": "Đỏ da"
      },
      {
        "en": "Irritation",
        "vi": "Kích ứng"
      },
      {
        "en": "Sensitivity",
        "vi": "Độ nhạy cảm"
      },
      {
        "en": "Swelling",
        "vi": "Sưng"
      },
      {
        "en": "Dryness",
        "vi": "Khô da"
      },
      {
        "en": "Flaking",
        "vi": "Bong / vảy da"
      },
      {
        "en": "Sun exposure",
        "vi": "Tiếp xúc ánh nắng"
      },
      {
        "en": "Sunscreen",
        "vi": "Kem chống nắng"
      },
      {
        "en": "Homecare routine",
        "vi": "Quy trình chăm sóc tại nhà"
      },
      {
        "en": "Follow-up",
        "vi": "Hỏi thăm / theo dõi sau điều trị"
      },
      {
        "en": "Refreshments",
        "vi": "Đồ ăn nhẹ / thức uống"
      },
      {
        "en": "Skincare guide",
        "vi": "Sổ tay hướng dẫn chăm sóc da"
      },
      {
        "en": "Voucher",
        "vi": "Phiếu ưu đãi"
      },
      {
        "en": "Feedback",
        "vi": "Phản hồi"
      },
      {
        "en": "Satisfaction",
        "vi": "Mức độ hài lòng"
      },
      {
        "en": "Google review",
        "vi": "Đánh giá trên Google"
      }
    ],
    "scenarios": [
      {
        "q": "Khi chăm sóc sau điều trị, bạn cần nói: Liệu trình của bạn đã hoàn tất. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Your treatment is now complete.",
          "Here are your aftercare instructions.",
          "How are you feeling after your treatment today?"
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Khi chăm sóc sau điều trị, bạn cần nói: Bạn cứ từ từ trước khi ngồi dậy. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "If you have any concerns, please contact us.",
          "Please take your time before getting up.",
          "Here’s your skincare guide and a voucher from us."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Khi chăm sóc sau điều trị, bạn cần nói: Bạn có muốn dùng một chút nước không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "If you have any questions, please feel free to message us.",
          "Your skin may need some time to recover.",
          "Would you like some water?"
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Khi chăm sóc sau điều trị, bạn cần nói: Hiện tại bạn cảm thấy thế nào? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "How are you feeling right now?",
          "Please contact us if you notice anything unusual.",
          "Are you happy with your experience and treatment this time?"
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Khi chăm sóc sau điều trị, bạn cần nói: Tôi sẽ hướng dẫn chăm sóc sau điều trị trước khi bạn rời đi. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’m sending you the aftercare instructions for your treatment.",
          "I’ll explain the aftercare steps before you leave.",
          "We’re so happy to hear that you had a good experience with us today."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Khi chăm sóc sau điều trị, bạn cần nói: Đây là hướng dẫn chăm sóc sau điều trị của bạn. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Thank you for sharing that with us. Could you tell me a little more so we can better assist you?",
          "Would you like some refreshments and water? Please take a moment to relax and enjoy.",
          "Here are your aftercare instructions."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Khi chăm sóc sau điều trị, bạn cần nói: Nếu có điều gì khiến bạn lo lắng, hãy liên hệ với chúng tôi. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "If you have any concerns, please contact us.",
          "How are you feeling after your treatment today?",
          "Of course, no worries at all. Thank you so much for visiting Sorella today."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Khi chăm sóc sau điều trị, bạn cần nói: Da của bạn có thể cần thời gian để phục hồi. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Here’s your skincare guide and a voucher from us.",
          "Your skin may need some time to recover.",
          "Please keep this guide for your reference."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Khi chăm sóc sau điều trị, bạn cần nói: Vui lòng liên hệ nếu bạn nhận thấy dấu hiệu bất thường. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Use the products recommended for your skin.",
          "If you have any questions, please feel free to message us.",
          "Please contact us if you notice anything unusual."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Khi chăm sóc sau điều trị, bạn cần nói: Em gửi bạn hướng dẫn chăm sóc sau điều trị. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’m sending you the aftercare instructions for your treatment.",
          "Are you happy with your experience and treatment this time?",
          "Your treatment is now complete."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Khi chăm sóc sau điều trị, bạn cần nói: Bạn có muốn dùng chút bánh và nước không? Hãy nghỉ ngơi, thư giãn một chút nhé. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "We’re so happy to hear that you had a good experience with us today.",
          "Would you like some refreshments and water? Please take a moment to relax and enjoy.",
          "Please take your time before getting up."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Khi chăm sóc sau điều trị, bạn cần nói: Hôm nay bạn cảm thấy thế nào sau liệu trình? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Would you like some water?",
          "Thank you for sharing that with us. Could you tell me a little more so we can better assist you?",
          "How are you feeling after your treatment today?"
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Khi chăm sóc sau điều trị, bạn cần nói: Đây là sổ tay chăm sóc da và voucher từ Sorella. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Here’s your skincare guide and a voucher from us.",
          "Of course, no worries at all. Thank you so much for visiting Sorella today.",
          "How are you feeling right now?"
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Khi chăm sóc sau điều trị, bạn cần nói: Nếu có câu hỏi, bạn cứ nhắn cho chúng tôi. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Please keep this guide for your reference.",
          "If you have any questions, please feel free to message us.",
          "I’ll explain the aftercare steps before you leave."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Khi chăm sóc sau điều trị, bạn cần nói: Bạn có hài lòng với trải nghiệm và dịch vụ lần này không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Here are your aftercare instructions.",
          "Use the products recommended for your skin.",
          "Are you happy with your experience and treatment this time?"
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Khi chăm sóc sau điều trị, bạn cần nói: Chúng tôi rất vui khi bạn có trải nghiệm tốt hôm nay. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "We’re so happy to hear that you had a good experience with us today.",
          "Your treatment is now complete.",
          "If you have any concerns, please contact us."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Khi chăm sóc sau điều trị, bạn cần nói: Cảm ơn bạn đã chia sẻ. Bạn có thể nói thêm để chúng tôi hỗ trợ tốt hơn không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Please take your time before getting up.",
          "Thank you for sharing that with us. Could you tell me a little more so we can better assist you?",
          "Your skin may need some time to recover."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Khi chăm sóc sau điều trị, bạn cần nói: Không sao đâu ạ. Cảm ơn bạn đã ghé Sorella hôm nay. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Please contact us if you notice anything unusual.",
          "Would you like some water?",
          "Of course, no worries at all. Thank you so much for visiting Sorella today."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Khi chăm sóc sau điều trị, bạn cần nói: Bạn hãy giữ lại tài liệu này để tham khảo. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Please keep this guide for your reference.",
          "How are you feeling right now?",
          "I’m sending you the aftercare instructions for your treatment."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Khi chăm sóc sau điều trị, bạn cần nói: Hãy sử dụng sản phẩm được khuyến nghị cho da bạn. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’ll explain the aftercare steps before you leave.",
          "Use the products recommended for your skin.",
          "Would you like some refreshments and water? Please take a moment to relax and enjoy."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      }
    ],
    "sourceNote": "Chapter 06 – Aftercare & Follow-up; POST-TREATMENT FEEDBACK SOP"
  },
  {
    "id": 7,
    "title": "Xử lý tình huống thực tế",
    "subtitle": "Booking, hỏi giá, phân vân và phản hồi khách",
    "status": "ready",
    "goal": "Biết phản hồi linh hoạt, lịch sự và đúng thẩm quyền trong các tình huống thường gặp với khách nước ngoài.",
    "vocabulary": [
      {
        "en": "Availability",
        "vi": "Khung giờ còn trống",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Accommodate",
        "vi": "Sắp xếp / tiếp nhận",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Fully booked",
        "vi": "Đã kín lịch",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Reschedule",
        "vi": "Đổi lịch",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Budget",
        "vi": "Ngân sách",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Treatment menu",
        "vi": "Menu dịch vụ",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Option",
        "vi": "Lựa chọn",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Concern",
        "vi": "Mối quan tâm",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Clarify",
        "vi": "Làm rõ",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Acknowledge",
        "vi": "Ghi nhận",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Escalate",
        "vi": "Chuyển cấp / báo người phụ trách",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Follow-up",
        "vi": "Liên hệ hỏi thăm",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Complaint",
        "vi": "Khiếu nại",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Refund",
        "vi": "Hoàn tiền",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Manager",
        "vi": "Quản lý",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Specialist",
        "vi": "Chuyên viên",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Dizzy",
        "vi": "Chóng mặt",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Burning",
        "vi": "Nóng rát",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Unwell",
        "vi": "Không khỏe",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Expected result",
        "vi": "Kết quả mong đợi",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Pressure",
        "vi": "Áp lực",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Accurate information",
        "vi": "Thông tin chính xác",
        "pronunciation": "",
        "note": ""
      }
    ],
    "sentences": [
      {
        "en": "I understand. Please tell me a little more.",
        "vi": "Tôi hiểu. Bạn vui lòng chia sẻ thêm một chút nhé.",
        "pronunciation": "",
        "note": "Lắng nghe khách."
      },
      {
        "en": "Thank you for letting us know.",
        "vi": "Cảm ơn bạn đã cho chúng tôi biết.",
        "pronunciation": "",
        "note": "Ghi nhận phản hồi."
      },
      {
        "en": "Could you clarify what happened?",
        "vi": "Bạn có thể nói rõ hơn chuyện gì đã xảy ra không?",
        "pronunciation": "",
        "note": "Làm rõ tình huống."
      },
      {
        "en": "Let me check that for you.",
        "vi": "Để tôi kiểm tra lại giúp bạn.",
        "pronunciation": "",
        "note": "Kiểm tra thông tin."
      },
      {
        "en": "I’ll speak with our manager.",
        "vi": "Tôi sẽ trao đổi với quản lý của chúng tôi.",
        "pronunciation": "",
        "note": "Chuyển cấp khi cần."
      },
      {
        "en": "I’ll get back to you as soon as I can.",
        "vi": "Tôi sẽ phản hồi bạn sớm nhất có thể.",
        "pronunciation": "",
        "note": "Xác nhận bước tiếp theo."
      },
      {
        "en": "May I have your name and appointment time, please?",
        "vi": "Tôi xin tên và giờ hẹn của bạn được không?",
        "pronunciation": "",
        "note": "Xác nhận lịch hẹn."
      },
      {
        "en": "We’d be happy to check our availability for you.",
        "vi": "Chúng tôi rất sẵn lòng kiểm tra lịch trống cho bạn.",
        "pronunciation": "",
        "note": "Khách chưa có lịch."
      },
      {
        "en": "Thank you for letting us know. Let me check whether we can still accommodate your appointment.",
        "vi": "Cảm ơn bạn đã báo. Để tôi kiểm tra xem chúng tôi có thể tiếp nhận lịch hẹn của bạn không.",
        "pronunciation": "",
        "note": "Khách đến muộn."
      },
      {
        "en": "Of course. What date and time would work best for you?",
        "vi": "Được ạ. Ngày và giờ nào phù hợp nhất với bạn?",
        "pronunciation": "",
        "note": "Đổi lịch."
      },
      {
        "en": "I’m sorry, that time is fully booked. May I suggest another available time?",
        "vi": "Xin lỗi, khung giờ đó đã kín. Tôi có thể đề xuất khung giờ khác không?",
        "pronunciation": "",
        "note": "Không còn slot."
      },
      {
        "en": "The price depends on the treatment and your skin condition.",
        "vi": "Chi phí phụ thuộc vào liệu trình và tình trạng da của bạn.",
        "pronunciation": "",
        "note": "Giải thích giá."
      },
      {
        "en": "Let me check the current treatment menu for you.",
        "vi": "Để tôi kiểm tra menu dịch vụ hiện tại cho bạn.",
        "pronunciation": "",
        "note": "Khi chưa chắc giá."
      },
      {
        "en": "There’s no pressure. Please take your time to decide.",
        "vi": "Bạn không cần vội quyết định. Hãy cứ dành thời gian cân nhắc.",
        "pronunciation": "",
        "note": "Khi khách phân vân."
      },
      {
        "en": "I understand. We can review the options and see what may fit your budget.",
        "vi": "Tôi hiểu. Chúng ta có thể xem lại các lựa chọn phù hợp ngân sách.",
        "pronunciation": "",
        "note": "Khi khách thấy giá cao."
      },
      {
        "en": "Results vary from person to person.",
        "vi": "Kết quả khác nhau ở mỗi người.",
        "pronunciation": "",
        "note": "Không cam kết kết quả giống nhau."
      },
      {
        "en": "Let me check whether we can still accommodate your appointment.",
        "vi": "Để tôi kiểm tra xem chúng tôi có thể tiếp nhận lịch hẹn của bạn không.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "I don’t want to give you inaccurate information. Let me check with our specialist.",
        "vi": "Tôi không muốn cung cấp thông tin thiếu chính xác. Để tôi kiểm tra với chuyên viên.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "I’ll stop and inform our specialist immediately.",
        "vi": "Tôi sẽ dừng lại và báo chuyên viên ngay.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "I’m sorry to hear that. Could you tell me a little more about what happened?",
        "vi": "Tôi rất tiếc khi nghe điều đó. Bạn có thể chia sẻ thêm chuyện gì đã xảy ra không?",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "I’ll report this to our manager so we can review it properly.",
        "vi": "Tôi sẽ báo quản lý để xem xét tình huống này.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "We’ll follow up with you after reviewing the situation.",
        "vi": "Chúng tôi sẽ liên hệ lại sau khi xem xét tình huống.",
        "pronunciation": "",
        "note": ""
      }
    ],
    "matching": [
      {
        "en": "Availability",
        "vi": "Khung giờ còn trống"
      },
      {
        "en": "Accommodate",
        "vi": "Sắp xếp / tiếp nhận"
      },
      {
        "en": "Fully booked",
        "vi": "Đã kín lịch"
      },
      {
        "en": "Reschedule",
        "vi": "Đổi lịch"
      },
      {
        "en": "Budget",
        "vi": "Ngân sách"
      },
      {
        "en": "Treatment menu",
        "vi": "Menu dịch vụ"
      },
      {
        "en": "Option",
        "vi": "Lựa chọn"
      },
      {
        "en": "Concern",
        "vi": "Mối quan tâm"
      },
      {
        "en": "Clarify",
        "vi": "Làm rõ"
      },
      {
        "en": "Acknowledge",
        "vi": "Ghi nhận"
      },
      {
        "en": "Escalate",
        "vi": "Chuyển cấp / báo người phụ trách"
      },
      {
        "en": "Follow-up",
        "vi": "Liên hệ hỏi thăm"
      },
      {
        "en": "Complaint",
        "vi": "Khiếu nại"
      },
      {
        "en": "Refund",
        "vi": "Hoàn tiền"
      },
      {
        "en": "Manager",
        "vi": "Quản lý"
      },
      {
        "en": "Specialist",
        "vi": "Chuyên viên"
      },
      {
        "en": "Dizzy",
        "vi": "Chóng mặt"
      },
      {
        "en": "Burning",
        "vi": "Nóng rát"
      },
      {
        "en": "Unwell",
        "vi": "Không khỏe"
      },
      {
        "en": "Expected result",
        "vi": "Kết quả mong đợi"
      }
    ],
    "scenarios": [
      {
        "q": "Tình huống thực tế tại spa: Tôi hiểu. Bạn vui lòng chia sẻ thêm một chút nhé. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’ll get back to you as soon as I can.",
          "I understand. Please tell me a little more.",
          "The price depends on the treatment and your skin condition."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống thực tế tại spa: Cảm ơn bạn đã cho chúng tôi biết. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Let me check the current treatment menu for you.",
          "May I have your name and appointment time, please?",
          "Thank you for letting us know."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống thực tế tại spa: Bạn có thể nói rõ hơn chuyện gì đã xảy ra không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Could you clarify what happened?",
          "We’d be happy to check our availability for you.",
          "There’s no pressure. Please take your time to decide."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống thực tế tại spa: Để tôi kiểm tra lại giúp bạn. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Thank you for letting us know. Let me check whether we can still accommodate your appointment.",
          "Let me check that for you.",
          "I understand. We can review the options and see what may fit your budget."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống thực tế tại spa: Tôi sẽ trao đổi với quản lý của chúng tôi. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Results vary from person to person.",
          "Of course. What date and time would work best for you?",
          "I’ll speak with our manager."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống thực tế tại spa: Tôi sẽ phản hồi bạn sớm nhất có thể. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’ll get back to you as soon as I can.",
          "I’m sorry, that time is fully booked. May I suggest another available time?",
          "Let me check whether we can still accommodate your appointment."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống thực tế tại spa: Tôi xin tên và giờ hẹn của bạn được không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "The price depends on the treatment and your skin condition.",
          "May I have your name and appointment time, please?",
          "I don’t want to give you inaccurate information. Let me check with our specialist."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống thực tế tại spa: Chúng tôi rất sẵn lòng kiểm tra lịch trống cho bạn. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’ll stop and inform our specialist immediately.",
          "Let me check the current treatment menu for you.",
          "We’d be happy to check our availability for you."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống thực tế tại spa: Cảm ơn bạn đã báo. Để tôi kiểm tra xem chúng tôi có thể tiếp nhận lịch hẹn của bạn không. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Thank you for letting us know. Let me check whether we can still accommodate your appointment.",
          "There’s no pressure. Please take your time to decide.",
          "I’m sorry to hear that. Could you tell me a little more about what happened?"
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống thực tế tại spa: Được ạ. Ngày và giờ nào phù hợp nhất với bạn? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I understand. We can review the options and see what may fit your budget.",
          "Of course. What date and time would work best for you?",
          "I’ll report this to our manager so we can review it properly."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống thực tế tại spa: Xin lỗi, khung giờ đó đã kín. Tôi có thể đề xuất khung giờ khác không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "We’ll follow up with you after reviewing the situation.",
          "Results vary from person to person.",
          "I’m sorry, that time is fully booked. May I suggest another available time?"
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống thực tế tại spa: Chi phí phụ thuộc vào liệu trình và tình trạng da của bạn. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "The price depends on the treatment and your skin condition.",
          "Let me check whether we can still accommodate your appointment.",
          "I understand. Please tell me a little more."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống thực tế tại spa: Để tôi kiểm tra menu dịch vụ hiện tại cho bạn. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I don’t want to give you inaccurate information. Let me check with our specialist.",
          "Let me check the current treatment menu for you.",
          "Thank you for letting us know."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống thực tế tại spa: Bạn không cần vội quyết định. Hãy cứ dành thời gian cân nhắc. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Could you clarify what happened?",
          "I’ll stop and inform our specialist immediately.",
          "There’s no pressure. Please take your time to decide."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống thực tế tại spa: Tôi hiểu. Chúng ta có thể xem lại các lựa chọn phù hợp ngân sách. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I understand. We can review the options and see what may fit your budget.",
          "I’m sorry to hear that. Could you tell me a little more about what happened?",
          "Let me check that for you."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống thực tế tại spa: Kết quả khác nhau ở mỗi người. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’ll report this to our manager so we can review it properly.",
          "Results vary from person to person.",
          "I’ll speak with our manager."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống thực tế tại spa: Để tôi kiểm tra xem chúng tôi có thể tiếp nhận lịch hẹn của bạn không. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’ll get back to you as soon as I can.",
          "We’ll follow up with you after reviewing the situation.",
          "Let me check whether we can still accommodate your appointment."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống thực tế tại spa: Tôi không muốn cung cấp thông tin thiếu chính xác. Để tôi kiểm tra với chuyên viên. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I don’t want to give you inaccurate information. Let me check with our specialist.",
          "I understand. Please tell me a little more.",
          "May I have your name and appointment time, please?"
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống thực tế tại spa: Tôi sẽ dừng lại và báo chuyên viên ngay. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Thank you for letting us know.",
          "I’ll stop and inform our specialist immediately.",
          "We’d be happy to check our availability for you."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống thực tế tại spa: Tôi rất tiếc khi nghe điều đó. Bạn có thể chia sẻ thêm chuyện gì đã xảy ra không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Thank you for letting us know. Let me check whether we can still accommodate your appointment.",
          "Could you clarify what happened?",
          "I’m sorry to hear that. Could you tell me a little more about what happened?"
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      }
    ],
    "sourceNote": "Chapter 07 – Real-life Situations; Quy trình tư vấn sale khách local; Quy trình xử lý sự cố; POST-TREATMENT FEEDBACK SOP"
  },
  {
    "id": 8,
    "title": "Thực hành giao tiếp tổng hợp",
    "subtitle": "Đóng vai theo tình huống thực tế tại spa",
    "status": "ready",
    "goal": "Biến từ vựng và mẫu câu ở các chương trước thành phản xạ giao tiếp có thể sử dụng trong ca làm việc thực tế.",
    "vocabulary": [
      {
        "en": "Receptionist",
        "vi": "Lễ tân",
        "pronunciation": "",
        "note": "Chào hỏi, xác nhận booking, hướng dẫn chờ và đổi lịch theo quy định."
      },
      {
        "en": "Consultant / Sale",
        "vi": "Tư vấn viên / bán hàng",
        "pronunciation": "",
        "note": "Hỏi nhu cầu, xác nhận mục tiêu, giải thích dịch vụ và giá đã duyệt."
      },
      {
        "en": "Therapist",
        "vi": "Kỹ thuật viên",
        "pronunciation": "",
        "note": "Thông báo bước làm, xin phép, kiểm tra cảm giác và giải thích aftercare."
      },
      {
        "en": "Customer Care",
        "vi": "Chăm sóc khách hàng",
        "pronunciation": "",
        "note": "Follow-up, gửi aftercare, kiểm tra hài lòng và chuyển phản hồi."
      },
      {
        "en": "Consultant",
        "vi": "Chuyên viên tư vấn",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Role-play",
        "vi": "Đóng vai",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Warm-up",
        "vi": "Khởi động",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Vocabulary recall",
        "vi": "Ôn nhớ từ vựng",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Sentence building",
        "vi": "Tạo câu",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Feedback",
        "vi": "Phản hồi",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Quick test",
        "vi": "Kiểm tra nhanh",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Pronunciation",
        "vi": "Phát âm",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Fluency",
        "vi": "Độ trôi chảy",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Listening",
        "vi": "Nghe",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Speaking",
        "vi": "Nói",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Booking",
        "vi": "Đặt lịch",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Consultation",
        "vi": "Tư vấn",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Skin assessment",
        "vi": "Đánh giá da",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Treatment steps",
        "vi": "Các bước liệu trình",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Aftercare",
        "vi": "Chăm sóc sau điều trị",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Follow-up",
        "vi": "Hỏi thăm sau điều trị",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Client comfort",
        "vi": "Sự thoải mái của khách",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Consent",
        "vi": "Sự đồng thuận",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Privacy",
        "vi": "Sự riêng tư",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Professional boundaries",
        "vi": "Giới hạn chuyên môn",
        "pronunciation": "",
        "note": ""
      }
    ],
    "sentences": [
      {
        "en": "What would you most like to improve today?",
        "vi": "Hôm nay bạn muốn cải thiện điều gì nhất?",
        "pronunciation": "",
        "note": "Mở đầu tư vấn."
      },
      {
        "en": "We’ll assess your skin first, then explain the options.",
        "vi": "Chúng tôi sẽ đánh giá da trước, sau đó giải thích các lựa chọn.",
        "pronunciation": "",
        "note": "Không tự chẩn đoán."
      },
      {
        "en": "I’ll start by cleansing your skin. Is that okay with you?",
        "vi": "Tôi sẽ bắt đầu bằng bước làm sạch da. Như vậy có được không?",
        "pronunciation": "",
        "note": "KTV xin phép trước thao tác."
      },
      {
        "en": "Thank you for telling me. I’ll stop for a moment and check your skin.",
        "vi": "Cảm ơn bạn đã báo. Tôi sẽ dừng một chút và kiểm tra da.",
        "pronunciation": "",
        "note": "Khi khách thấy nóng hoặc khó chịu."
      },
      {
        "en": "I’m sending you the aftercare instructions.",
        "vi": "Tôi gửi bạn hướng dẫn chăm sóc sau điều trị.",
        "pronunciation": "",
        "note": "CSKH gửi aftercare."
      },
      {
        "en": "How may I help you today?",
        "vi": "Hôm nay tôi có thể hỗ trợ gì cho bạn?",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Let me check your booking.",
        "vi": "Để tôi kiểm tra lịch hẹn.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Let me assess your skin first.",
        "vi": "Để tôi đánh giá da trước.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Your treatment will be personalized.",
        "vi": "Liệu trình của bạn sẽ được cá nhân hóa.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "I’ll explain the steps first.",
        "vi": "Tôi sẽ giải thích các bước trước.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "May I begin?",
        "vi": "Tôi có thể bắt đầu chưa?",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Are you comfortable?",
        "vi": "Bạn có thoải mái không?",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "I’ll stop and check.",
        "vi": "Tôi sẽ dừng lại và kiểm tra.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Here are your aftercare instructions.",
        "vi": "Đây là hướng dẫn chăm sóc sau điều trị.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "How is your skin feeling today?",
        "vi": "Hôm nay da bạn cảm thấy thế nào?",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Are you happy with your experience?",
        "vi": "Bạn có hài lòng với trải nghiệm không?",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "I’ll speak with our manager.",
        "vi": "Tôi sẽ trao đổi với quản lý.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Thank you for visiting Sorella.",
        "vi": "Cảm ơn bạn đã đến Sorella.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Please introduce yourself and welcome the guest.",
        "vi": "Hãy giới thiệu bản thân và chào đón khách.",
        "pronunciation": "",
        "note": ""
      },
      {
        "en": "Could you confirm the guest’s appointment?",
        "vi": "Bạn có thể xác nhận lịch hẹn của khách không?",
        "pronunciation": "",
        "note": ""
      }
    ],
    "matching": [
      {
        "en": "Receptionist",
        "vi": "Lễ tân"
      },
      {
        "en": "Consultant / Sale",
        "vi": "Tư vấn viên / bán hàng"
      },
      {
        "en": "Therapist",
        "vi": "Kỹ thuật viên"
      },
      {
        "en": "Customer Care",
        "vi": "Chăm sóc khách hàng"
      },
      {
        "en": "Consultant",
        "vi": "Chuyên viên tư vấn"
      },
      {
        "en": "Role-play",
        "vi": "Đóng vai"
      },
      {
        "en": "Warm-up",
        "vi": "Khởi động"
      },
      {
        "en": "Vocabulary recall",
        "vi": "Ôn nhớ từ vựng"
      },
      {
        "en": "Sentence building",
        "vi": "Tạo câu"
      },
      {
        "en": "Feedback",
        "vi": "Phản hồi"
      },
      {
        "en": "Quick test",
        "vi": "Kiểm tra nhanh"
      },
      {
        "en": "Pronunciation",
        "vi": "Phát âm"
      },
      {
        "en": "Fluency",
        "vi": "Độ trôi chảy"
      },
      {
        "en": "Listening",
        "vi": "Nghe"
      },
      {
        "en": "Speaking",
        "vi": "Nói"
      },
      {
        "en": "Booking",
        "vi": "Đặt lịch"
      },
      {
        "en": "Consultation",
        "vi": "Tư vấn"
      },
      {
        "en": "Skin assessment",
        "vi": "Đánh giá da"
      },
      {
        "en": "Treatment steps",
        "vi": "Các bước liệu trình"
      },
      {
        "en": "Aftercare",
        "vi": "Chăm sóc sau điều trị"
      }
    ],
    "scenarios": [
      {
        "q": "Tình huống giao tiếp tại spa: Hôm nay bạn muốn cải thiện điều gì nhất? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Are you comfortable?",
          "How may I help you today?",
          "What would you most like to improve today?"
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Chúng tôi sẽ đánh giá da trước, sau đó giải thích các lựa chọn. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "We’ll assess your skin first, then explain the options.",
          "Let me check your booking.",
          "I’ll stop and check."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Tôi sẽ bắt đầu bằng bước làm sạch da. Như vậy có được không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Let me assess your skin first.",
          "I’ll start by cleansing your skin. Is that okay with you?",
          "Here are your aftercare instructions."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Cảm ơn bạn đã báo. Tôi sẽ dừng một chút và kiểm tra da. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "How is your skin feeling today?",
          "Your treatment will be personalized.",
          "Thank you for telling me. I’ll stop for a moment and check your skin."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Tôi gửi bạn hướng dẫn chăm sóc sau điều trị. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’m sending you the aftercare instructions.",
          "I’ll explain the steps first.",
          "Are you happy with your experience?"
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Hôm nay tôi có thể hỗ trợ gì cho bạn? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "May I begin?",
          "How may I help you today?",
          "I’ll speak with our manager."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Để tôi kiểm tra lịch hẹn. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Thank you for visiting Sorella.",
          "Are you comfortable?",
          "Let me check your booking."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Để tôi đánh giá da trước. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Let me assess your skin first.",
          "I’ll stop and check.",
          "Please introduce yourself and welcome the guest."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Liệu trình của bạn sẽ được cá nhân hóa. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Here are your aftercare instructions.",
          "Your treatment will be personalized.",
          "Could you confirm the guest’s appointment?"
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Tôi sẽ giải thích các bước trước. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "What would you most like to improve today?",
          "How is your skin feeling today?",
          "I’ll explain the steps first."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Tôi có thể bắt đầu chưa? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "May I begin?",
          "Are you happy with your experience?",
          "We’ll assess your skin first, then explain the options."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Bạn có thoải mái không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’ll speak with our manager.",
          "Are you comfortable?",
          "I’ll start by cleansing your skin. Is that okay with you?"
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Tôi sẽ dừng lại và kiểm tra. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Thank you for telling me. I’ll stop for a moment and check your skin.",
          "Thank you for visiting Sorella.",
          "I’ll stop and check."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Đây là hướng dẫn chăm sóc sau điều trị. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Here are your aftercare instructions.",
          "Please introduce yourself and welcome the guest.",
          "I’m sending you the aftercare instructions."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Hôm nay da bạn cảm thấy thế nào? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Could you confirm the guest’s appointment?",
          "How is your skin feeling today?",
          "How may I help you today?"
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Bạn có hài lòng với trải nghiệm không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Let me check your booking.",
          "What would you most like to improve today?",
          "Are you happy with your experience?"
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Tôi sẽ trao đổi với quản lý. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’ll speak with our manager.",
          "We’ll assess your skin first, then explain the options.",
          "Let me assess your skin first."
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Cảm ơn bạn đã đến Sorella. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’ll start by cleansing your skin. Is that okay with you?",
          "Thank you for visiting Sorella.",
          "Your treatment will be personalized."
        ],
        "a": 1,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Hãy giới thiệu bản thân và chào đón khách. Chọn câu tiếng Anh phù hợp.",
        "options": [
          "I’ll explain the steps first.",
          "Thank you for telling me. I’ll stop for a moment and check your skin.",
          "Please introduce yourself and welcome the guest."
        ],
        "a": 2,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      },
      {
        "q": "Tình huống giao tiếp tại spa: Bạn có thể xác nhận lịch hẹn của khách không? Chọn câu tiếng Anh phù hợp.",
        "options": [
          "Could you confirm the guest’s appointment?",
          "I’m sending you the aftercare instructions.",
          "May I begin?"
        ],
        "a": 0,
        "why": "Đây là mẫu câu tiếng Anh tương ứng với tình huống/ý nghĩa trên, theo giáo trình Sorella."
      }
    ],
    "sourceNote": "Chapter 08 – Practical Training; giáo trình Chapters 1–7"
  }
];
