# WORDLY — Personal Vocabulary Studio

A polished English vocabulary learning app built with Next.js. Designed for public Vercel deployment while keeping each learner's vocabulary private in their own browser.

## Features
- Vocabulary dashboard and progress overview
- Flashcards with reveal and confidence rating
- Spaced repetition review scheduling
- Multiple-choice quiz
- Browser text-to-speech pronunciation
- Topic/category filters and search
- Import `.csv`, `.xlsx`, and `.xls`
- Export your vocabulary to CSV
- Browser-local persistence via `localStorage`

## Run locally
1. Install Node.js 20 or later.
2. Unzip the project.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open http://localhost:3000.

## Deploy to Vercel
1. Create a GitHub repository and upload the project files.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the GitHub repository.
4. Keep the detected Next.js settings and click **Deploy**.

No environment variables are required for the starter version.

## Data and privacy
The starter stores vocabulary and review history in the current browser using localStorage. Each visitor gets a separate local collection. Data is not automatically shared across devices or browsers. Add Supabase authentication and a database if you want user accounts and cloud sync.

## Import format
The first row should contain headers. Supported columns:
- `word` (required)
- `meaning` (required)
- `example`
- `pronunciation`
- `category`
- `partOfSpeech`
- `notes`

The app also recognizes common Vietnamese header names such as `từ vựng`, `nghĩa`, `ví dụ`, and `chủ đề`.


## Deploy lên GitHub và Vercel

### 1. Giải nén project
Giải nén file ZIP. Bạn sẽ thấy các mục `app`, `public` và các file như `package.json`. Hãy upload nội dung bên trong thư mục project, không upload nguyên file ZIP.

### 2. Tạo repository GitHub
1. Đăng nhập https://github.com/
2. Nhấn dấu `+` → `New repository`.
3. Đặt tên `wordly-vocabulary-studio`.
4. Chọn `Public` hoặc `Private`.
5. Nhấn `Create repository`.
6. Chọn `Add file` → `Upload files`.
7. Kéo toàn bộ nội dung project đã giải nén vào vùng upload (bao gồm `app`, `public`, `package.json`, ...).
8. Nhấn `Commit changes`.

### 3. Deploy bằng Vercel
1. Đăng nhập https://vercel.com/ bằng GitHub.
2. Chọn `Add New` → `Project`.
3. Tìm repository `wordly-vocabulary-studio` và nhấn `Import`.
4. Framework Preset thường tự nhận là `Next.js`; giữ mặc định.
5. Không cần thêm Environment Variables ở bản hiện tại.
6. Nhấn `Deploy` và đợi build hoàn tất.
7. Mở domain `.vercel.app` được cấp để kiểm tra website.

### 4. Cập nhật website
Khi commit thay đổi mới lên GitHub, Vercel sẽ tự động triển khai phiên bản mới.

### Lưu ý
- Không cần mua AI coding để deploy.
- Vercel có gói Hobby miễn phí; kiểm tra điều khoản hiện hành nếu dùng cho mục đích thương mại.
- Bản hiện tại lưu dữ liệu trong trình duyệt của từng người (localStorage), chưa có đăng nhập hoặc đồng bộ dữ liệu giữa thiết bị.
