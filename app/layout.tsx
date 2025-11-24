import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '夢占いサーチエンジン - AI Powered Dream Interpretation',
  description: 'AIが夢の要素を分析し、複数の夢占いサイトから総合的な解釈を提供します',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
