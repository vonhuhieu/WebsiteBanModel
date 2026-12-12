# TASK-01: Xây dựng Web Demo bán Model 3D (tham khảo 3dsblack.com)
> **Trạng thái**: 🟢 DONE
> **Ngày tạo**: 12/12/2026 | **Ngày hoàn tất**: 12/12/2026
> **Liên quan**: Yêu cầu chào hàng (demo nhận job) kho 800,000+ 3D models, tham khảo giao diện & tính năng từ `https://3dsblack.com/`

## 1. Mô tả yêu cầu

### Mục tiêu
Xây dựng một **website demo bán 3D Models hoàn chỉnh, giàu tính tương tác, thẩm mỹ sang trọng chuẩn kiến trúc** lấy cảm hứng trực tiếp từ **3dsblack.com**, tối ưu để thuyết phục khách hàng đang sở hữu kho nguồn **hơn 800,000+ models 3D** chốt dự án.

### Kết quả khảo sát thực tế từ `3dsblack.com`
- **Phong cách thiết kế**: Dark Mode kiến trúc cao cấp (`#262626` nền chính, `#16171A` / `#141414` panel tối, `#F5B301` vàng ánh kim nhấn giá & bộ lọc active, `#7FD1C2` xanh mint cho AI Search, `#C82333` đỏ cho nút Google Login). Font hình học `Josefin Sans` kết hợp font tiếng Việt sắc nét (`Be Vietnam Pro`).
- **Bố cục đặc trưng**:
  - **Header**: Logo nằm giữa, thanh tìm kiếm + nút **AI Search** bên trái, menu đối xứng 2 bên (`COLLECTION PACK`, `3D MODELS` có badge `-33%`, `3D SOFTWARE`, `IN DESIGN`), bên phải là nút Đăng nhập Google / Giỏ hàng.
  - **Trang chủ (`/`)**: Hero slider toàn màn hình ảnh nội thất cao cấp, lưới `TOP PRODUCTS` 4 cột vuông `1:1`, nút `SHOP NOW`, khu vực giới thiệu Collection Packs và quy mô kho **800,000+ models**.
  - **Kho 3D Models (`/3dmodels`)**: Bố cục **3 cột**:
    1. **Sidebar trái**: 14 danh mục lớn + danh mục con kèm số lượng thực tế, bộ lọc **16 màu sắc**, **Phong cách** (`Classic`, `Modern`, `Ethnic`, `Minimalist`), **Hình khối (Form)**, **Vật liệu (Materials)**, bổ sung thêm bộ lọc **Render Engine** (`Corona`, `V-Ray`, `Blender`) và **Nền tảng** (`3dsMax`, `SketchUp`, `OBJ/FBX`).
    2. **Khu vực trung tâm**: Thanh lọc nhanh (`Tất cả`, `Sản phẩm thực tế`, `AI Search`), tổng số model (`800,000+ models`), sắp xếp (`Mặc định`, `Mới nhất`, `Nhiều lượt mua`, `Nhiều lượt xem`, `Giá tăng/giảm`), lưới 5 cột card vuông `1:1` có watermark, badge Corona/V-Ray, `NEW`, `Thực tế`, nút hover thêm giỏ / yêu thích / xem nhanh.
    3. **Sidebar phải (`RECENTLY PURCHASED`)**: Danh sách các model vừa được khách hàng khác mua (tạo hiệu ứng tin cậy).
  - **Trang chi tiết Model (`/3dmodels/:slug`)**: Breadcrumb, ảnh render lớn `1:1` (hỗ trợ xem nhiều góc + zoom), giá VNĐ màu vàng, nút Mua ngay / Thêm giỏ hàng / Yêu thích, bảng **Thông số kỹ thuật** (`ID`, `Platform`, `Render`, `Size`, `Date`, `Style`, `Form`, `Material`, `Color`, `Tags`), mô tả chi tiết kích thước/đơn vị, và lưới **Models tương tự**.
  - **Collection Packs (`/packs`)**: Banner giới thiệu gói bộ sưu tập + lưới thẻ dọc kiểu poster sang trọng với giá ưu đãi VNĐ (500,000 – 700,000 VNĐ).
  - **3D Software / Full Scenes (`/scenes`)** & **Interior Design (`/interior`)**: Không gian trưng bày trọn bộ Scene 3D & thiết kế nội thất thực tế.
  - **Tiện ích nổi**: Nút chat **Zalo** cố định góc dưới phải + nút lên đầu trang.

### Điểm cộng nâng cấp để dễ chốt Job (vượt trội hơn bản mẫu)
1. **AI Visual Search Demo**: Cho phép khách chọn ảnh nội thất mẫu (hoặc tải ảnh lên) để mô phỏng tìm kiếm model 3D tương đồng trực quan.
2. **Giỏ hàng & Thanh toán tự động (VietQR Demo)**: Ngăn kéo giỏ hàng mượt mà, áp dụng chương trình tích điểm **Point** khi mua từ 2 model trở lên, tạo mã **VietQR** thanh toán tự động và mở khóa nút tải file ngay lập tức trong trang Tài khoản.
3. **Trang Quản trị kho 800K+ Models (`/admin` Demo)**: Giao diện demo cho chủ shop thấy rõ khả năng quản lý kho cực lớn (thống kê 800,000+ models, tiến trình đồng bộ hàng loạt Bulk Import từ Google Drive/NAS/S3, quản lý đơn hàng & doanh thu).
4. **Hỗ trợ deploy tĩnh 1-click**: Chạy mượt trên local lẫn Vercel/Netlify để gửi link demo trực tiếp cho khách hàng xem qua điện thoại/máy tính.

### Tiêu chuẩn đầu ra (Acceptance Criteria)
- Giao diện Dark Mode sang trọng, đúng tinh thần `3dsblack.com`, hiển thị tiếng Việt chuẩn, responsive tốt trên Desktop & Mobile.
- Toàn bộ các luồng chính đều tương tác được thực tế (tìm kiếm, lọc đa tiêu chí theo danh mục/màu/phong cách/vật liệu/render, sắp xếp, AI Search demo, xem chi tiết, thêm giỏ hàng, thanh toán VietQR mô phỏng, xem lịch sử tải, xem trang Admin quản lý kho 800k+).
- Sử dụng hình ảnh nội thất/3D render thật sắc nét (tạo bằng công cụ sinh ảnh chất lượng cao hoặc kho ảnh nội thất kiến trúc chất lượng cao, không bị lỗi ảnh vỡ).
- Kiến trúc mã nguồn phân tầng sạch theo chuẩn **Thin Controller – Fat Service – SRP**.

---

## 2. Giải pháp xử lý

### Công nghệ triển khai (Chốt phương án B — Chuẩn SEO & Sẵn sàng Production)
- **Framework**: **Next.js 15 (App Router)** + **React 19** + **TypeScript** + **Tailwind CSS v4** + **Lucide Icons**.
- **Tối ưu SEO cho kho 800,000+ Models**:
  - Server-Side Rendering (SSR) cho trang chủ, trang danh mục, trang chi tiết model (`/3dmodels/[slug]`), trang Collection Packs (`/packs`), trang Scenes (`/scenes`).
  - `generateMetadata()` động sinh thẻ `<title>`, `<meta description>`, **Open Graph** & **Twitter Card** (chia sẻ link lên Zalo/Facebook tự hiển thị ảnh render, tên model & giá VNĐ).
  - **JSON-LD Schema (`Product` & `BreadcrumbList`)** chuẩn Google Rich Results.
  - Tự động sinh `sitemap.ts` và `robots.ts` (sẵn sàng mở rộng thành sitemap index 50,000 URL/file cho 800,000+ models).
- **Kiến trúc phân tầng (Thin Controller – Fat Service – SRP)** bên trong thư mục `frontend/`:
  ```text
  frontend/
  ├── package.json
  ├── next.config.ts
  ├── postcss.config.mjs
  ├── tsconfig.json                # Cấu hình alias "@/*" trỏ tới src/*
  ├── public/images/               # 13 ảnh render 3D kiến trúc & studio sắc nét
  └── src/
      ├── app/                     # Next.js App Router (Thin Route Controllers + SSR Metadata + SEO)
      │   ├── layout.tsx           # Root Layout, Google Fonts (Josefin Sans + Be Vietnam Pro), Cart/Auth Provider
      │   ├── page.tsx             # Trang chủ (/)
      │   ├── sitemap.ts           # Tự động sinh sitemap.xml
      │   ├── robots.ts            # Tự động sinh robots.txt
      │   ├── 3dmodels/
      │   │   ├── page.tsx         # Kho 3D Models (/3dmodels)
      │   │   └── [slug]/page.tsx  # Chi tiết Model + generateMetadata + JSON-LD Product Schema
      │   ├── packs/page.tsx       # Collection Packs (/packs)
      │   ├── scenes/page.tsx      # 3D Software / Full Scenes (/scenes)
      │   ├── interior/page.tsx    # Interior Design (/interior)
      │   ├── account/page.tsx     # Tài khoản, Kho tải xuống & Điểm thưởng (/account)
      │   └── admin/page.tsx       # Quản trị kho 800K+ Models Demo (/admin)
      ├── styles/                  # globals.css chuẩn hệ màu 3dsblack
      ├── entities/                # 1 file = 1 thực thể (Model3D, Category, CollectionPack, Scene3D, CartItem, Order, User)
      ├── mappers/                 # Ánh xạ dữ liệu & SEO Schema (Model3DMapper, OrderMapper)
      ├── repositories/            # Truy xuất dữ liệu cho từng thực thể (dễ thay bằng Prisma/PostgreSQL + Meilisearch)
      ├── services/                # Fat Service chứa 100% logic nghiệp vụ (lọc đa tiêu chí, AI Search, tính Point, VietQR, Admin Stats)
      ├── controllers/             # Thin Client Controllers / React Hooks & Context Providers
      ├── data/                    # Dữ liệu mẫu phong phú (14 danh mục tỷ lệ hóa lên 800,000+ models, 24+ sản phẩm, Packs, Scenes)
      └── components/
          ├── dungchung/           # Header, Footer, ModelCard, CartDrawer, AISearchModal, AuthModal, CheckoutModal, FloatingZalo, Toast
          └── views/               # HomeView, CatalogView, ModelDetailView, PacksView, ScenesView, InteriorView, AccountView, AdminDemoView
  ```

### Kế hoạch triển khai & Trạng thái thực tế
1. ✅ Đã khởi tạo dự án Next.js 15 + React 19 + TypeScript + Tailwind CSS v4 trong `frontend/`, cấu hình alias `@/*`.
2. ✅ Đã tạo và đưa 13 ảnh render nội thất 3D sắc nét (Hero, Studio Models, Scenes, Collection Packs) vào `frontend/public/images/`.
3. ✅ Đã xây dựng tầng `entities/` (7 thực thể), `mappers/` (`Model3DMapper` có JSON-LD Product & BreadcrumbList, `OrderMapper`), `repositories/` (5 repository tách biệt), `services/` (Fat Services: `Model3DService`, `CartAndCheckoutService`, `AdminStatsService`), và `controllers/` (`AppStoreContext`).
4. ✅ Đã xây dựng đầy đủ component dùng chung (`Header`, `ModelCard`, `CartDrawer`, `AISearchModal`, `AuthModal`, `CheckoutModal`, `FloatingZalo`, `Footer`, `ToastBanner`).
5. ✅ Đã xây dựng toàn bộ các trang App Router (`/`, `/3dmodels`, `/3dmodels/[slug]`, `/packs`, `/scenes`, `/interior`, `/account`, `/admin`) kèm `generateMetadata`, `generateStaticParams`, JSON-LD SEO, `sitemap.ts`, `robots.ts`.
6. ✅ `npm run build` (Next.js 15.5.29) **PASS** — biên dịch sạch không lỗi TypeScript, pre-render thành công **28/28 routes** (bao gồm `/sitemap.xml`, `/robots.txt` và 16 trang chi tiết `/3dmodels/[slug]`). Chờ đệ tử mở trình duyệt kiểm thử thực tế để chốt `DONE`.

---

## 3. Hướng kiểm thử

1. **Trang chủ (`/`)**:
   - Kiểm tra Hero slider chuyển slide mượt, Header trong suốt phủ lên Hero, lưới `TOP PRODUCTS` hiển thị sắc nét, nút `SHOP NOW` điều hướng sang `/3dmodels`.
2. **Kho 3D Models (`/3dmodels`)**:
   - Kiểm tra lọc theo Danh mục & Danh mục con (số lượng hiển thị khớp, nút `Clear All` hoạt động).
   - Kiểm tra lọc kết hợp Màu sắc + Phong cách + Vật liệu + Render Engine + Sắp xếp.
   - Kiểm tra thanh tìm kiếm từ khóa và tính năng **AI Search** (chọn ảnh mẫu trả về danh sách model tương đồng).
   - Kiểm tra sidebar `RECENTLY PURCHASED` bên phải.
3. **Chi tiết Model (`/3dmodels/:slug`)**:
   - Kiểm tra đầy đủ bảng thông số kỹ thuật, mô tả, thêm vào giỏ hàng, yêu thích, và danh sách `Models tương tự`.
4. **Collection Packs (`/packs`), 3D Software (`/scenes`), Interior (`/interior`)**:
   - Kiểm tra hiển thị gói bộ sưu tập, thêm gói vào giỏ hàng, duyệt full scenes.
5. **Giỏ hàng, Đăng nhập Google Demo & Thanh toán VietQR**:
   - Đăng nhập Google mô phỏng → thêm 2+ model vào giỏ → kiểm tra tự động tính điểm thưởng **Point** → bấm Thanh toán → hiện mã VietQR → xác nhận thanh toán thành công → vào trang Tài khoản thấy đơn hàng và bấm Tải file được.
6. **Trang Quản trị kho 800K+ (`/admin`)**:
   - Kiểm tra hiển thị dashboard thống kê 800,000+ models, mô phỏng đồng bộ dữ liệu (Bulk Import) và danh sách đơn hàng.
7. **Build & Responsive**:
   - Chạy `npm run build` thành công không lỗi TypeScript/Vite.
   - Kiểm tra giao diện trên màn hình Desktop (1440px) và Mobile (390px).
