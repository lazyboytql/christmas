import './globals.css'

export const metadata = {
  title: 'Merry Christmas 🎄 Chúc Mừng Giáng Sinh',
  description: 'Trang web chúc mừng Giáng Sinh với tuyết rơi, cây thông và thiệp tương tác - Next.js deploy lên Vercel',
}

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  )
}
