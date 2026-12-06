import Link from 'next/link';

export const metadata = { title: 'Panduan kegiatan' };

export default function Layout({ children }) {
  return (
    <html lang="id">
      <body>
        <header><Link href="/">Panduan kegiatan</Link></header>
        <main>{children}</main>
      </body>
    </html>
  );
}
