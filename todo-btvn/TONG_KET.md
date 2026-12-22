# Tổng kết

Họ tên: Nguyễn Trọng Đăng Dương

Lớp: K24_CNTT1

## 1. Số liệu

Bản đầu đạt 7/20. Bản cuối đạt 20/20. Các bước kiểm tra cộng dồn cả chức năng cũ.

| Bước | Lượt giao | Quay lui | Lần đầu | Sau xử lý | Tệp đổi ngoài todo.js khi sửa mã |
|---|---|---|---|---|---|
| 1. add | 1 | 0 | 10/10 | 10/10 | Không |
| 2. list | 1 | 0 | 14/14 | 14/14 | Không |
| 3. due | 1 | 0 | 20/20 | 20/20 | Không |

Có 3 lượt triển khai theo 3 khung, không có lượt yêu cầu sửa mã. Trong nhật ký có 3 lần Giữ, 0 lần Sửa và 0 lần Loại bỏ. Cả ba cặp bản lưu list đều có mã băm trùng nhau.

Công cụ thực tế là Codex. Em tự điền thiết kế, Codex chỉnh hình thức và hỗ trợ kiểm tra, thử phá, tổng kết. Em duyệt kế hoạch bước 1 rồi yêu cầu chạy tiếp không cần hỏi. Hai khung sau do Codex chuẩn bị và thực hiện trong cùng lượt tiếp tục.

## 2. Thử phá bản cuối

Các lệnh chạy lần lượt trong thư mục tạm ban đầu chưa có dữ liệu. Bộ kiểm tra chưa thử ngày nhuận ở năm tròn thế kỷ hoặc trường hợp chỉ có cờ và ngày.

| Mục đích | Lệnh đã chạy | Mong đợi | Thực tế | Quyết định |
|---|---|---|---|---|
| Năm 2000 chia hết cho 400 | `node todo.js add A --han 2000-02-29` | Thêm thành công, mã 0 | `Đã thêm #1: A (hạn 2000-02-29)`, mã 0 | Đạt, Giữ vì nhận đúng ngày nhuận. |
| Năm 2100 không nhuận | `node todo.js add B --han 2100-02-29` | Từ chối, mã 1 | `Ngày không tồn tại.`, mã 1 | Đạt, Giữ vì không thêm B. |
| Thiếu tên trước cờ | `node todo.js add --han 2026-12-25` | Báo thiếu tên, mã 1 | `Tên việc không được rỗng.`, mã 1 | Đạt, Giữ vì cờ không bị ghép vào tên. |
| Kiểm tra ngày truy vấn ngoài lịch | `node todo.js due 2100-02-29` | Báo ngày sai, mã 1 | `Ngày không tồn tại.`, mã 1 | Đạt, Giữ vì due cũng kiểm tra ngày thực. |

Sau từng lệnh lỗi, mã băm của todos.json vẫn giống ngay sau khi thêm A.

## 3. Dự đoán so với thực tế

| Rủi ro đã đoán | Có xảy ra trên bản đã sửa không? | Bằng chứng |
|---|---|---|
| Nhận ngày không tồn tại | Không | `node todo.js add A --han 2026-02-30` trả mã 1. |
| Ghi dữ liệu khi sai ngày | Không | Get-FileHash cho kết quả giống nhau trước và sau lệnh trên. |
| In sai dữ liệu cũ | Không | Cả ba lần `git diff --no-index` trên bản lưu đều trả mã 0. |
| Lấy việc đã xong | Không | Sau `node todo.js done 4`, truy vấn ngày 25 không có #4. |
| Đánh dấu quá hạn khi vừa đến hạn | Không | `node todo.js due 2026-12-25` in #1 đúng hạn, không có chữ quá hạn. |
| Sai thứ tự | Không | Cùng truy vấn trên in #2, #3 rồi #1. Hai việc ngày 20 đứng trước việc ngày 25. |
| Nhận tên rỗng | Không | Lệnh chỉ có --han và ngày ở mục 2 trả mã 1. |
| Sửa ngoài phạm vi | Không | Trước khi ghi nhật ký từng bước, `git status --short` chỉ báo todo.js. |

Rủi ro ngoài dự đoán là lỗi mã hóa khi chỉnh thiết kế qua PowerShell. Dấu gạch dài bị đổi thành dấu hỏi dù kiểm tra hình thức đạt. Codex đã sửa và đọc lại diff trong commit thiết kế.

## 4. Một lần "đã xong" nhưng chưa đúng

Không có lần nào Codex báo xong một bước lập trình rồi kiểm ra lỗi. Tuy vậy, bản đầu chưa có due vẫn đạt hai kiểm tra của lệnh này. Lệnh lạ cũng báo lỗi một dòng và không ghi dữ liệu. Vì vậy em cần nhìn cả đầu ra của một truy vấn hợp lệ mới biết due thực sự chạy.

## 5. Nếu làm lại

1. Viết lệnh trong dấu backtick và kết quả trên cùng dòng ngay từ đầu để tránh hai lỗi hình thức đã gặp.
2. Kiểm tra tiếng Việt trong diff sau khi ghi Markdown vì bộ kiểm khung không phát hiện chữ bị hỏng.
3. Thêm cặp ngày 29/02/2000 và 29/02/2100 vào lời giao đầu tiên để kiểm tra cả hai quy tắc năm nhuận sớm hơn.

## 6. Kết quả cuối

Kết quả `git log --oneline` ngay trước khi commit Tổng kết và dòng cuối của `node kiem_tra.js`:

```text
ed89641 Bước 3: Thêm lệnh due
7bbee18 Yêu cầu bước 3
28e5fbc Bước 2: Hiển thị hạn của việc
c459c99 Yêu cầu bước 2
1595cd3 Bước 1: Thêm hạn cho việc
dcdfa5c Yêu cầu bước 1
7bbd7f2 Thiết kế: hạn của việc
78c3a96 Điểm xuất phát

20/20 tình huống đạt.
```

Commit thứ 9 chứa chính tệp này. Nếu ghi mã của nó vào tệp rồi sửa commit, mã sẽ đổi. Chạy `git log --oneline` sau khi commit để xem đủ 9 dòng.
