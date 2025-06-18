"use client";

import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="bottom-0 mt-auto w-full border-t-2 border-secondary py-6">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
          <div className="flex flex-col text-center md:text-left">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Varsity Plug. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground">
              <Link className="hover:text-primary" href="/privacy-policy">
                Privacy Policy
              </Link>
              &nbsp;|&nbsp;
              <Link className="hover:text-primary" href="/terms-of-service">
                Terms of Service
              </Link>
            </p>
          </div>
          <div className="flex space-x-4">
            <Link
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <Facebook className="h-6 w-6 text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400" />
            </Link>
            <Link
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
            >
              <Twitter className="h-6 w-6 text-gray-600 hover:text-blue-400 dark:text-gray-400 dark:hover:text-blue-300" />
            </Link>
            <Link
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Instagram className="h-6 w-6 text-gray-600 hover:text-pink-600 dark:text-gray-400 dark:hover:text-pink-400" />
            </Link>
            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-6 w-6 text-gray-600 hover:text-blue-700 dark:text-gray-400 dark:hover:text-blue-500" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
