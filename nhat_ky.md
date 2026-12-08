# Nhật ký giao việc: màn hình việc theo trạng thái

## Bối cảnh thực tế

Thực hiện bằng Codex theo một yêu cầu chung của người dùng, không dùng Claude Code. Các số 1–3 bên dưới là các chặng thực hiện A–C tuần tự trong cùng phiên, không phải ba lượt người dùng gửi riêng. Không có bước người dùng duyệt diff giữa các chặng; Codex tự đọc diff và chạy lệnh theo quyền đã giao. Vì vậy quy trình này chưa đáp ứng yêu cầu sử dụng Claude Code và giao từng lượt của đề. Phần D là AI-0, để người học tự viết và tự ghi nhật ký; chưa thực hiện và không ghi nhận hoàn thành.

Ban đầu chạy npm test trong starter/todo-sprint: tests 14, pass 4, fail 10. Commit toàn bộ tệp phát với tiêu đề first commit. Không cài gói. Lần gọi npm test nhầm thư mục SS2 trước đó báo ENOENT; đã chạy lại đúng thư mục để lấy số liệu.

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | 59374ea | Codex tự động (Auto), không phải Claude Code | src/filters.js | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thay thân filterByStatus; 3 test A qua. node -e kiểm ' Done ' ra T3, status thiếu/null/số/lạ trả mảng mới, done chỉ nhận true; đầu vào đóng băng vẫn chạy. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

Ghi chú: dưới đây là trích nguyên văn từng phần trong yêu cầu chung người dùng đã gửi, không phải các tin nhắn giao riêng.

### Lượt 1

Phần A. Lọc việc theo trạng thái
Mức AI: AI-2. Tệp được sửa: src/filters.js.
Hàm filterByStatus(tasks, status) trả các việc theo status: 'all' là mọi việc, 'active' là việc chưa xong, 'done' là việc đã xong.
status bỏ khoảng trắng hai đầu, không phân biệt chữ hoa chữ thường (' Done ' như 'done'). Giá trị khác ba giá trị trên, kể cả không truyền, null, số, thì lấy mọi việc, không báo lỗi.
Luôn trả một mảng mới, giữ thứ tự của danh sách.

Quy ước chung của cả bốn phần. Một việc đã xong khi và chỉ khi done === true; mọi giá trị khác (false, không có trường done, chuỗi 'false', số 1) là chưa xong. Không hàm nào được đổi danh sách hay việc truyền vào.
