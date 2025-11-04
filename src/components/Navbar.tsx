'use client';

import Link from 'next/link';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold text-gray-800">Hair Clinic</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center md:space-x-4">
            <Link href="/about" className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md">
              About
            </Link>
            <div className="relative group">
              <button className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md">
                Procedures
              </button>
              <div className="absolute hidden group-hover:block w-48 bg-white shadow-lg py-2 rounded-md">
                <Link href="/procedures/fue" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                  FUE Transplant
                </Link>
                <Link href="/procedures/fut" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                  FUT Transplant
                </Link>
                <Link href="/procedures/prp" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                  PRP Treatment
                </Link>
                <Link href="/procedures/eyebrow" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                  Eyebrow Transplant
                </Link>
              </div>
            </div>
            <Link href="/results" className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md">
              Results
            </Link>
            <Link href="/pricing" className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md">
              Pricing
            </Link>
            <Link href="/faqs" className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md">
              FAQs
            </Link>
            <Link href="/blog" className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md">
              Blog
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md">
              Contact
            </Link>
            <Link
              href="/book-consultation"
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Book Consultation
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100"
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link href="/about" className="block px-3 py-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100">
              About
            </Link>
            <Link href="/procedures/fue" className="block px-3 py-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100">
              FUE Transplant
            </Link>
            <Link href="/procedures/fut" className="block px-3 py-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100">
              FUT Transplant
            </Link>
            <Link href="/procedures/prp" className="block px-3 py-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100">
              PRP Treatment
            </Link>
            <Link href="/procedures/eyebrow" className="block px-3 py-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100">
              Eyebrow Transplant
            </Link>
            <Link href="/results" className="block px-3 py-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100">
              Results
            </Link>
            <Link href="/pricing" className="block px-3 py-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100">
              Pricing
            </Link>
            <Link href="/faqs" className="block px-3 py-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100">
              FAQs
            </Link>
            <Link href="/blog" className="block px-3 py-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100">
              Blog
            </Link>
            <Link href="/contact" className="block px-3 py-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100">
              Contact
            </Link>
            <Link
              href="/book-consultation"
              className="block w-full text-center bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;