import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/navbar/Navbar';
import { ThemeProvider, themeInitScript } from '@/components/theme/ThemeProvider';
import { LanguageProvider } from '@/components/language/LanguageProvider';

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'My Portfolio | Asep Saepudin',
  description: 'A showcase of my work and projects.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang='id' className={`${poppins.className} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className='min-h-full flex flex-col'>
        <LanguageProvider>
          <ThemeProvider>
            <Navbar />
            {children}
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
