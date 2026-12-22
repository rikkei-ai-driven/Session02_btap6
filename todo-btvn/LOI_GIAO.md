# Lời giao cho từng bước

Họ tên: Nguyễn Trọng Đăng Dương

Lớp: K24_CNTT1

Mỗi bước một khung bốn phần, nhỏ hơn khung tổng ở `THIET_KE.md`. Khung bước sau phải nói rõ bước trước đã xong những gì (đó là phần Bối cảnh của nó). Tiêu chí mỗi bước 3 đến 6 gạch. Commit khung của bước **trước khi giao** (`Yêu cầu bước K`); đã commit thì không sửa khối `text` đó nữa, câu sửa gửi thêm cho agent thì ghi vào nhật ký.

## Bước 1

```text
Mục tiêu: Cho phép thêm hạn bằng --han YYYY-MM-DD ở cuối lệnh add.
Bối cảnh: Todo chạy bằng Node.js 22, có add, list và done. Hiện add ghép mọi tham số thành tên việc và lưu vào todos.json.
Ràng buộc: Chỉ sửa todo.js, dùng mô-đun có sẵn. Giữ dữ liệu và hành vi cũ, chưa sửa list hoặc thêm lệnh due. Mỗi lỗi phải in một dòng lý do, thoát mã 1 và giữ nguyên dữ liệu.
Tiêu chí hoàn thành:
- Với danh sách trống, `node todo.js add Làm báo cáo --han 2026-12-25` in "Đã thêm #1: Làm báo cáo (hạn 2026-12-25)" và lưu due là chuỗi "2026-12-25".
- Tiếp theo, `node todo.js add Nộp bài` in "Đã thêm #2: Nộp bài" và việc này không có trường due.
- `node todo.js add A --han 25-12-2026` báo sai định dạng ngày.
- `node todo.js add A --han 2026-02-30` báo ngày không tồn tại.
- `node todo.js add A --han` báo thiếu ngày.
- `node todo.js add --han 2026-12-25` báo tên việc rỗng.
```

## Bước 2

```text
Mục tiêu: Hiện hạn trong list cho cả việc đã xong và chưa xong.
Bối cảnh: Bước 1 đã lưu due khi add có --han. Dữ liệu cũ không có trường này.
Ràng buộc: Chỉ sửa todo.js, giữ dữ liệu cũ và hành vi các lệnh cũ. Không thêm thư viện, không ghi dữ liệu khi list, chưa thêm lệnh due.
Tiêu chí hoàn thành:
- Sau khi thêm A có hạn 2026-12-25 vào danh sách trống, `node todo.js list` in "#1 [ ] A (hạn 2026-12-25)".
- Sau khi đánh dấu xong, `node todo.js list` in "#1 [x] A (hạn 2026-12-25)".
- Thêm B không hạn rồi chạy `node todo.js list`, dòng thứ hai là "#2 [ ] B".
- Với mẫu cũ, `node todo.js list` in đúng ba dòng theo thứ tự số việc như bản lưu.
```

## Bước 3

```text
Mục tiêu: Thêm lệnh due [ngày] để xem việc chưa xong đã đến hạn.
Bối cảnh: Bước 1 đã kiểm tra ngày và lưu due. Bước 2 đã hiển thị hạn trong list và giữ nguyên cách in dữ liệu cũ.
Ràng buộc: Chỉ sửa todo.js, giữ nguyên các lệnh và dữ liệu cũ, không cài gói ngoài. Lệnh due chỉ đọc.
Tiêu chí hoàn thành:
- `node todo.js due 2026-12-25` chỉ in việc chưa xong có hạn đến hết ngày 25, xếp tăng theo hạn rồi theo số việc.
- `node todo.js due 2026-12-25` chỉ thêm ", quá hạn" trước dấu đóng ngoặc cho hạn trước ngày 25.
- `node todo.js due` dùng ngày hôm nay theo giờ máy.
- Khi không có việc phù hợp, `node todo.js due 2026-01-01` in "Không có việc đến hạn." và thoát mã 0.
- `node todo.js due 2026-02-30` và `node todo.js due abc` đều báo một dòng lý do, thoát mã 1.
- Sau `node todo.js due 2026-12-25`, nội dung todos.json không thay đổi.
```
