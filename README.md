# Nguyên lý hệ điều hành – Mô phỏng lập lịch CPU SRTF (đề tài #14)

Giảng viên: Thạc sĩ Phan Trung Kiên

## Cấu trúc
- Web (React + Vite), 2 trang: **Giới thiệu** (thành viên + kiến thức SRTF) và **Bài tập nhóm** (mô phỏng).
- `csharp/SrtfConsole/`: bản thuật toán SRTF viết bằng **C#** (Console), xem `csharp/README.md`.

## Việc cần làm: điền thông tin nhóm
Sửa `src/members.js`: họ tên, mã sinh viên, chức danh, đóng góp.
Ảnh: chép file ảnh vào `public/members/` rồi ghi tên file vào trường `photo` (ví dụ `'tuyen.jpg'`).

## Chạy web
```
npm install
npm run dev      # http://localhost:5173/
npm test
npm run build && npm run preview
```

## Deploy GitHub Pages
`REPO_NAME` trong `vite.config.js` phải khớp tên repo (hiện là `srtf-cpu-simulator`).
Mỗi lần push lên `main`, workflow tự test, build và deploy.

## Quy ước thuật toán
Chọn remaining nhỏ nhất; hòa: arrival nhỏ hơn, rồi thứ tự nhập. Tiến trình đến sau có remaining bằng nhau không ngắt.
TAT = CT − AT; WT = TAT − BT; RT = lần chạy đầu − AT.
