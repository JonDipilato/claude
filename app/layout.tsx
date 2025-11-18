import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dipilato Automations Inc. | AI Automation Consulting for Growing Businesses',
  description: 'Done-for-you AI and automation systems that capture leads, follow up instantly, and keep your business running while you focus on growth. Built for agencies, local services, and e-commerce brands.',
  keywords: 'automation, AI consulting, lead automation, CRM automation, business automation, workflow automation',
  authors: [{ name: 'Dipilato Automations Inc.' }],
  openGraph: {
    title: 'Dipilato Automations Inc. | AI Automation Consulting',
    description: 'Custom automation systems that save you 10+ hours per week and never miss a lead.',
    url: 'https://dipilato.com',
    siteName: 'Dipilato Automations Inc.',
    images: [
      {
        url: 'https://dipilato.com/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dipilato Automations Inc. | AI Automation Consulting',
    description: 'Custom automation systems that save you 10+ hours per week and never miss a lead.',
    images: ['https://dipilato.com/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
