export type Service = { id:string; title:string; subtitle:string; goal:string; words:[string,string][]; phrases:[string,string][]; cards:string[][]; }
const make = (s:Omit<Service,"cards">):Service => ({...s,cards:[...s.words.map(([en,vi])=>[en,vi,"","Từ vựng dịch vụ"]),...s.phrases.map(([en,vi])=>[en,vi,"","Mẫu câu tư vấn"])]});
export const services:Service[] = [
  make({
    "id": "purifying",
    "title": "PURIFYING TREATMENT",
    "subtitle": "Deep Cleansing & Skin Detox · Làm sạch sâu và thanh lọc da",
    "goal": "Giới thiệu đúng nội dung làm sạch sâu, hoạt chất, công nghệ và đối tượng phù hợp theo tài liệu.",
    "words": [
      [
        "Deep cleansing",
        "Làm sạch sâu"
      ],
      [
        "Excess oil",
        "Dầu thừa"
      ],
      [
        "Dirt",
        "Bụi bẩn"
      ],
      [
        "Impurities",
        "Tạp chất"
      ],
      [
        "Pores",
        "Lỗ chân lông"
      ],
      [
        "Clogged pores",
        "Lỗ chân lông bít tắc"
      ],
      [
        "Blackheads",
        "Mụn đầu đen"
      ],
      [
        "Dull skin",
        "Da xỉn màu"
      ],
      [
        "Hydrolyzed oat protein",
        "Protein yến mạch thủy phân"
      ],
      [
        "D+E Cell Complex",
        "Phức hợp D+E Cell Complex"
      ],
      [
        "Mirabilis jalapa flower",
        "Hoa Mirabilis jalapa"
      ],
      [
        "Drone-Tech technology",
        "Công nghệ Drone-Tech"
      ],
      [
        "Oxygen",
        "Oxy"
      ],
      [
        "Nutrients",
        "Dưỡng chất"
      ],
      [
        "Oily skin",
        "Da dầu"
      ],
      [
        "Acne-prone skin",
        "Da dễ nổi mụn"
      ],
      [
        "Skin detox",
        "Thanh lọc da"
      ],
      [
        "Natural detox process",
        "Quá trình thanh lọc tự nhiên của da"
      ],
      [
        "Tired skin",
        "Làn da mệt mỏi"
      ],
      [
        "Overall skin condition",
        "Tình trạng da tổng thể"
      ],
      [
        "Cleaner",
        "Sạch hơn"
      ],
      [
        "Fresher",
        "Tươi mới hơn"
      ],
      [
        "Smoother",
        "Mịn màng hơn"
      ]
    ],
    "phrases": [
      [
        "This is a deep cleansing treatment designed to clean your skin and remove excess oil, dirt and impurities.",
        "Đây là liệu trình làm sạch sâu, giúp làm sạch da và loại bỏ dầu thừa, bụi bẩn cùng các tạp chất."
      ],
      [
        "Sometimes, even if you wash your face every day, oil and dirt can still build up inside your pores.",
        "Đôi khi, ngay cả khi bạn rửa mặt mỗi ngày, dầu thừa và bụi bẩn vẫn có thể tích tụ bên trong lỗ chân lông."
      ],
      [
        "This can make your skin look dull and cause clogged pores or blackheads.",
        "Điều này có thể khiến da trông xỉn màu, gây bít tắc lỗ chân lông và hình thành mụn đầu đen."
      ],
      [
        "Our Purifying Treatment uses special cleansing technology to clean deep inside the pores without being too harsh on your skin.",
        "Purifying Treatment sử dụng công nghệ làm sạch chuyên sâu để làm sạch bên trong lỗ chân lông mà không quá mạnh hay gây khô da."
      ],
      [
        "One special ingredient is hydrolyzed oat protein, which helps dissolve excess oil and remove impurities from the pores while keeping the skin comfortable.",
        "Một thành phần đặc biệt là protein yến mạch thủy phân, giúp hòa tan dầu thừa và loại bỏ tạp chất trong lỗ chân lông mà vẫn giữ cho da dễ chịu."
      ],
      [
        "We also use a special D+E Cell Complex from the Mirabilis jalapa flower, which helps support the skin's natural detox process.",
        "Chúng tôi còn sử dụng phức hợp D+E Cell Complex chiết xuất từ hoa Mirabilis jalapa, giúp hỗ trợ quá trình thanh lọc tự nhiên của da."
      ],
      [
        "In addition, our Drone-Tech technology helps deliver oxygen and nutrients deeper into the skin.",
        "Ngoài ra, công nghệ Drone-Tech giúp đưa oxy và dưỡng chất vào sâu hơn trong da."
      ],
      [
        "It also helps refresh tired skin and improve your skin's overall condition.",
        "Liệu trình còn giúp làm tươi mới làn da mệt mỏi và cải thiện tình trạng da tổng thể."
      ],
      [
        "I would recommend this treatment if you have oily skin, acne-prone skin, clogged pores, blackheads or dull skin.",
        "Tôi khuyên bạn nên trải nghiệm liệu trình này nếu bạn có da dầu, da dễ nổi mụn, lỗ chân lông bít tắc, mụn đầu đen hoặc da xỉn màu."
      ],
      [
        "After the treatment, your skin will feel cleaner, fresher and smoother.",
        "Sau liệu trình, làn da sẽ có cảm giác sạch hơn, tươi mới và mịn màng hơn."
      ],
      [
        "Designed to improve...",
        "Được thiết kế để cải thiện..."
      ],
      [
        "Helps remove...",
        "Giúp loại bỏ..."
      ],
      [
        "Helps support...",
        "Giúp hỗ trợ..."
      ],
      [
        "Helps stimulate...",
        "Giúp kích thích..."
      ],
      [
        "Helps improve the appearance of...",
        "Giúp cải thiện vẻ ngoài của..."
      ],
      [
        "Suitable for people with...",
        "Phù hợp với những người có..."
      ],
      [
        "Depending on your skin condition",
        "Tùy thuộc vào tình trạng da"
      ],
      [
        "Based on your individual needs",
        "Dựa trên nhu cầu riêng của bạn"
      ],
      [
        "A non-invasive treatment",
        "Liệu trình không xâm lấn"
      ],
      [
        "A personalized treatment plan",
        "Phác đồ điều trị cá nhân hóa"
      ],
      [
        "Visible signs of aging",
        "Các dấu hiệu lão hóa có thể nhìn thấy"
      ],
      [
        "Overall skin quality",
        "Chất lượng da tổng thể"
      ]
    ]
  }),
  make({
    "id": "infinity",
    "title": "INFINITY TREATMENT",
    "subtitle": "Luxury Anti-Aging Facial Therapy · Liệu trình trẻ hóa da cao cấp",
    "goal": "Giới thiệu định hướng chống lão hóa, công nghệ và hoạt chất được nêu trong tài liệu.",
    "words": [
      [
        "Anti-aging",
        "Chống lão hóa"
      ],
      [
        "Collagen",
        "Collagen"
      ],
      [
        "Elasticity",
        "Độ đàn hồi"
      ],
      [
        "Fine lines",
        "Nếp nhăn nhỏ"
      ],
      [
        "Wrinkles",
        "Nếp nhăn"
      ],
      [
        "Less firm skin",
        "Da kém săn chắc"
      ],
      [
        "Advanced skincare technology",
        "Công nghệ chăm sóc da tiên tiến"
      ],
      [
        "Active ingredients",
        "Hoạt chất"
      ],
      [
        "Facial lifting techniques",
        "Kỹ thuật nâng cơ mặt"
      ],
      [
        "Skin cells",
        "Tế bào da"
      ],
      [
        "Skin renewal",
        "Tái tạo da"
      ],
      [
        "Visible signs of aging",
        "Các dấu hiệu lão hóa có thể nhìn thấy"
      ],
      [
        "Chardonnay grape extract",
        "Chiết xuất nho Chardonnay"
      ],
      [
        "Natural repair process",
        "Quá trình phục hồi tự nhiên"
      ],
      [
        "Daily stress",
        "Tác động từ môi trường hằng ngày"
      ],
      [
        "Melatonin-based ingredients",
        "Các hoạt chất dựa trên Melatonin"
      ],
      [
        "Skin recovery",
        "Phục hồi da"
      ],
      [
        "Skin protection",
        "Bảo vệ da"
      ],
      [
        "Skin health",
        "Sức khỏe làn da"
      ],
      [
        "Hydration",
        "Độ ẩm"
      ],
      [
        "Skin firmness",
        "Độ săn chắc của da"
      ],
      [
        "Natural radiance",
        "Vẻ rạng rỡ tự nhiên"
      ],
      [
        "Early signs of aging",
        "Dấu hiệu lão hóa sớm"
      ],
      [
        "Dry skin",
        "Da khô"
      ],
      [
        "Tired complexion",
        "Làn da thiếu sức sống"
      ],
      [
        "Skin quality",
        "Chất lượng làn da"
      ],
      [
        "Youthful appearance",
        "Vẻ ngoài trẻ trung"
      ]
    ],
    "phrases": [
      [
        "This is one of our advanced anti-aging facial treatments at Sorella.",
        "Đây là một trong những liệu trình chăm sóc và chống lão hóa da chuyên sâu tại Sorella."
      ],
      [
        "As we get older, our skin gradually loses collagen and elasticity.",
        "Khi chúng ta lớn tuổi hơn, làn da dần mất đi collagen và độ đàn hồi."
      ],
      [
        "That's why we may start to notice fine lines, wrinkles and less firm skin.",
        "Đó là lý do chúng ta bắt đầu nhận thấy các nếp nhăn nhỏ, nếp nhăn sâu và tình trạng da kém săn chắc."
      ],
      [
        "Infinity Treatment is designed to help improve these concerns.",
        "Infinity Treatment được thiết kế để cải thiện những vấn đề này."
      ],
      [
        "What makes this treatment special is that it combines advanced skincare technology, special active ingredients and facial lifting techniques.",
        "Điểm đặc biệt của liệu trình là sự kết hợp giữa công nghệ chăm sóc da tiên tiến, các hoạt chất đặc biệt và kỹ thuật nâng cơ mặt."
      ],
      [
        "It uses advanced ingredients to help protect skin cells, support skin renewal and slow down visible signs of aging.",
        "Liệu trình sử dụng các hoạt chất tiên tiến giúp bảo vệ tế bào da, hỗ trợ tái tạo da và làm chậm các dấu hiệu lão hóa có thể nhìn thấy."
      ],
      [
        "For example, it contains Chardonnay grape extract, which helps support the skin's natural repair process and protect it from daily stress.",
        "Ví dụ, liệu trình có chiết xuất nho Chardonnay, giúp hỗ trợ quá trình phục hồi tự nhiên của da và bảo vệ da trước những tác động từ môi trường hằng ngày."
      ],
      [
        "It also uses Melatonin-based ingredients to support skin recovery, improve skin protection and keep the skin healthy.",
        "Liệu trình còn sử dụng các hoạt chất dựa trên Melatonin để hỗ trợ phục hồi, tăng cường khả năng bảo vệ và duy trì sức khỏe làn da."
      ],
      [
        "It works on different levels to support skin renewal, protect skin cells and improve skin health.",
        "Các công nghệ này hoạt động ở nhiều cấp độ khác nhau, giúp hỗ trợ tái tạo da, bảo vệ tế bào và cải thiện sức khỏe làn da."
      ],
      [
        "It also helps improve hydration, skin firmness and natural radiance.",
        "Liệu trình còn giúp cải thiện độ ẩm, độ săn chắc và vẻ rạng rỡ tự nhiên của da."
      ],
      [
        "This treatment is especially suitable for people who have early signs of aging, fine lines, dry skin or a tired complexion.",
        "Liệu trình đặc biệt phù hợp với những người có dấu hiệu lão hóa sớm, nếp nhăn nhỏ, da khô hoặc làn da thiếu sức sống."
      ],
      [
        "So, if you want to improve your skin quality and maintain a youthful appearance, Infinity Treatment is definitely worth trying.",
        "Vì vậy, nếu bạn muốn cải thiện chất lượng làn da và duy trì vẻ ngoài trẻ trung, Infinity Treatment chắc chắn là một lựa chọn đáng trải nghiệm."
      ],
      [
        "Designed to improve...",
        "Được thiết kế để cải thiện..."
      ],
      [
        "Helps remove...",
        "Giúp loại bỏ..."
      ],
      [
        "Helps support...",
        "Giúp hỗ trợ..."
      ],
      [
        "Helps stimulate...",
        "Giúp kích thích..."
      ],
      [
        "Helps improve the appearance of...",
        "Giúp cải thiện vẻ ngoài của..."
      ],
      [
        "Suitable for people with...",
        "Phù hợp với những người có..."
      ],
      [
        "Depending on your skin condition",
        "Tùy thuộc vào tình trạng da"
      ],
      [
        "Based on your individual needs",
        "Dựa trên nhu cầu riêng của bạn"
      ],
      [
        "A non-invasive treatment",
        "Liệu trình không xâm lấn"
      ],
      [
        "A personalized treatment plan",
        "Phác đồ điều trị cá nhân hóa"
      ],
      [
        "Visible signs of aging",
        "Các dấu hiệu lão hóa có thể nhìn thấy"
      ],
      [
        "Overall skin quality",
        "Chất lượng da tổng thể"
      ]
    ]
  }),
  make({
    "id": "thanh-dien",
    "title": "THANH DIỆN SIGNATURE",
    "subtitle": "The Vietnamese Facelift™ · Facial Sculpting & Lymphatic Drainage",
    "goal": "Giới thiệu đúng phương pháp điêu khắc gương mặt, hệ cơ mặt và dẫn lưu bạch huyết.",
    "words": [
      [
        "Signature facial sculpting treatment",
        "Liệu trình điêu khắc gương mặt đặc trưng"
      ],
      [
        "Vietnamese beauty techniques",
        "Kỹ thuật làm đẹp Việt Nam"
      ],
      [
        "Regular facial",
        "Chăm sóc da mặt thông thường"
      ],
      [
        "Facial muscles",
        "Cơ mặt"
      ],
      [
        "Lymphatic system",
        "Hệ bạch huyết"
      ],
      [
        "Therapist",
        "Kỹ thuật viên"
      ],
      [
        "Hand movements",
        "Chuyển động tay"
      ],
      [
        "Lymphatic drainage",
        "Dẫn lưu bạch huyết"
      ],
      [
        "Facial tension",
        "Căng cứng cơ mặt"
      ],
      [
        "Puffiness",
        "Tình trạng sưng phù"
      ],
      [
        "Fluid retention",
        "Tích tụ dịch"
      ],
      [
        "Swollen",
        "Sưng"
      ],
      [
        "Puffy",
        "Sưng phù"
      ],
      [
        "Daily stress",
        "Căng thẳng hằng ngày"
      ],
      [
        "Facial sculpting method",
        "Phương pháp điêu khắc gương mặt"
      ],
      [
        "Jawline",
        "Đường viền hàm"
      ],
      [
        "Facial features",
        "Các đường nét trên khuôn mặt"
      ],
      [
        "Defined facial contour",
        "Đường nét gương mặt rõ ràng"
      ],
      [
        "Facial puffiness",
        "Tình trạng mặt sưng phù"
      ],
      [
        "Facial massage",
        "Massage mặt"
      ],
      [
        "Relaxation",
        "Thư giãn"
      ],
      [
        "Signature sculpting experience",
        "Trải nghiệm điêu khắc gương mặt đặc trưng"
      ],
      [
        "Specific technique",
        "Kỹ thuật chuyên biệt"
      ]
    ],
    "phrases": [
      [
        "This is our signature facial sculpting treatment, inspired by Vietnamese beauty techniques.",
        "Đây là liệu trình điêu khắc gương mặt đặc trưng của Sorella, lấy cảm hứng từ các kỹ thuật làm đẹp truyền thống của Việt Nam."
      ],
      [
        "Unlike a regular facial, Thanh Diện focuses on the facial muscles and lymphatic system.",
        "Khác với các liệu trình chăm sóc da mặt thông thường, Thanh Diện tập trung vào hệ cơ mặt và hệ bạch huyết."
      ],
      [
        "During the treatment, our therapist uses special hand movements and techniques to help improve lymphatic drainage, release facial tension and reduce puffiness.",
        "Trong quá trình thực hiện, kỹ thuật viên sử dụng những chuyển động và kỹ thuật tay chuyên biệt nhằm hỗ trợ dẫn lưu bạch huyết, giải phóng căng cứng cơ mặt và giảm tình trạng mặt sưng phù."
      ],
      [
        "Sometimes, our face can look swollen or puffy because of fluid retention and daily stress.",
        "Đôi khi, gương mặt có thể trông sưng hoặc phù do tình trạng tích tụ dịch và những căng thẳng hằng ngày."
      ],
      [
        "Our facial muscles can also become tense.",
        "Các cơ mặt của chúng ta cũng có thể trở nên căng cứng."
      ],
      [
        "Thanh Diện helps address these concerns through a specific facial sculpting method.",
        "Thanh Diện giúp cải thiện những vấn đề này thông qua phương pháp điêu khắc gương mặt chuyên biệt."
      ],
      [
        "It can help your face look less puffy, your jawline appear more defined and your facial features look fresher.",
        "Liệu trình giúp gương mặt trông bớt sưng phù, đường viền hàm rõ nét hơn và các đường nét trên khuôn mặt trông tươi tắn hơn."
      ],
      [
        "It's especially suitable for people who want a more defined facial contour or often experience facial puffiness.",
        "Liệu trình đặc biệt phù hợp với những người muốn có đường nét gương mặt rõ ràng hơn hoặc thường xuyên gặp tình trạng mặt sưng phù."
      ],
      [
        "What makes it unique is that it's not just a relaxing facial massage.",
        "Điểm độc đáo của liệu trình là đây không đơn thuần chỉ là một buổi massage mặt thư giãn."
      ],
      [
        "It's a signature sculpting experience developed by Sorella.",
        "Đây là trải nghiệm điêu khắc gương mặt đặc trưng được phát triển bởi Sorella."
      ],
      [
        "Not exactly. A regular facial massage mainly focuses on relaxation.",
        "Không hoàn toàn giống. Massage mặt thông thường chủ yếu tập trung vào việc thư giãn."
      ],
      [
        "Thanh Diện follows a specific technique that focuses on lymphatic drainage, facial muscles and facial sculpting.",
        "Thanh Diện áp dụng kỹ thuật chuyên biệt tập trung vào dẫn lưu bạch huyết, hệ cơ mặt và điêu khắc đường nét gương mặt."
      ],
      [
        "Designed to improve...",
        "Được thiết kế để cải thiện..."
      ],
      [
        "Helps remove...",
        "Giúp loại bỏ..."
      ],
      [
        "Helps support...",
        "Giúp hỗ trợ..."
      ],
      [
        "Helps stimulate...",
        "Giúp kích thích..."
      ],
      [
        "Helps improve the appearance of...",
        "Giúp cải thiện vẻ ngoài của..."
      ],
      [
        "Suitable for people with...",
        "Phù hợp với những người có..."
      ],
      [
        "Depending on your skin condition",
        "Tùy thuộc vào tình trạng da"
      ],
      [
        "Based on your individual needs",
        "Dựa trên nhu cầu riêng của bạn"
      ],
      [
        "A non-invasive treatment",
        "Liệu trình không xâm lấn"
      ],
      [
        "A personalized treatment plan",
        "Phác đồ điều trị cá nhân hóa"
      ],
      [
        "Visible signs of aging",
        "Các dấu hiệu lão hóa có thể nhìn thấy"
      ],
      [
        "Overall skin quality",
        "Chất lượng da tổng thể"
      ]
    ]
  }),
  make({
    "id": "peel",
    "title": "PEEL TREATMENT",
    "subtitle": "Skin Renewal & Texture Improvement · Tái tạo và cải thiện bề mặt da",
    "goal": "Phân biệt các lựa chọn peel được nêu trong tài liệu và cách tư vấn phù hợp.",
    "words": [
      [
        "Peel treatment",
        "Liệu trình peel"
      ],
      [
        "Chemical peel",
        "Peel da hóa học"
      ],
      [
        "Dead skin cells",
        "Tế bào chết"
      ],
      [
        "Natural skin renewal",
        "Tái tạo da tự nhiên"
      ],
      [
        "Skin texture",
        "Bề mặt da"
      ],
      [
        "Complexion",
        "Sắc diện da"
      ],
      [
        "Skin concerns",
        "Các vấn đề da"
      ],
      [
        "Crystal Peel",
        "Crystal Peel"
      ],
      [
        "Gentle peel",
        "Peel dịu nhẹ"
      ],
      [
        "Mandelic Acid",
        "Axit Mandelic"
      ],
      [
        "Vitamin C",
        "Vitamin C"
      ],
      [
        "Dull skin",
        "Da xỉn màu"
      ],
      [
        "Uneven skin tone",
        "Da không đều màu"
      ],
      [
        "Radiant",
        "Rạng rỡ"
      ],
      [
        "Anti-Age Soft Peel",
        "Anti-Age Soft Peel"
      ],
      [
        "Anti-aging",
        "Chống lão hóa"
      ],
      [
        "Fine lines",
        "Nếp nhăn nhỏ"
      ],
      [
        "Retinol Peel",
        "Retinol Peel"
      ],
      [
        "Retinol",
        "Retinol"
      ],
      [
        "Overall skin quality",
        "Chất lượng da tổng thể"
      ],
      [
        "Purifying Peel",
        "Purifying Peel"
      ],
      [
        "Oily skin",
        "Da dầu"
      ],
      [
        "Acne-prone skin",
        "Da dễ nổi mụn"
      ],
      [
        "Clogged pores",
        "Lỗ chân lông bít tắc"
      ],
      [
        "Congested skin",
        "Da bị tắc nghẽn"
      ],
      [
        "Excess oil",
        "Dầu thừa"
      ],
      [
        "Blackheads",
        "Mụn đầu đen"
      ],
      [
        "Skin condition",
        "Tình trạng da"
      ],
      [
        "Suitable option",
        "Lựa chọn phù hợp"
      ]
    ],
    "phrases": [
      [
        "At Sorella, we also offer different types of peel treatments.",
        "Tại Sorella, chúng tôi cung cấp nhiều loại liệu trình peel khác nhau."
      ],
      [
        "A chemical peel is a treatment that helps remove dead skin cells and support natural skin renewal.",
        "Peel da hóa học là liệu trình giúp loại bỏ tế bào chết và hỗ trợ quá trình tái tạo da tự nhiên."
      ],
      [
        "It can help improve skin texture, brighten your complexion and address different skin concerns.",
        "Liệu trình giúp cải thiện bề mặt da, làm sáng da và giải quyết nhiều vấn đề da khác nhau."
      ],
      [
        "We have several options depending on what your skin needs.",
        "Chúng tôi có nhiều lựa chọn khác nhau tùy thuộc vào nhu cầu và tình trạng da của bạn."
      ],
      [
        "Our Crystal Peel is a gentle peel that combines Mandelic Acid and Vitamin C.",
        "Crystal Peel là liệu trình peel dịu nhẹ, kết hợp Mandelic Acid và Vitamin C."
      ],
      [
        "Mandelic Acid helps remove dead skin cells, while Vitamin C helps brighten the skin.",
        "Mandelic Acid giúp loại bỏ tế bào chết, trong khi Vitamin C hỗ trợ làm sáng da."
      ],
      [
        "It helps brighten dull skin and improve uneven skin tone.",
        "Liệu trình giúp cải thiện làn da xỉn màu và tình trạng da không đều màu."
      ],
      [
        "It's a good option if you want your skin to look fresher and more radiant.",
        "Đây là lựa chọn phù hợp nếu bạn muốn làn da trông tươi tắn và rạng rỡ hơn."
      ],
      [
        "This treatment focuses on anti-aging and improving skin texture.",
        "Liệu trình này tập trung vào chống lão hóa và cải thiện kết cấu bề mặt da."
      ],
      [
        "It helps make your skin look smoother and reduces the appearance of fine lines.",
        "Liệu trình giúp da trông mịn màng hơn và giảm sự xuất hiện của các nếp nhăn nhỏ."
      ],
      [
        "It's suitable for people who want to improve early signs of aging.",
        "Đây là lựa chọn phù hợp với những người muốn cải thiện các dấu hiệu lão hóa sớm."
      ],
      [
        "Our Retinol Peel uses Retinol, an ingredient that supports skin renewal.",
        "Retinol Peel sử dụng Retinol, một hoạt chất hỗ trợ quá trình tái tạo da."
      ],
      [
        "It helps improve skin texture and reduce the appearance of fine lines.",
        "Hoạt chất này giúp cải thiện bề mặt da và giảm sự xuất hiện của các nếp nhăn nhỏ."
      ],
      [
        "It's a good option for people who want to improve overall skin quality.",
        "Đây là lựa chọn phù hợp với những người muốn cải thiện chất lượng làn da tổng thể."
      ],
      [
        "This peel is designed especially for oily and acne-prone skin.",
        "Liệu trình peel này được thiết kế đặc biệt dành cho da dầu và da dễ nổi mụn."
      ],
      [
        "It helps clear clogged pores and improve the appearance of congested skin.",
        "Liệu trình giúp làm sạch lỗ chân lông bị bít tắc và cải thiện tình trạng da bị tắc nghẽn."
      ],
      [
        "It's a good choice if you have excess oil, blackheads or acne-prone skin.",
        "Đây là lựa chọn phù hợp nếu bạn có tình trạng dầu thừa, mụn đầu đen hoặc da dễ nổi mụn."
      ],
      [
        "We have different peels for different skin concerns.",
        "Chúng tôi có nhiều loại peel khác nhau dành cho từng vấn đề da."
      ],
      [
        "Before choosing one, our therapist will check your skin condition and recommend the most suitable option.",
        "Trước khi lựa chọn, kỹ thuật viên sẽ kiểm tra tình trạng da và tư vấn loại peel phù hợp nhất với bạn."
      ],
      [
        "Designed to improve...",
        "Được thiết kế để cải thiện..."
      ],
      [
        "Helps remove...",
        "Giúp loại bỏ..."
      ],
      [
        "Helps support...",
        "Giúp hỗ trợ..."
      ],
      [
        "Helps stimulate...",
        "Giúp kích thích..."
      ],
      [
        "Helps improve the appearance of...",
        "Giúp cải thiện vẻ ngoài của..."
      ],
      [
        "Suitable for people with...",
        "Phù hợp với những người có..."
      ],
      [
        "Depending on your skin condition",
        "Tùy thuộc vào tình trạng da"
      ],
      [
        "Based on your individual needs",
        "Dựa trên nhu cầu riêng của bạn"
      ],
      [
        "A non-invasive treatment",
        "Liệu trình không xâm lấn"
      ],
      [
        "A personalized treatment plan",
        "Phác đồ điều trị cá nhân hóa"
      ],
      [
        "Visible signs of aging",
        "Các dấu hiệu lão hóa có thể nhìn thấy"
      ],
      [
        "Overall skin quality",
        "Chất lượng da tổng thể"
      ]
    ]
  }),
  make({
    "id": "infusion",
    "title": "SKIN INFUSION RITUAL",
    "subtitle": "Advanced Non-Invasive Skin Infusion · Truyền dưỡng chất không xâm lấn",
    "goal": "Giới thiệu công nghệ truyền dưỡng chất không kim và nhóm da phù hợp.",
    "words": [
      [
        "Skin infusion treatment",
        "Liệu trình truyền dưỡng chất cho da"
      ],
      [
        "Advanced skin infusion",
        "Truyền dưỡng chất tiên tiến"
      ],
      [
        "Nourish",
        "Nuôi dưỡng"
      ],
      [
        "Hydrate",
        "Cấp ẩm"
      ],
      [
        "Advanced infusion technology",
        "Công nghệ truyền dưỡng chất tiên tiến"
      ],
      [
        "Active ingredients",
        "Hoạt chất"
      ],
      [
        "Without needles",
        "Không cần kim tiêm"
      ],
      [
        "Non-invasive",
        "Không xâm lấn"
      ],
      [
        "Traditional mesotherapy",
        "Mesotherapy truyền thống"
      ],
      [
        "Intensive skin nourishment",
        "Nuôi dưỡng da chuyên sâu"
      ],
      [
        "Injections",
        "Tiêm"
      ],
      [
        "Numbing cream",
        "Kem gây tê"
      ],
      [
        "Dry skin",
        "Da khô"
      ],
      [
        "Dehydrated skin",
        "Da thiếu nước"
      ],
      [
        "Dull skin",
        "Da xỉn màu"
      ],
      [
        "Skin hydration",
        "Độ ẩm của da"
      ],
      [
        "Radiance",
        "Vẻ rạng rỡ"
      ],
      [
        "Comfortable treatment",
        "Liệu trình thoải mái"
      ],
      [
        "Needles",
        "Kim tiêm"
      ],
      [
        "Fresh skin",
        "Làn da tươi tắn"
      ],
      [
        "Healthy skin",
        "Làn da khỏe mạnh"
      ],
      [
        "Hydrated skin",
        "Làn da ẩm mượt"
      ]
    ],
    "phrases": [
      [
        "This is one of our advanced skin infusion treatments, designed to deeply nourish and hydrate your skin.",
        "Đây là một trong những liệu trình truyền dưỡng chất tiên tiến của chúng tôi, được thiết kế để nuôi dưỡng và cấp ẩm chuyên sâu cho làn da."
      ],
      [
        "The special thing about this treatment is that we use advanced infusion technology to deliver active ingredients into the skin without needles.",
        "Điểm đặc biệt của liệu trình là sử dụng công nghệ truyền dưỡng chất tiên tiến để đưa các hoạt chất vào da mà không cần kim tiêm."
      ],
      [
        "You can think of it as a non-invasive alternative to traditional mesotherapy.",
        "Bạn có thể hiểu đây là một phương pháp thay thế không xâm lấn cho liệu pháp Mesotherapy truyền thống."
      ],
      [
        "It means you can enjoy intensive skin nourishment without injections or numbing cream.",
        "Điều đó có nghĩa là bạn có thể trải nghiệm liệu trình nuôi dưỡng da chuyên sâu mà không cần tiêm hay sử dụng kem gây tê."
      ],
      [
        "This treatment is suitable for people with dry, dehydrated or dull skin, especially if you want to improve your skin's hydration and radiance.",
        "Liệu trình phù hợp với những người có làn da khô, thiếu nước hoặc xỉn màu, đặc biệt nếu bạn muốn cải thiện độ ẩm và vẻ rạng rỡ của làn da."
      ],
      [
        "It's also a great choice if you prefer comfortable treatments without needles.",
        "Đây cũng là lựa chọn tuyệt vời nếu bạn yêu thích những liệu trình nhẹ nhàng, thoải mái và không sử dụng kim tiêm."
      ],
      [
        "After the treatment, your skin can look more hydrated, fresh and healthy.",
        "Sau liệu trình, làn da có thể trông ẩm mượt, tươi tắn và khỏe mạnh hơn."
      ],
      [
        "Designed to improve...",
        "Được thiết kế để cải thiện..."
      ],
      [
        "Helps remove...",
        "Giúp loại bỏ..."
      ],
      [
        "Helps support...",
        "Giúp hỗ trợ..."
      ],
      [
        "Helps stimulate...",
        "Giúp kích thích..."
      ],
      [
        "Helps improve the appearance of...",
        "Giúp cải thiện vẻ ngoài của..."
      ],
      [
        "Suitable for people with...",
        "Phù hợp với những người có..."
      ],
      [
        "Depending on your skin condition",
        "Tùy thuộc vào tình trạng da"
      ],
      [
        "Based on your individual needs",
        "Dựa trên nhu cầu riêng của bạn"
      ],
      [
        "A non-invasive treatment",
        "Liệu trình không xâm lấn"
      ],
      [
        "A personalized treatment plan",
        "Phác đồ điều trị cá nhân hóa"
      ],
      [
        "Visible signs of aging",
        "Các dấu hiệu lão hóa có thể nhìn thấy"
      ],
      [
        "Overall skin quality",
        "Chất lượng da tổng thể"
      ]
    ]
  }),
  make({
    "id": "hifu",
    "title": "HIFU REVOLUTION",
    "subtitle": "Non-Surgical Facial Lifting & Rejuvenation · Nâng cơ và trẻ hóa không phẫu thuật",
    "goal": "Giới thiệu nguyên lý HIFU, đánh giá cá nhân hóa và thông tin kết quả theo tài liệu.",
    "words": [
      [
        "HIFU",
        "Sóng siêu âm hội tụ cường độ cao"
      ],
      [
        "Non-surgical lifting",
        "Nâng cơ không phẫu thuật"
      ],
      [
        "Focused ultrasound energy",
        "Năng lượng sóng siêu âm hội tụ"
      ],
      [
        "Deeper layers of the skin",
        "Các lớp sâu hơn của da"
      ],
      [
        "FDA clearance",
        "Chấp thuận của FDA"
      ],
      [
        "Skin lifting treatment",
        "Liệu trình nâng cơ da"
      ],
      [
        "Collagen production",
        "Sản sinh collagen"
      ],
      [
        "Skin firmness",
        "Độ săn chắc của da"
      ],
      [
        "Sagging skin",
        "Da chảy xệ"
      ],
      [
        "Facial contours",
        "Đường nét khuôn mặt"
      ],
      [
        "Specific skin layers",
        "Các lớp da cụ thể"
      ],
      [
        "SMAS layer",
        "Lớp SMAS / cân cơ nông"
      ],
      [
        "Facial structure",
        "Cấu trúc khuôn mặt"
      ],
      [
        "Treatment plan",
        "Phác đồ điều trị"
      ],
      [
        "Facial structure assessment",
        "Đánh giá cấu trúc khuôn mặt"
      ],
      [
        "Skin condition",
        "Tình trạng da"
      ],
      [
        "Personalized treatment plan",
        "Phác đồ điều trị cá nhân hóa"
      ],
      [
        "Treatment areas",
        "Các vùng điều trị"
      ],
      [
        "Individual needs",
        "Nhu cầu riêng của từng người"
      ],
      [
        "Natural-looking lifting effect",
        "Hiệu quả nâng cơ tự nhiên"
      ],
      [
        "Treatment results",
        "Kết quả liệu trình"
      ],
      [
        "Individual response",
        "Khả năng đáp ứng cá nhân"
      ],
      [
        "Up to one year",
        "Lên đến một năm"
      ],
      [
        "Jawline",
        "Đường viền hàm"
      ],
      [
        "Non-surgical way",
        "Phương pháp không cần phẫu thuật"
      ]
    ],
    "phrases": [
      [
        "HIFU is one of our advanced non-surgical lifting treatments.",
        "HIFU là một trong những liệu trình nâng cơ tiên tiến không cần phẫu thuật của chúng tôi."
      ],
      [
        "It uses focused ultrasound energy to target deeper layers of the skin.",
        "Công nghệ này sử dụng năng lượng sóng siêu âm hội tụ để tác động vào các lớp sâu hơn của da."
      ],
      [
        "Certain HIFU-based devices have received FDA clearance in the United States for specific non-surgical skin lifting treatments.",
        "Một số thiết bị ứng dụng công nghệ HIFU đã được FDA Hoa Kỳ cấp phép lưu hành cho những chỉ định nâng cơ da không phẫu thuật nhất định."
      ],
      [
        "The main purpose is to stimulate collagen production and improve skin firmness.",
        "Mục đích chính là kích thích sản sinh collagen và cải thiện độ săn chắc của da."
      ],
      [
        "As we get older, our skin gradually loses collagen, which can lead to sagging skin and less defined facial contours.",
        "Khi chúng ta lớn tuổi hơn, làn da dần mất đi collagen, dẫn đến tình trạng chảy xệ và đường nét khuôn mặt kém rõ ràng."
      ],
      [
        "HIFU helps improve these concerns by targeting specific skin layers, including the SMAS layer, which plays an important role in supporting our facial structure.",
        "HIFU giúp cải thiện những vấn đề này bằng cách tác động vào các lớp da cụ thể, bao gồm cả lớp SMAS – một lớp mô quan trọng giúp nâng đỡ cấu trúc khuôn mặt."
      ],
      [
        "At Sorella, we don't use the same treatment plan for everyone.",
        "Tại Sorella, chúng tôi không áp dụng cùng một phác đồ điều trị cho tất cả khách hàng."
      ],
      [
        "Before the treatment, our team will carefully assess your facial structure and skin condition.",
        "Trước khi thực hiện, đội ngũ của chúng tôi sẽ kiểm tra kỹ cấu trúc khuôn mặt và tình trạng da của bạn."
      ],
      [
        "Then, we create a personalized treatment plan and map the areas that need attention.",
        "Sau đó, chúng tôi xây dựng phác đồ cá nhân hóa và xác định những vùng cần tập trung điều trị."
      ],
      [
        "This helps us choose the right treatment areas based on your individual needs.",
        "Điều này giúp chúng tôi lựa chọn chính xác các vùng điều trị dựa trên nhu cầu riêng của từng khách hàng."
      ],
      [
        "This treatment is especially suitable for people who have sagging skin, a less defined jawline or want a natural-looking lifting effect without surgery.",
        "Liệu trình đặc biệt phù hợp với những người có tình trạng da chảy xệ, đường viền hàm kém rõ nét hoặc mong muốn hiệu quả nâng cơ tự nhiên mà không cần phẫu thuật."
      ],
      [
        "The results develop gradually as collagen production increases.",
        "Hiệu quả sẽ cải thiện dần theo thời gian khi quá trình sản sinh collagen được kích thích."
      ],
      [
        "Depending on your age, skin condition and individual response, the results may last up to one year.",
        "Tùy thuộc vào độ tuổi, tình trạng da và khả năng đáp ứng của mỗi người, hiệu quả có thể duy trì lên đến một năm."
      ],
      [
        "If you're looking for a non-surgical way to improve skin firmness and facial contours, HIFU could be a great option for you.",
        "Nếu bạn đang tìm kiếm một phương pháp cải thiện độ săn chắc và đường nét khuôn mặt mà không cần phẫu thuật, HIFU có thể là một lựa chọn tuyệt vời dành cho bạn."
      ],
      [
        "Designed to improve...",
        "Được thiết kế để cải thiện..."
      ],
      [
        "Helps remove...",
        "Giúp loại bỏ..."
      ],
      [
        "Helps support...",
        "Giúp hỗ trợ..."
      ],
      [
        "Helps stimulate...",
        "Giúp kích thích..."
      ],
      [
        "Helps improve the appearance of...",
        "Giúp cải thiện vẻ ngoài của..."
      ],
      [
        "Suitable for people with...",
        "Phù hợp với những người có..."
      ],
      [
        "Depending on your skin condition",
        "Tùy thuộc vào tình trạng da"
      ],
      [
        "Based on your individual needs",
        "Dựa trên nhu cầu riêng của bạn"
      ],
      [
        "A non-invasive treatment",
        "Liệu trình không xâm lấn"
      ],
      [
        "A personalized treatment plan",
        "Phác đồ điều trị cá nhân hóa"
      ],
      [
        "Visible signs of aging",
        "Các dấu hiệu lão hóa có thể nhìn thấy"
      ],
      [
        "Overall skin quality",
        "Chất lượng da tổng thể"
      ]
    ]
  })
];

// Bài tập lấy trực tiếp từ từ vựng và các câu gốc của từng dịch vụ.
export function buildServiceChapter(service:Service) {
 const vocab=service.words.map(([en,vi])=>[en,vi,"","Từ vựng dịch vụ"]);
 const phrases=service.phrases.map(([en,vi])=>[en,vi,"","Mẫu câu tư vấn"]);
 const all=[...vocab,...phrases];
 const scenarios=Array.from({length:20},(_,i)=>{
   const correct=i<10?vocab[i%vocab.length]:phrases[(i-10)%phrases.length];
   const pool=all.filter(x=>x!==correct);
   const d1=pool[(i*3+4)%pool.length], d2=pool[(i*5+9)%pool.length];
   const opts=[correct[0],d1[0],d2[0]]; const shift=i%3; const rotated=[...opts.slice(shift),...opts.slice(0,shift)];
   return {q:i<10?`Chọn từ tiếng Anh đúng với nghĩa: “${correct[1]}”.`:`Chọn mẫu câu tiếng Anh đúng với nghĩa: “${correct[1]}”.`,options:rotated,a:rotated.indexOf(correct[0]),why:`${correct[0]} = ${correct[1]}.`};
 });
 const matching=vocab.map(([en,vi])=>[en,vi]);
 return {id:90+services.findIndex(s=>s.id===service.id),title:service.title,subtitle:service.subtitle,status:"ready",goal:service.goal,cards:service.cards,matching,scenarios};
}
