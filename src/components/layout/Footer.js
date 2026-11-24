import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-black-pure text-white-pure border-t border-grey-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-white-pure rounded-md flex items-center justify-center">
                <span className="text-black-pure font-bold text-sm">BG</span>
              </div>
              <span className="text-lg font-bold">BorrowGrid</span>
            </div>
            <p className="text-grey-mid text-sm">
              Borrow what you need. Lend what you don&apos;t.
            </p>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white-pure mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-grey-mid hover:text-white-pure transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-grey-mid hover:text-white-pure transition-colors text-sm">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-grey-mid hover:text-white-pure transition-colors text-sm">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-white-pure mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/help" className="text-grey-mid hover:text-white-pure transition-colors text-sm">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-grey-mid hover:text-white-pure transition-colors text-sm">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-grey-mid hover:text-white-pure transition-colors text-sm">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-white-pure mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="text-grey-mid hover:text-white-pure transition-colors text-sm">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-grey-mid hover:text-white-pure transition-colors text-sm">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-grey-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-grey-mid text-sm">
              © 2024 BorrowGrid. All rights reserved.
            </p>
            <p className="text-grey-mid text-sm mt-4 md:mt-0">
              Made with care for KIIT University, Bhubaneswar
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
