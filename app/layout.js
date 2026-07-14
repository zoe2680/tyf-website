export const metadata = {
  title: "tYF.｜創作，是我對這個世界說話的方式",
  description: "陪伴女性透過創作，走出屬於自己的人生道路。"
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
