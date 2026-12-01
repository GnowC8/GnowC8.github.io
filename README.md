# Duc-Cuong Tran — Personal Website (`GnowC8.github.io`)

Trang web cá nhân định hướng **Kỹ thuật Cơ điện tử (Mechatronics) & Digital Twin**, xây dựng bằng **React + Vite + TailwindCSS**, tích hợp mô hình tương tác Isometric **Nhà máy hệ thống sản xuất tự động (Automated Manufacturing System Digital Twin)**.

## Cấu trúc chỉnh sửa nhanh

Bạn chỉ cần sửa các file dữ liệu mà không cần đụng vào giao diện:

- **Thông tin cá nhân, học vấn, liên kết**: `src/data/profile.ts`
- **Tin tức mới nhất (Recent News)**: `src/data/news.ts`
- **Công bố khoa học (Publications)**: `src/data/publications.ts`
- **Hướng nghiên cứu & Dự án**: `src/data/research.ts`
- **Trang Lab Tour — My Lab (3D Viewer)**: `src/pages/LabTourPage.tsx` (nhúng trực tiếp `https://gnowc8.github.io/lab-3d-viewer/`)
- **Bài viết / Blog / Ghi chú kỹ thuật**: Thêm file `.md` mới vào thư mục `src/content/posts/` (hỗ trợ frontmatter `title`, `date`, `summary`, `tags`).

## Chạy thử & Cập nhật lên GitHub Pages (`https://gnowc8.github.io`)

```bash
# Chạy thử local
npm run dev

# Build và tự động xuất bản lên nhánh main của GnowC8.github.io
npm run deploy
```

- Nhánh **`main`**: chứa bản build tĩnh đã biên dịch (`.nojekyll`, `index.html`, `404.html`, `assets/`) phục vụ trực tiếp cho GitHub Pages.
- Nhánh **`source-code`**: lưu trữ toàn bộ mã nguồn React + TypeScript + Vite.
