import './globals.css';
import { Inter } from 'next/font/google';
import { Toaster } from 'sonner';
import { CircleAlert, CircleCheck, Info, TriangleAlert } from 'lucide-react';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata = {
  title: 'Local Expert-Connect | Verified Local Services & Inspections',
  description:
    'Connect with verified local experts for physical inspection, property verification, and specialized field services in your city.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-background-primary text-text-primary font-sans antialiased">
        {children}
        <Toaster
          position="top-right"
          richColors
          icons={{
            success: <CircleCheck className="w-4 h-4" />,
            error: <CircleAlert className="w-4 h-4" />,
            warning: <TriangleAlert className="w-4 h-4" />,
            info: <Info className="w-4 h-4" />,
          }}
        />
      </body>
    </html>
  );
}
