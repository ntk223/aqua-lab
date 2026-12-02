# AquaLab — Hệ tuần hoàn ở cá

Trang học tập 3D bằng tiếng Việt, thiết kế ưu tiên điện thoại. Chạy hoàn toàn trong trình duyệt, không cần backend, API key hay npm dependencies.

## Tính năng

- Xoay cá 3D bằng một ngón tay, chụm hai ngón hoặc dùng nút +/− để thu/phóng.
- Chọn 7 nhãn số hoặc danh sách tên bộ phận; thông tin mở trong bảng phía dưới có hỗ trợ đóng bằng Escape và quản lý focus.
- Phát/dừng, điều chỉnh tốc độ, chọn từng chặng tuần hoàn; nút điều khiển đặt gần mô hình trên điện thoại.
- Xem da cá bình thường hoặc cửa sổ giải phẫu trong suốt; chuyển giữa 3D và 2D. Có sơ đồ 2D dự phòng khi thiếu WebGL.
- Tối ưu màn hình từ 320 px, hỗ trợ safe area, hạn chế chuyển động khi người dùng bật Reduce Motion, giảm độ phân giải và tốc độ khung hình trên màn hình nhỏ.

## Chạy trên máy

Cần Node.js 22 trở lên và Python 3 để chạy server xem trước.

```sh
npm run check
npm run build
npm run preview
```

Mở http://127.0.0.1:4173. Không mở trực tiếp file HTML vì trình duyệt cần tải JavaScript modules qua HTTP.

## GitHub Actions và Pages

Workflow `.github/workflows/deploy-pages.yml` kiểm tra và build khi có push hoặc pull request vào `main`. Push và chạy thủ công sẽ deploy lên GitHub Pages sau khi kiểm tra thành công. Pull request chỉ kiểm tra, không deploy.

Thiết lập một lần: mở Settings → Pages → Build and deployment → Source, chọn **GitHub Actions**. SSH đủ quyền push mã nguồn; việc bật Pages lần đầu cần tài khoản quản trị repo, không thể dùng `GITHUB_TOKEN` mặc định để tự cấp quyền này.

Sau đó mở Actions → Check and deploy AquaLab → Run workflow hoặc push một commit lên `main`. Không cần thêm deployment secret. Trang dự kiến ở https://ntk223.github.io/aqua-lab/ khi deployment thành công.

Mọi asset dùng đường dẫn tương đối để hoạt động đúng ở thư mục `/aqua-lab/`. Build chỉ đưa file phục vụ web vào `_site/`, không đưa lịch sử Git hay file cấu hình phát triển lên website.

## Cấu trúc

- `index.html`: nội dung và các điều khiển.
- `style.css`: giao diện ưu tiên mobile, bố cục tablet/desktop, bảng thông tin.
- `app.js`: mô hình cá, hạt máu, 2D fallback, thao tác chạm, bàn phím và các nhãn.
- `vendor/three.module.js`: Three.js 0.170.0, giấy phép MIT trong `vendor/LICENSE`.
- `scripts/check.mjs`: kiểm tra liên kết asset và hợp đồng DOM của ứng dụng.
- `scripts/build.mjs`: xuất website tĩnh vào `_site/`.

## Cơ sở sinh học

Mô tả tuần hoàn kín, đơn điển hình của cá xương. Tim có hai ngăn chính là tâm nhĩ và tâm thất. Vị trí và kích thước được giản lược; nhịp tim, tốc độ và hạt máu là minh họa, không phải mô phỏng huyết động học định lượng. Màu xanh/đỏ thể hiện lượng oxy, không phải màu máu thực.

Nguồn: [OpenStax Biology 2e, mục 40.1](https://openstax.org/books/biology-2e/pages/40-1-overview-of-the-circulatory-system), [Georgia Tech — Animal Circulatory Systems](https://organismalbio.biosci.gatech.edu/nutrition-transport-and-homeostasis/animal-circulatory-systems/).

Font Be Vietnam Pro được tải từ Google Fonts; khi ngoại tuyến trang dùng font hệ thống.
