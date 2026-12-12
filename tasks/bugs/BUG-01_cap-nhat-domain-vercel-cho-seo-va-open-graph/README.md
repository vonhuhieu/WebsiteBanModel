# BUG-01: Cập nhật domain Vercel thật cho Open Graph, Sitemap, Robots và JSON-LD
> **Trạng thái**: 🟢 DONE
> **Ngày tạo**: 12/12/2026 | **Ngày hoàn tất**: 12/12/2026
> **Liên quan**: [TASK-01](../../features/TASK-01_xay-dung-web-demo-ban-model-3d/README.md)

## 1. Mô tả yêu cầu
Sau khi deploy lên Vercel tại `https://3dsvault.vercel.app`, các cấu hình `metadataBase`, `sitemap.ts`, `robots.ts` và `Model3DMapper` vẫn đang dùng domain mẫu `https://3dsvault.demo`, khiến Zalo/Facebook không tải được ảnh preview Open Graph khi dán link và `/sitemap.xml` chứa URL mẫu.

## 2. Giải pháp xử lý
- Cập nhật `layout.tsx`, `sitemap.ts`, `robots.ts` tự động đọc `process.env.VERCEL_PROJECT_PRODUCTION_URL` với fallback `https://3dsvault.vercel.app`.
- Cập nhật `baseUrl` mặc định trong `Model3DMapper.ts` sang `https://3dsvault.vercel.app`.

## 3. Hướng kiểm thử
1. Chạy `npm run build` thành công không lỗi.
2. Push lên `origin/main` để Vercel tự redeploy.
3. Mở `https://3dsvault.vercel.app/sitemap.xml` thấy toàn bộ URL dùng `https://3dsvault.vercel.app/...`.
4. Dán link `https://3dsvault.vercel.app/3dmodels/larzia-armchair-by-luxurylivinggroup-100994` lên Zalo thấy hiện ảnh render ghế Armchair + tiêu đề + giá.
