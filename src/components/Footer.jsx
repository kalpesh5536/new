import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const footerLinks = {
    about: ["About Us", "Our Team", "Careers", "Blog"],
    services: [
      "SEO",
      "PPC Advertising",
      "Content Marketing",
      "Social Media",
    ],
    useCases: ["E-commerce", "Startups", "Enterprises", "Non-profits"],
    pricing: ["Plans", "Billing", "FAQ", "Contact"],
    blog: ["Latest Posts", "Resources", "Case Studies", "News"],
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "hello@positivus.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+1 (555) 123-4567",
    },
    {
      icon: MapPin,
      label: "Address",
      value: "123 Digital Lane, Tech City, TC 12345",
    },
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    setEmail("");
  };

  return (
    <footer className="w-full bg-dark text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        {/* Top Section with Logo */}
        <div className="mb-16 pb-16 border-b border-white/10">
          <div className="flex items-center gap-2 mb-8">
            <span className="text-3xl">⭐</span>
            <span className="text-xl font-bold">Positivus</span>
          </div>

          <p className="text-white/70 max-w-lg text-sm md:text-base leading-relaxed">
            Transforming businesses through innovative digital marketing solutions.
          </p>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12 mb-16">
          {/* About Column */}
          <div>
            <h4 className="font-semibold text-white mb-6 text-sm md:text-base">
              About
            </h4>
            <ul className="space-y-3">
              {footerLinks.about.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-white/60 hover:text-primary text-sm transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="font-semibold text-white mb-6 text-sm md:text-base">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-white/60 hover:text-primary text-sm transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Use Cases Column */}
          <div>
            <h4 className="font-semibold text-white mb-6 text-sm md:text-base">
              Use Cases
            </h4>
            <ul className="space-y-3">
              {footerLinks.useCases.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-white/60 hover:text-primary text-sm transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Pricing Column */}
          <div>
            <h4 className="font-semibold text-white mb-6 text-sm md:text-base">
              Pricing
            </h4>
            <ul className="space-y-3">
              {footerLinks.pricing.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-white/60 hover:text-primary text-sm transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Blog Column */}
          <div>
            <h4 className="font-semibold text-white mb-6 text-sm md:text-base">
              Blog
            </h4>
            <ul className="space-y-3">
              {footerLinks.blog.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-white/60 hover:text-primary text-sm transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info & Newsletter Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 pb-16 border-b border-white/10">
          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-white mb-6 text-sm md:text-base">
              Contact
            </h4>
            <div className="space-y-4">
              {contactInfo.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href="#"
                    className="flex items-start gap-3 text-white/60 hover:text-white transition-colors duration-200 group"
                  >
                    <Icon className="w-5 h-5 flex-shrink-0 mt-0.5 group-hover:text-primary" />
                    <div>
                      <p className="text-xs text-white/50 mb-1">{item.label}</p>
                      <p className="text-sm">{item.value}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Newsletter Signup */}
          <div>
            <h4 className="font-semibold text-white mb-6 text-sm md:text-base">
              Subscribe to News
            </h4>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-primary transition-colors duration-200"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-primary text-dark font-medium rounded-lg hover:bg-primary/90 transition-all duration-200 flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>Subscribe</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm text-white/60">
          <p>© 2023 Positivus. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary transition-colors duration-200">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
