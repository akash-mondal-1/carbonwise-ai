import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
}

export default function Layout({ children, title = 'CarbonWise AI' }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      <Head>
        <title>{title}</title>
        <meta name="description" content="AI-powered Carbon Footprint Calculator" />
      </Head>

      <header className="bg-emerald-600 text-white shadow-md">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold tracking-tight hover:text-emerald-100 transition-colors">
            CarbonWise AI
          </Link>
          <nav>
            <ul className="flex space-x-6">
              <li>
                <Link href="/calculator" className="hover:underline font-medium focus:ring-2 focus:ring-white rounded px-2 py-1 outline-none">
                  Calculator
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:underline font-medium focus:ring-2 focus:ring-white rounded px-2 py-1 outline-none">
                  Dashboard
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="flex-grow max-w-5xl mx-auto w-full px-4 py-8">
        {children}
      </main>

      <footer className="bg-gray-800 text-gray-300 py-6 text-center">
        <p>&copy; {new Date().getFullYear()} CarbonWise AI. Built for a sustainable future.</p>
      </footer>
    </div>
  );
}
