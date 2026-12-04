
import {
  Leaf,
  MapPin,
  Phone,
  Mail,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const informationLinks = [
    { name: "About Us", href: "#about" },
    { name: "Contact Us", href: "#contact" },
    { name: "Our Story", href: "#about" },
    { name: "Careers", href: "#careers" },
  ];

  const shopLinks = [
    { name: "Rice", href: "#products" },
    { name: "Oil & Ghee", href: "#products" },
    { name: "Honey", href: "#products" },
    { name: "Spices", href: "#products" },
    { name: "Beverage", href: "#products" },
  ];

  const supportLinks = [
    { name: "How to Order", href: "#products" },
    { name: "Order Tracking", href: "#tracking" },
    { name: "Payment", href: "#payment" },
    { name: "Shipping", href: "#shipping" },
    { name: "FAQ", href: "#faq" },
  ];

  const policyLinks = [
    { name: "Privacy Policy", href: "#privacy" },
    { name: "Refund Policy", href: "#refund" },
    { name: "Exchange Policy", href: "#exchange" },
    { name: "Cancellation", href: "#cancellation" },
    { name: "Terms & Conditions", href: "#terms" },
  ];

  const socialLinks = [
    { name: "Facebook", href: "https://facebook.com/", icon: "f" },
    { name: "Instagram", href: "https://instagram.com/", icon: "◎" },
    { name: "YouTube", href: "https://youtube.com/", icon: "▶" },
    { name: "TikTok", href: "https://tiktok.com/", icon: "♪" },
  ];

  const FooterLink = ({ item }) => (
    <li>
      <a
        href={item.href}
        className="group flex items-center gap-2 text-[13px] text-[#756C5B] transition-all duration-200 hover:translate-x-1 hover:text-[#A47B32] sm:text-sm"
      >
        <ChevronRight
          size={15}
          className="shrink-0 text-[#B58B3B] transition-transform group-hover:translate-x-0.5"
        />
        {item.name}
      </a>
    </li>
  );

  const FooterColumn = ({ title, links }) => (
    <div>
      <h3 className="text-base font-bold text-[#103D29] sm:text-lg">
        {title}
      </h3>

      <div className="mt-3 h-[3px] w-12 rounded-full bg-[#C49A50]" />

      <ul className="mt-5 space-y-3">
        {links.map((item) => (
          <FooterLink key={item.name} item={item} />
        ))}
      </ul>
    </div>
  );

  return (
    <footer
      id="contact"
      className="relative mt-10 overflow-hidden border-t border-[#D9BD83]/60 bg-gradient-to-b from-[#FFFDF7] via-[#FFF8ED] to-[#FFF9F0] text-[#14261E]"
    >
      <div className="mx-auto max-w-[1500px] px-5 py-10 sm:px-8 sm:py-12 lg:px-12">

        {/* Main Footer Layout */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1fr_1fr] lg:gap-8">

          {/* Brand and Contact */}
          <div className="lg:pr-5">

            {/* Logo */}
            <a
              href="#home"
              className="inline-flex flex-col items-center"
            >
              <Leaf
                size={35}
                className="mb-1 text-[#B58B3B]"
              />

              <span className="font-serif text-[30px] font-bold leading-none tracking-wide text-[#103D29]">
                PURE ENZA
              </span>

              <span className="mt-1 flex items-center gap-3 text-sm font-bold tracking-[.38em] text-[#B58B3B]">
                <span className="h-px w-8 bg-[#B58B3B]" />
                MART
                <span className="h-px w-8 bg-[#B58B3B]" />
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[#756C5B]">
              প্রকৃতির বিশুদ্ধতা ও দেশীয় ঐতিহ্যের খাঁটি
              পণ্য আপনার কাছে পৌঁছে দিতে Pure Enza Mart
              রয়েছে আপনার পাশে।
            </p>

            {/* Address */}
            <div className="mt-5 space-y-3">

              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E9D8B5] bg-[#FFF9EC]">
                  <MapPin size={17} className="text-[#98702F]" />
                </span>
                <span className="text-sm text-[#756C5B]">
                  বসুন্ধরা, ঢাকা, বাংলাদেশ
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E9D8B5] bg-[#FFF9EC]">
                  <Phone size={17} className="text-[#98702F]" />
                </span>
                <a
                href="tel:+8801711773290"
                  className="text-sm text-[#756C5B] hover:text-[#A47B32]"
                >
                  +880 1711-773290
                </a>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E9D8B5] bg-[#FFF9EC]">
                  <Mail size={17} className="text-[#98702F]" />
                </span>
                <a
                  href="info.pureenza@gmail.com"
                  className="break-all text-sm text-[#756C5B] hover:text-[#A47B32]"
                >
                  info.pureenza@gmail.com
                </a>
              </div>

            </div>

            {/* Social Media */}
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8BC7E] bg-[#FFFDF8] font-bold text-[#103D29] transition-all duration-300 hover:-translate-y-1 hover:bg-[#103D29] hover:text-white"
                >
                  <span className="text-lg">
                    {social.icon}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Information */}
          <FooterColumn
            title="Information"
            links={informationLinks}
          />

          {/* Shop By */}
          <FooterColumn
            title="Shop By"
            links={shopLinks}
          />

          {/* Support */}
          <FooterColumn
            title="Support"
            links={supportLinks}
          />

          {/* Policies */}
          <FooterColumn
            title="Policies"
            links={policyLinks}
          />

        </div>

        {/* Bottom Divider */}
        <div className="my-9 h-px w-full bg-gradient-to-r from-transparent via-[#D5B36A] to-transparent" />

        {/* Copyright and Payment */}
        <div className="flex flex-col items-center justify-between gap-5 md:flex-row">

          <p className="text-center text-xs text-[#756C5B] sm:text-sm">
            © {currentYear} Pure Enza Mart. All Rights Reserved.
          </p>

          {/* Payment Methods */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">

            <div className="flex items-center gap-2 text-xs font-medium text-[#103D29] sm:text-sm">
              <ShieldCheck
                size={20}
                className="text-[#98702F]"
              />
              Secure Payment:
            </div>

            {["VISA", "Mastercard", "bKash", "নগদ"].map(
              (method) => (
                <div
                  key={method}
                  className="flex h-9 min-w-[65px] items-center justify-center rounded-md border border-[#E4D1A8] bg-white px-2 text-xs font-bold text-[#103D29] shadow-sm"
                >
                  {method}
                </div>
              )
            )}

          </div>
        </div>
      </div>

      {/* Bottom Green Accent */}
      <div className="h-[7px] w-full border-t-2 border-[#D5A83E] bg-[#06452A]" />
    </footer>
  );
};

export default Footer;
