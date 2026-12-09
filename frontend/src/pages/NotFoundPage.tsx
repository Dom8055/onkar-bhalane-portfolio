import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-[#F5F3EE] px-6 text-center text-[#171717]">
    <p className="editorial-label">404 / Page Not Found</p>
    <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#171717] sm:text-5xl">
      Page does not exist
    </h1>
    <p className="mt-3 max-w-md text-sm text-[#77756F]">
      The page you are looking for may have been moved or removed.
    </p>
    <Link
      to="/"
      className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-sm font-medium text-[#F5F3EE] transition-colors hover:bg-[#333330]"
    >
      <ArrowLeft className="h-4 w-4" />
      Return Home
    </Link>
  </div>
);
