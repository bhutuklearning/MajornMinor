import React from 'react';
import { Outlet } from 'react-router-dom';
import ScrollToTop from '../components/common/ScrollToTop';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

/**
 * Root Layout wrapping all pages. Ensures Navbar, dynamic page viewports, and Footer render consistently,
 * while resetting scroll height on transition.
 */
export default function RootLayout() {
  return (
    <>
      {/* Scroll listener for route resetting */}
      <ScrollToTop />

      {/* Sticky header navigation */}
      <Navbar />

      {/* Viewport content area */}
      <main className="flex-grow flex flex-col w-full">
        <Outlet />
      </main>

      {/* Persistent footer */}
      <Footer />

      <a
        href="https://chat.whatsapp.com/KDjmGEjrSlkHTzHEsFKaY8"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed right-4 bottom-8 z-50 rounded-full shadow-lg transition-transform duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-accent sm:right-24"
        aria-label="Join the Pranava WhatsApp community"
      >
        <img
          src="/wtsp.png"
          alt=""
          className="h-14 w-14 object-contain"
        />
      </a>
    </>
  );
}
