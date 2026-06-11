# Management Class

Ứng dụng này được tạo bằng Create React App và dùng React 19 cùng Ant Design (`antd`).

## Mô tả dự án

- Dự án hiện tại là một bộ khung React mặc định.
- Thư mục nguồn chính: `src/`.
- File khởi tạo ứng dụng: `src/App.js`.
- Sử dụng `react-scripts` để chạy, xây dựng và kiểm thử.

## Yêu cầu

- Node.js 18+ hoặc tương thích
- npm (đã cài cùng Node.js)

## Cài đặt

1. Mở terminal ở thư mục dự án:
   ```bash
   cd e:/Sasuco/management-class
   ```
2. Cài dependencies:
   ```bash
   npm install
   ```

## Chạy ứng dụng ở chế độ phát triển

```bash
npm start
```

- Mở trình duyệt tại: `http://localhost:3000`
- Ứng dụng sẽ tự động reload khi thay đổi code.

## Build để triển khai

```bash
npm run build
```

- Kết quả được tạo trong thư mục `build/`.
- Các file đã được tối ưu để deploy lên server tĩnh.

## Chạy kiểm thử

```bash
npm test
```

- Chạy test runner của Create React App.
- Dự án hiện tại không có test tuỳ chỉnh.

## Cấu trúc thư mục chính

- `public/`
  - `index.html` - trang HTML chính.
  - `manifest.json`, `robots.txt`.
- `src/`
  - `App.js` - component gốc của ứng dụng.
  - `index.js` - điểm vào React.
  - `App.css`, `index.css` - style cơ bản.

## Ghi chú

- Hiện tại nội dung UI vẫn là template mặc định của Create React App.
- Nếu cần mở rộng, hãy chỉnh `src/App.js`, thêm các component mới và import `antd` khi cần.

## Lưu ý khi deploy

- Nếu deploy lên GitHub Pages hoặc một server tĩnh, chỉ cần copy nội dung từ `build/`.
- Nếu sử dụng backend khác, cấu hình route phục vụ HTML và assets tĩnh tương ứng.
