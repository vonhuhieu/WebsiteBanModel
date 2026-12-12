import type { Metadata } from 'next';
import '@/styles/index.css';
import { AppStoreProvider } from '@/controllers/AppStoreContext';
import { Header } from '@/components/dungchung/Header';
import { Footer } from '@/components/dungchung/Footer';
import { CartDrawer } from '@/components/dungchung/CartDrawer';
import { AISearchModal } from '@/components/dungchung/AISearchModal';
import { AuthModal } from '@/components/dungchung/AuthModal';
import { CheckoutModal } from '@/components/dungchung/CheckoutModal';
import { FloatingZalo } from '@/components/dungchung/FloatingZalo';
import { ToastBanner } from '@/components/dungchung/ToastBanner';
import { SeasonalEffects } from '@/components/dungchung/SeasonalEffects';

const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'https://3dsvault.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: '3DSVAULT | Kho 800,000+ 3D Models Nội Thất & Kiến Trúc Cao Cấp',
    template: '%s | 3DSVAULT',
  },
  description:
    'Thư viện thương mại hơn 800,000+ 3D Models nội thất, kiến trúc, vật liệu, đèn chiếu sáng, phòng tắm chuẩn 3dsMax, Corona, V-Ray, Blender.',
  keywords: [
    '3d models',
    '3dsmax',
    'corona render',
    'vray',
    'thư viện 3d nội thất',
    'model 3d kiến trúc',
    '3dsblack',
  ],
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    siteName: '3DSVAULT',
    title: '3DSVAULT | Kho 800,000+ 3D Models Nội Thất & Kiến Trúc',
    description:
      'Hơn 800,000+ 3D Models chuẩn Corona, V-Ray, Blender. Thanh toán VietQR mở khóa tải tức thì.',
    images: [{ url: '/images/hero-1.jpg', width: 1200, height: 630, alt: '3DSVAULT 3D Models' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '3DSVAULT | Kho 800,000+ 3D Models Kiến Trúc & Nội Thất',
    images: ['/images/hero-1.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700&family=Josefin+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#262626] text-[#E5E7EB] font-sans antialiased selection:bg-[#F5B301] selection:text-[#16171A] min-h-screen flex flex-col">
        <AppStoreProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <AISearchModal />
          <AuthModal />
          <CheckoutModal />
          <FloatingZalo />
          <ToastBanner />
          <SeasonalEffects />
        </AppStoreProvider>
      </body>
    </html>
  );
}
