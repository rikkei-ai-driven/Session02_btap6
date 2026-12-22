# Thiết kế: thêm "hạn của việc" cho app Todo

Họ tên: Nguyễn Trọng Đăng Dương

Lớp: K24_CNTT1

## 1. Khung tổng cho cả tính năng

```text
Mục tiêu:
Thêm tính năng quản lý hạn của việc cho ứng dụng Todo,
giúp người dùng thêm việc có hạn, xem hạn và tìm những
việc chưa hoàn thành đã đến hạn hoặc quá hạn.

Bối cảnh:
Ứng dụng Todo hiện có các lệnh add, list và done.
Dữ liệu cũ chưa có thông tin về hạn của việc.
Cần bổ sung tính năng theo HOP_DONG_V2.md nhưng vẫn
đảm bảo các chức năng cũ hoạt động bình thường.

Ràng buộc:
- Chỉ sửa mã nguồn trong tệp todo.js.
- Không sửa hợp đồng và bộ kiểm tra.
- Không thêm thư viện hoặc tệp mã nguồn không cần thiết.
- Giữ nguyên hành vi của các lệnh cũ.
- Tương thích với dữ liệu cũ chưa có hạn.
- Không thay đổi dữ liệu khi người dùng nhập ngày sai.

Tiêu chí hoàn thành:
- `node todo.js add "Nộp bài"` — Thêm việc không có hạn, hoạt động giống bản cũ.
- `node todo.js add "Làm báo cáo" --han 2026-12-25` — Thêm thành công việc có hạn ngày 2026-12-25.
- `node todo.js add "Ôn tập" --han 2026-02-30` — Báo lỗi vì ngày không tồn tại, dữ liệu giữ nguyên.
- `node todo.js add "Ôn tập" --han 25-12-2026` — Báo lỗi vì sai định dạng ngày, dữ liệu giữ nguyên.
- `node todo.js list` — Việc có hạn hiện thêm (hạn 2026-12-25), việc không có hạn vẫn hiển thị như trước.
- `node todo.js list` (khi sử dụng dữ liệu cũ) — Kết quả hiển thị giống hoàn toàn bản trước khi sửa.
- `node todo.js due 2026-12-25` — Chỉ in việc chưa xong có hạn đến hoặc trước ngày 2026-12-25, sắp xếp theo hạn và đánh dấu quá hạn.
- `node todo.js due` — Sử dụng ngày hôm nay làm ngày truy vấn.
- `node todo.js due 2026-02-30` — Báo lỗi vì ngày truy vấn không hợp lệ.
```

`node kiem_tra.js` — Đạt đủ 20/20 tình huống kiểm tra.

## 2. Chia thành ba bước

| Bước | Việc làm | Lệnh kiểm (nêu kết quả mong đợi) | Vì sao đặt ở thứ tự này |
|---|---|---|---|
| 1 | Bổ sung tham số `--han` cho lệnh `add`, kiểm tra ngày hợp lệ và lưu hạn vào dữ liệu. | `node kiem_tra.js 1`: đạt các tình huống của bước 1. Chạy `node todo.js add "Nộp bài" --han 2026-12-25`: thêm thành công việc có hạn. | Cần có dữ liệu hạn trước khi thực hiện chức năng hiển thị và truy vấn. |
| 2 | Cập nhật lệnh `list` để hiển thị hạn của việc, giữ nguyên cách hiển thị việc không có hạn. | `node kiem_tra.js 2`: đạt các tình huống của bước 2. Chạy `node todo.js list`: việc có hạn hiện thêm `(hạn 2026-12-25)`. | Sau khi bước 1 lưu được hạn, bước 2 giúp người dùng nhìn thấy hạn và kiểm tra khả năng tương thích dữ liệu cũ. |
| 3 | Thêm lệnh `due`, xử lý ngày truy vấn, lọc việc chưa xong, sắp xếp và đánh dấu quá hạn. | `node kiem_tra.js 3`: đạt các tình huống của bước 3. Chạy `node todo.js due 2026-12-25`: chỉ hiển thị các việc chưa xong có hạn đến hoặc trước ngày truy vấn. | Chức năng này cần dữ liệu hạn từ bước 1 và được thực hiện cuối vì có nhiều điều kiện xử lý hơn. |

## 3. Cách giao cho Antigravity cho từng bước

| Bước | Chế độ | Mức hỏi trước | Lý do |
|---|---|---|---|
| 1 | Planning | Xin duyệt từng lệnh và từng thay đổi tệp | Bước này liên quan đến kiểm tra ngày và lưu dữ liệu. Nếu xử lý sai có thể làm thay đổi dữ liệu không đúng yêu cầu. |
| 2 | Fast | Xin duyệt từng thay đổi tệp | Bước này có phạm vi nhỏ, chủ yếu thay đổi cách hiển thị nên không cần lập kế hoạch phức tạp. Tuy nhiên vẫn cần đọc diff để bảo đảm không ảnh hưởng dữ liệu cũ. |
| 3 | Planning | Xin duyệt từng lệnh và từng thay đổi tệp | Bước này có nhiều điều kiện lọc, so sánh ngày, sắp xếp và đánh dấu quá hạn nên dễ xảy ra lỗi logic. |

## 4. Rủi ro đoán trước

| Chỗ dễ sai | Vì sao tôi đoán vậy | Cách phát hiện (lệnh và kết quả) |
|---|---|---|
| Chấp nhận ngày không tồn tại | Agent có thể chỉ kiểm tra định dạng YYYY-MM-DD mà không kiểm tra ngày có tồn tại hay không. | Chạy `node todo.js add "Ôn tập" --han 2026-02-30`. Mong đợi báo lỗi và không thêm việc. |
| Thay đổi dữ liệu khi nhập ngày sai | Agent có thể lưu dữ liệu trước khi kiểm tra ngày hợp lệ. | So sánh nội dung tệp dữ liệu trước và sau khi chạy lệnh `add` với ngày sai. Hai bản phải giống nhau. |
| Làm thay đổi cách hiển thị dữ liệu cũ | Dữ liệu cũ không có thuộc tính hạn nên có thể xuất hiện giá trị undefined hoặc nội dung thừa. | Chạy `node todo.js list` với dữ liệu cũ trước và sau khi sửa. Hai kết quả phải giống nhau. |
| Lệnh due lấy cả việc đã hoàn thành | Agent có thể chỉ kiểm tra hạn mà quên kiểm tra trạng thái hoàn thành. | Đánh dấu một việc có hạn là đã xong rồi chạy `node todo.js due 2026-12-25`. Việc đã xong không được xuất hiện. |
| Đánh dấu sai việc đến hạn hôm nay | Agent có thể sử dụng điều kiện nhỏ hơn hoặc bằng khi xác định việc quá hạn. | Thêm việc có hạn 2026-12-25 rồi chạy `node todo.js due 2026-12-25`. Việc phải xuất hiện nhưng không bị đánh dấu quá hạn. |
| Sắp xếp sai thứ tự hạn | Agent có thể giữ nguyên thứ tự thêm việc thay vì sắp xếp theo ngày. | Thêm việc có hạn 2026-12-25 trước việc có hạn 2026-12-20. Chạy `node todo.js due 2026-12-25`. Việc ngày 2026-12-20 phải xuất hiện trước. |
| Chấp nhận tên việc rỗng | Agent có thể xử lý tham số `--han` nhưng quên kiểm tra tên việc. | Chạy `node todo.js add --han 2026-12-25`. Mong đợi báo lỗi và không thêm việc. |
| Sửa tệp ngoài phạm vi | Agent có thể tự thêm README, tệp hỗ trợ hoặc sửa bộ kiểm tra. | Chạy `git status --short` và `git diff --stat` ngay sau khi agent sửa. Chỉ được có thay đổi mã nguồn trong `todo.js`. |