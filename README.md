# SORELLA ENGLISH FOR SPA

Ứng dụng học tiếng Anh giao tiếp dành cho nhân viên Sorella Beauty Spa.

## Nội dung
- 9 chương học; Chương 9 là thư viện 6 dịch vụ cốt lõi.
- Flashcard từ vựng và mẫu câu Anh–Việt, kèm bảng tổng hợp có thể nghe phát âm.
- Bài tập nối từ với nghĩa và bài tập chọn phản hồi phù hợp theo tình huống.
- Chương 2, 5 và 7 có tối thiểu 20 từ vựng, 20 mẫu câu và 20 câu hỏi ở mỗi dạng bài tập.
- Tiến độ ghi nhớ được lưu trên trình duyệt bằng localStorage.
- Giao diện responsive cho máy tính và điện thoại.

## Phát âm miễn phí
- Ưu tiên audio từ điển miễn phí khi mục từ có audio được nguồn đánh dấu rõ là US English.
- Nếu audio không có, lỗi hoặc không có bản ghi US, website dùng giọng English (US) có sẵn trong trình duyệt/thiết bị qua Web Speech API.
- Với câu và cụm từ, website dùng giọng trình duyệt.
- IPA chỉ hiển thị khi lật flashcard từ vựng. IPA được tra từ Free Dictionary API; dữ liệu dựa trên Wiktionary và độ phủ có thể không đồng đều. Không tự suy đoán IPA nếu nguồn không cung cấp.
- Giọng Web Speech phụ thuộc vào trình duyệt và giọng tiếng Anh đã cài trên thiết bị; không bảo đảm mọi thiết bị có cùng một giọng.
- Nguồn: https://dictionaryapi.dev/ và https://en.wiktionary.org/.

## Chạy local
```bash
npm install
npm run dev
```
Mở http://localhost:3000

## Deploy Vercel
Push toàn bộ source lên GitHub, sau đó import repository vào Vercel. Framework preset: Next.js; Build command: `npm run build`.

Lưu ý: dữ liệu học hiện được lưu trên trình duyệt của từng thiết bị, chưa có tài khoản hoặc đồng bộ giữa nhiều thiết bị.
