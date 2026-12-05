# SORELLA ENGLISH FOR SPA — Version 3

Website học tiếng Anh giao tiếp dành cho kỹ thuật viên và nhân viên spa Sorella. Giao diện tiếng Việt, học theo 8 chương.

## Nội dung và chức năng

- Tách riêng **Từ vựng** và **Mẫu câu** để không còn chương hiển thị 0/0 do bộ lọc câu dài.
- Chương 2 có nhóm từ vựng lễ tân/đặt lịch: appointment, reservation, guest, reception, treatment room, waiting area, available, fully booked, reschedule, cancel, refreshments...
- Chương 5 có từ vựng và mẫu câu giao tiếp trong treatment: announce, explain, consent, permission, comfort, pressure, warmth, discomfort, cleanse, apply, stop, proceed...
- Chương 7 có từ vựng và mẫu câu xử lý tình huống: availability, accommodate, fully booked, budget, clarify, acknowledge, escalate, complaint, specialist, manager...
- Mỗi chương có ít nhất 20 câu nối từ với nghĩa và 20 câu chọn phản hồi tiếng Anh theo tình huống.
- Sau flashcard có bảng tổng hợp từ vựng Anh–Việt và mẫu câu Anh–Việt của chương đang học.
- Nút phát âm ưu tiên giọng nữ tiếng Anh đã cài trên thiết bị/trình duyệt (ví dụ Samantha, Victoria, Ava, Jenny, Aria, Zira). Nếu thiết bị không có giọng nữ tiếng Anh, trình duyệt sẽ dùng giọng tiếng Anh sẵn có.
- Tiến độ học được lưu trong trình duyệt bằng localStorage.

## Nguồn biên soạn

- Giáo trình English for Spa Professionals — Chapters 1–3.
- Chapter 04 — Treatment Knowledge.
- Chapter 05 — Treatment Communication.
- Chapter 06 — Aftercare & Follow-up.
- Chapter 07 — Real-life Situations.
- Chapter 08 — Practical Training.
- POST-TREATMENT FEEDBACK SOP.

Các bài tập tập trung vào ghi nhớ từ/cụm từ và chọn mẫu câu tiếng Anh. Các tình huống liên quan an toàn, phản ứng bất thường, khiếu nại hoặc nội dung vượt thẩm quyền chỉ yêu cầu nhân viên dừng/kiểm tra/báo người phụ trách theo SOP; không thay thế hướng dẫn chuyên môn.

## Chạy local

```bash
npm install
npm run dev
```

Mở http://localhost:3000.

## Cập nhật trên GitHub + Vercel

1. Giải nén ZIP.
2. Trên GitHub repository cũ, vào **Add file → Upload files**.
3. Upload các thư mục `app`, `data` và các file cấu hình ở thư mục gốc (`package.json`, `next.config.ts`, `tsconfig.json`, `next-env.d.ts`, `README.md`).
4. Nếu GitHub hỏi ghi đè, chọn cập nhật file hiện có; giữ cấu trúc `app/` và `data/` ở root repository.
5. Commit trực tiếp vào branch `main`.
6. Vercel tự chạy deployment. Chờ trạng thái **Ready**, sau đó mở domain production để kiểm tra.

## Công nghệ

Next.js 15, React 19, TypeScript, lucide-react.
