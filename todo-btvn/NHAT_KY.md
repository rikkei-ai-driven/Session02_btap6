# Nhật ký Bài tổng hợp: hạn của việc

- Họ tên: Nguyễn Trọng Đăng Dương
- Lớp: K24_CNTT1
- Ngày làm: 22/12/2026

Mỗi bước điền một khối. Cột "Quyết định" chỉ ghi Giữ, Sửa hoặc Loại bỏ. Nếu không thấy chỗ hỏng, ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.

## Bước 1: add có hạn

- Commit trước khi sửa: `dcdfa5c`. Bản lưu mã nguồn ở `../todo_truoc_b1.js`.
- Dùng Codex thay cho Antigravity. Đã duyệt kế hoạch trước khi sửa, chạy các lệnh kiểm tra theo nhóm, chưa duyệt từng lệnh riêng.
- Các lệnh add dưới đây chạy trên bản sao todo.js trong thư mục tạm, ban đầu chưa có dữ liệu.

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 1` | 10/10 đạt, 0 hỏng. |
| Diff | `git status --short`, `git diff --stat`, `git diff -- todo.js` | Trước khi ghi nhật ký, chỉ todo.js thay đổi (+21, -2). Hàm kiểm tra ngày được gọi trước khi lưu. Không thấy mã thừa hay thay đổi ở list, done. |
| Chạy thật | `node todo.js add Làm báo cáo --han 2026-12-25` | `Đã thêm #1: Làm báo cáo (hạn 2026-12-25)` (mã 0). Có lưu due. |
| Chạy thật | `node todo.js add Nộp bài` | `Đã thêm #2: Nộp bài` (mã 0). Việc này không có trường due. |
| Chạy thật | `node todo.js add A --han 2028-02-29` | `Đã thêm #3: A (hạn 2028-02-29)` (mã 0). |
| Chạy thật | `node todo.js add A --han 2026-02-30` | `Ngày không tồn tại.` (mã 1). Mã băm todos.json không đổi. |
| Chạy thật | `node todo.js add --han 2026-12-25` | `Tên việc không được rỗng.` (mã 1). Mã băm todos.json không đổi. |
| Bản lưu | `git diff --no-index ../ban_luu_b1.txt ../ban_sau_b1.txt` | Mã 0, cả ba dòng của `node todo.js list` trên dữ liệu cũ giống nhau. |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Không thấy chỗ hỏng | Giữ | Lưu đúng hạn, từ chối ngày sai và tên rỗng mà không đổi dữ liệu. Cả 10 tình huống đều đạt. |

Số lượt gửi cho agent: 1 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: 10/10 | Sau khi xử lý: 10/10 (không cần sửa)

## Bước 2: list hiện hạn

- Commit trước khi sửa: `c459c99`. Bản lưu ở `../todo_truoc_b2.js`.
- Dùng Codex theo kế hoạch ngắn, tự chạy và kiểm tra theo yêu cầu mới, không xin duyệt riêng. Các lệnh thử chạy trên bản sao trong thư mục tạm.

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 2` | 14/14 đạt, 0 hỏng. |
| Diff | `git status --short`, `git diff --stat`, `git diff -- todo.js` | Chỉ todo.js trước khi ghi nhật ký. +6, -1. Hàm formatTask chỉ thay cách in, không đổi thứ tự hay ghi dữ liệu. Không thấy mã thừa. |
| Chạy thật | `node todo.js add A --han 2026-12-25` | `Đã thêm #1: A (hạn 2026-12-25)` |
| Chạy thật | `node todo.js list` | `#1 [ ] A (hạn 2026-12-25)` (mã 0) |
| Chạy thật | `node todo.js done 1` | `Đã xong #1: A` |
| Chạy thật | `node todo.js add B` | `Đã thêm #2: B` |
| Chạy thật | `node todo.js list` | `#1 [x] A (hạn 2026-12-25)`<br>`#2 [ ] B` (mã 0) |
| Bản lưu | `git diff --no-index ../ban_luu_b2.txt ../ban_sau_b2.txt` | Mã 0. Ba dòng list trên mẫu cũ giống nhau. |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Không thấy chỗ hỏng | Giữ | Việc đã xong vẫn hiện hạn, việc không hạn in như cũ. |

Số lượt gửi cho agent: 1 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: 14/14 | Sau khi xử lý: 14/14 (không cần sửa)

## Bước 3: lệnh due

- Commit trước khi sửa: `7bbee18`. Bản lưu ở `../todo_truoc_b3.js`.
- Dùng Codex theo kế hoạch ngắn, tự chạy và kiểm tra theo yêu cầu mới, không xin duyệt riêng. Các lệnh thử chạy trên bản sao trong thư mục tạm.

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 3` | 20/20 đạt, 0 hỏng. |
| Diff | `git status --short`, `git diff --stat`, `git diff -- todo.js` | Chỉ todo.js trước khi ghi nhật ký. +26, -5. Thêm today, due, cập nhật chú thích và dùng lại formatTask. Không có lệnh ghi trong due hay mã thừa. |
| Chuẩn bị | `node todo.js add A --han 2026-12-25`<br>`node todo.js add B --han 2026-12-20`<br>`node todo.js add C --han 2026-12-20`<br>`node todo.js add D --han 2026-12-18`<br>`node todo.js done 4` | `Đã thêm #1: A (hạn 2026-12-25)`<br>`Đã thêm #2: B (hạn 2026-12-20)`<br>`Đã thêm #3: C (hạn 2026-12-20)`<br>`Đã thêm #4: D (hạn 2026-12-18)`<br>`Đã xong #4: D` |
| Chạy thật | `node todo.js due 2026-12-25` | `#2 [ ] B (hạn 2026-12-20, quá hạn)`<br>`#3 [ ] C (hạn 2026-12-20, quá hạn)`<br>`#1 [ ] A (hạn 2026-12-25)` (mã 0) |
| Chạy thật | `node todo.js due 2026-01-01` | `Không có việc đến hạn.` (mã 0) |
| Chạy thật | `node todo.js due 2026-02-30` | `Ngày không tồn tại.` (mã 1). Mã băm todos.json sau cả ba lệnh giống ban đầu. |
| Bản lưu | `git diff --no-index ../ban_luu_b3.txt ../ban_sau_b3.txt` | Mã 0. Ba dòng list trên mẫu cũ giống nhau. |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Không thấy chỗ hỏng | Giữ | Thứ tự là #2, #3, #1. Chỉ #2 và #3 quá hạn. Việc #4 đã xong nên bị loại. |

Số lượt gửi cho agent: 1 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: 20/20 | Sau khi xử lý: 20/20 (không cần sửa)
