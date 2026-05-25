import Link from "next/link";
import {
  Leaf,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
} from "lucide-react";
import { footerLinks } from "@/lib/data";
import NewsletterForm from "@/components/ui/NewsletterForm";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* ── Newsletter Banner ────────────────────────────────── */}
      <div className="bg-brand-green">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-white text-xl font-bold">
                Get 10% Off Your First Order
              </h3>
              <p className="text-green-100 text-sm mt-1">
                Subscribe to our newsletter for deals, tips, and fresh arrivals.
              </p>
            </div>
            <NewsletterForm />
          </div>
        </div>
      </div>

      {/* ── Main Footer ─────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-brand-lightGreen rounded-lg flex items-center justify-center">
                <Leaf className="w-5 h-5 text-brand-green" strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold text-white">
                Leafy<span className="text-brand-greenMid">Mart</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Your one-stop shop for fresh groceries, quality products, and fast
              delivery right to your doorstep.
            </p>

            {/* Contact info */}
            <ul className="mt-6 space-y-2 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-greenMid shrink-0" />
                123 Green Street, Fresh City, 10001
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-greenMid shrink-0" />
                +1 (800) 123-4567
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-greenMid shrink-0" />
                hello@leafymart.com
              </li>
            </ul>

            {/* Social links */}
            <div className="flex items-center gap-3 mt-6">
              {[
                {
                  Icon: Facebook,
                  label: "Facebook",
                  href: "https://facebook.com/leafymart",
                },
                {
                  Icon: Twitter,
                  label: "Twitter / X",
                  href: "https://twitter.com/leafymart",
                },
                {
                  Icon: Instagram,
                  label: "Instagram",
                  href: "https://instagram.com/leafymart",
                },
                {
                  Icon: Youtube,
                  label: "YouTube",
                  href: "https://youtube.com/@leafymart",
                },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`LeafyMart on ${label}`}
                  className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:bg-brand-green hover:text-white transition-all duration-200"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <FooterLinksCol title="Company" links={footerLinks.company} />
          <FooterLinksCol title="Support" links={footerLinks.support} />
          <FooterLinksCol title="Categories" links={footerLinks.categories} />
        </div>
      </div>

      {/* ── Bottom Bar ──────────────────────────────────────── */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} LeafyMart. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy"
              className="hover:text-gray-300 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-gray-300 transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="/cookies"
              className="hover:text-gray-300 transition-colors"
            >
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLinksCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="text-white font-semibold text-sm mb-4">{title}</h4>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
