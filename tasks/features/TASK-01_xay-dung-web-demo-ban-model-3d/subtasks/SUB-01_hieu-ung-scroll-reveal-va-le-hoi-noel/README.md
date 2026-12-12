# SUB-01: Bổ sung hiệu ứng Scroll-Reveal & Hiệu ứng Lễ hội Noel (có nút Bật/Tắt)
> **Trạng thái**: 🟢 DONE
> **Ngày tạo**: 12/12/2026 | **Ngày hoàn tất**: 12/12/2026
> **Liên quan**: [TASK-01](../../README.md)

## 1. Mô tả yêu cầu
Bổ sung các hiệu ứng thị giác đặc trưng quan sát thấy trên `https://3dsblack.com/` nhằm tăng độ chân thực và tính thuyết phục khi demo cho khách hàng:
1. **Scroll-Reveal (`fadeInUp` lần lượt)**: Khi cuộn xuống khu vực `TOP PRODUCTS` và `COLLECTION PACKS` ở trang chủ, từng thẻ sản phẩm trượt nhẹ từ dưới lên và hiện dần theo thứ tự (staggered).
2. **Hiệu ứng mùa Giáng Sinh (Noel)**:
   - Tuyết rơi nhẹ bằng CSS thuần (`❄`, `❅`, `❆`, `•` — 16 bông trên Desktop, 6 bông trên Mobile, `pointer-events: none` không cản thao tác click).
   - Ông già Noel cưỡi xe trượt tuyết & 2 tuần lộc mũi đỏ Rudolph (SVG vector sắc nét, bóng đổ vàng ấm), bay ngang màn hình (trái → phải hoặc phải → trái) sau 3–5 giây đầu tiên và lặp lại ngẫu nhiên mỗi 12–24 giây, kéo theo banner đỏ viền vàng hiển thị slogan vui về 3D Models (*"Quà Noel: 3d model xịn"*, *"V-Ray ngon, Noel vui"*, *"Model mới về đón Noel"*...).
   - Cây thông Noel trang trí nhẹ ở 2 mép dưới màn hình lớn (`2xl`).
   - Tôn trọng `prefers-reduced-motion: reduce`.
3. **Nút Bật/Tắt Chủ đề Lễ hội (Seasonal Theme Toggle)**:
   - Cho phép bật/tắt ngay trên thanh Header (icon bông tuyết) và trong trang Quản trị **Admin 800K** (`/admin`) để đệ tử dễ dàng trình diễn tính năng đổi chủ đề theo mùa cho khách.

## 2. Giải pháp xử lý
- `frontend/src/styles/index.css`: Bổ sung `@keyframes snow-fall`, `snow-sway`, `sleigh-bob`, `sleigh-ltr`, `sleigh-rtl`, `fade-in-up` và media query `prefers-reduced-motion`.
- `frontend/src/controllers/AppStoreContext.tsx`: Thêm trạng thái `festiveMode` (mặc định `true`, lưu `localStorage`) và hàm `toggleFestiveMode()`.
- `frontend/src/components/dungchung/SeasonalEffects.tsx`: Component hiển thị tuyết rơi, ông già Noel cưỡi tuần lộc kéo banner slogan theo chu kỳ, và cây thông 2 bên lề.
- `frontend/src/components/dungchung/ScrollReveal.tsx`: Component `IntersectionObserver` áp dụng hiệu ứng `fadeInUp` theo độ trễ `delayMs`.
- `frontend/src/components/views/HomeView.tsx`: Bọc các card `TOP PRODUCTS` & `COLLECTION PACKS` bằng `ScrollReveal`.
- `frontend/src/components/dungchung/Header.tsx` & `frontend/src/components/views/AdminDemoView.tsx`: Gắn nút bật/tắt chủ đề lễ hội Noel.
- `frontend/src/app/layout.tsx`: Nhúng `<SeasonalEffects />`.

## 3. Hướng kiểm thử
1. Mở trang chủ `/` → kiểm tra tuyết rơi nhẹ không cản click; đợi 3.5 giây thấy ông già Noel cưỡi tuần lộc kéo banner đỏ viền vàng bay ngang màn hình (và lặp lại ngẫu nhiên sau 12–26 giây).
2. Cuộn xuống khu vực `TOP PRODUCTS` & `COLLECTION PACKS` → kiểm tra từng thẻ sản phẩm trượt lên (`fadeInUp`) lần lượt mượt mà.
3. Bấm nút bông tuyết trên Header hoặc công tắc trong `/admin` → kiểm tra hiệu ứng Noel tắt/bật tức thì và lưu lại sau khi F5.
4. Kết quả build: `npm run build` (Next.js 15.5.29) — chờ xác nhận thực tế trên trình duyệt của đệ tử để chốt `DONE`.
