# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Dự án này là gì

Một trang web tĩnh, một trang duy nhất, là sổ tay mẹo dùng Claude Code bằng tiếng Việt ("Claude Code Handbook · Sổ tay thực hành"). Dự án không có bước build, không có package manager, không dùng framework và không có test suite: chỉ có HTML + CSS + JavaScript thuần, nạp bằng các thẻ `<script defer>` thông thường. Toàn bộ chữ trên giao diện và nội dung bài học đều bằng tiếng Việt (`<html lang="vi">`); nội dung mới cũng viết bằng tiếng Việt.

## Lệnh thường dùng

- Chạy trang: mở trực tiếp `index.html` trong trình duyệt, hoặc phục vụ thư mục bằng bất kỳ static file server nào (trang không tải gì lúc chạy và không dùng ES module).
- Kiểm tra cú pháp (`node --check` chỉ nhận một file mỗi lần gọi):
  - `node --check app.js`
  - `node --check lessons.js`
- Kiểm tra nhanh dữ liệu bài học (số bài và id không trùng):
  `node -e "global.window={};require('./lessons.js');const L=window.HANDBOOK_LESSONS;console.log(L.length,new Set(L.map(l=>l.id)).size)"`

## Kiến trúc

Thứ tự script trong `index.html` là quan trọng: `assets/scrollcraft.js` → `lessons.js` → `app.js`.

**`lessons.js`** chứa toàn bộ nội dung trong `window.HANDBOOK_LESSONS`. Mọi bài học có cùng các field: `id`, `category`, `level`, `title`, `summary`, `intro`, `benefit`, `when[]`, `steps[]`, `examples[{label, code}]`, `tips[]`, `sources[{label, url}]`.
- Trình đọc hiển thị theo thứ tự: `intro` (đây là gì) → khung `benefit` (lợi ích) → `when` với tiêu đề "Khi nào nên dùng" → `steps` với tiêu đề "Cách thực hiện" → ví dụ → `tips` với tiêu đề "Kinh nghiệm thực tế" → nguồn tham khảo. Trong `when`, viết một gạch đầu dòng nói khi nào *không* nên dùng kỹ thuật đó.
- `when` và `tips` được render qua hàm `notes()` trong `app.js` và bị bỏ qua nếu rỗng, nhưng hiện mọi bài đều có cả hai.
- `category` phải là một trong các key của `categories` trong `app.js` (`basics | workflows | context | advanced`). CSS cũng style theo `.lesson-card.<category>` và `.topic.<category>`.
- `level` phải đúng chính xác `Cơ bản`, `Trung cấp` hoặc `Nâng cao`, vì bộ lọc cấp độ so sánh với chữ trong các `<option>` ở `index.html`.
- Thứ tự trong mảng chính là thứ tự đọc: link "Bài trước / Bài tiếp theo" trong trình đọc đi theo thứ tự này.
- Nhãn nguồn viết theo dạng `Nhà xuất bản · Tiêu đề`. Hộp thoại nguồn tham khảo chỉ hiện phần chữ sau dấu ` · ` cuối cùng.

**`app.js`** render mọi thứ vào khung tĩnh có sẵn trong `index.html`:
- **Hash router.** `#thu-vien` là thư viện, `#da-luu` là danh sách đã lưu, `#nguon` là `<dialog>` nguồn tham khảo, và `#bai/<id>` mở bài học trong `<dialog>` trình đọc. `route()` là hàm duy nhất đồng bộ dialog, trạng thái menu điều hướng và danh sách bài với `location.hash`. `navigate()` gọi pushState hoặc replaceState; các mục lịch sử của modal được gắn `{handbookModal:true}`, nên khi đóng modal sẽ gọi `history.back()` thay vì thêm mục lịch sử mới.
- **Một listener `click` duy nhất, gắn ủy quyền trên `document`.** Listener này chuyển mọi `a[href^="#"]` thành lời gọi `navigate()` (trừ khi bấm kèm phím bổ trợ), nên link nội trang mới tự có routing. Các nút được phân luồng theo data attribute (`data-save`, `data-search`, `data-category`, `data-example`, `.close-dialog`) hoặc theo `id` trong khối `switch`. Gắn control mới vào listener này thay vì thêm listener riêng.
- **Icon.** Các placeholder `<i data-icon="name">` trong HTML được thay bằng SVG inline lấy từ map `paths` khi khởi động. Trong template JS thì gọi `icon(name)`. Muốn thêm icon, thêm path của nó vào `paths`.
- **Tìm kiếm.** `normalize()` giúp so khớp không phân biệt hoa thường và dấu (chuẩn hóa NFD rồi bỏ dấu, `đ`→`d`). Chỉ mục cho từng bài được tạo một lần từ các field chữ, code ví dụ và nhãn nguồn; mọi từ trong truy vấn đều phải khớp. Bộ lọc thư viện và bảng tìm nhanh Ctrl/⌘ K dùng chung chỉ mục này.
- **Bài đã lưu** nằm trong `localStorage` với key `claude-handbook:saved:v1`. Mọi lần đọc/ghi đều bọc trong try/catch, và các tab đồng bộ với nhau qua sự kiện `storage`. Nếu đổi cấu trúc dữ liệu lưu, hãy tăng số phiên bản trong key.
- **Escape.** Mọi chuỗi nội dung bài học đều đi qua `esc()` trước khi đưa vào `innerHTML`. Giữ nguyên quy tắc này.

**Khi thêm, đổi tên hoặc xóa bài học, kiểm tra thêm các chỗ sau trong `app.js`:**
- `artwork()`: map `options` đặt nhãn ảnh minh họa trên thẻ theo id bài (nếu không có thì hiện tên chủ đề), và map `middle` chọn icon cho thẻ thuộc nhóm workflows.
- `heroCommands` (dải lệnh ở phần hero) và nút `start-reading` (`#bai/claude-md`) trỏ tới id bài học.
- `sourceGroups`: hộp thoại nguồn tham khảo chỉ liệt kê URL có hostname trùng chính xác với một trong các host ở đây. Nguồn thuộc domain mới vẫn hiện trong bài học nhưng sẽ không có trong hộp thoại cho tới khi bạn thêm nhóm tương ứng.
- Con số `45 bài` trong `index.html` chỉ là placeholder, sẽ bị `renderShelf()` ghi đè.

**Style và runtime đóng gói sẵn:**
- `style.css` viết theo kiểu mỗi rule nằm gọn trên một dòng. Design token đặt trên `:root` (`--paper`, `--ink`, `--muted`, `--line`, `--rust`, các font stack). Breakpoint responsive ở 980, 750 và 590px, và một khối `prefers-reduced-motion` tắt chuyển động.
- Font (DM Sans, DM Serif Text) và hình ảnh được lưu sẵn trong `assets/`. Trang không gửi request ra ngoài, trừ các link nguồn tham khảo người dùng bấm vào.
- `assets/scrollcraft.js` và `assets/scrollcraft.css` là runtime hiệu ứng cuộn được đóng gói sẵn (vendored). Nó điều khiển các attribute `data-sc-act` và `data-sc-parallax` ở phần hero, và được mount ở cuối `app.js` bằng `window.ScrollCraft?.mount(document)`. Đổi giao diện của nó qua các token `--sc-*` khai báo trong `style.css` và style markup của riêng bạn; không sửa các file vendored. `.gitignore` loại trừ mọi thứ có tên đúng là `scrollcraft`; trang chỉ nạp các bản trong `assets/`.
