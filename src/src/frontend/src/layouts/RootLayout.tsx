import { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Heart, Phone, Mail, MapPin, Globe } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          {/* Logo Section */}
          <div className="flex justify-center py-4 border-b border-border/50">
            <Link to="/" className="block">
              <img
                src="/assets/generated/maxview-logo-transparent.dim_400x150.png"
                alt="Maxview Consult Uganda"
                className="h-16 sm:h-20 w-auto"
              />
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex items-center justify-between py-4">
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8 mx-auto">
              {navigationLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm font-medium transition-colors hover:text-primary relative group"
                  activeProps={{
                    className: "text-primary",
                  }}
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="lg:hidden ml-auto">
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <div className="flex flex-col space-y-4 mt-8">
                  {navigationLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className="text-lg font-medium transition-colors hover:text-primary"
                      activeProps={{
                        className: "text-primary",
                      }}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground mt-16">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {/* About Section */}
            <div>
              <h3 className="text-lg font-display font-bold mb-4">
                About Maxview Consult
              </h3>
              <p className="text-sm leading-relaxed opacity-90">
                Maxview Consult Uganda Limited is a leading IT consulting firm
                specializing in cutting-edge technology solutions, ISO training,
                QSE management, and comprehensive cybersecurity services for
                businesses across East Africa.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-display font-bold mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2">
                {navigationLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm hover:text-primary transition-colors inline-block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-display font-bold mb-4">
                Contact Information
              </h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-1 shrink-0 text-primary" />
                  <span>
                    Plot 45, Ntinda Stretcher Road, Ministers Village
                    <br />
                    Kampala, Uganda
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-primary" />
                  <span>+256 751 633996</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-primary" />
                  <span>+256 703 834 115</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-primary" />
                  <a
                    href="mailto:info@maxviewconsult.com"
                    className="hover:text-primary transition-colors"
                  >
                    info@maxviewconsult.com
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Globe className="h-4 w-4 shrink-0 text-primary" />
                  <a
                    href="https://www.maxviewconsult.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    www.maxviewconsult.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-8 pt-8 border-t border-secondary-foreground/20 text-center text-sm opacity-80">
            <p className="flex items-center justify-center gap-2 flex-wrap">
              © 2026 Maxview Consult Uganda Limited. All rights reserved. Built
              with <Heart className="h-4 w-4 text-primary inline" /> using{" "}
              <a
                href="https://caffeine.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors font-medium"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Google Translate Widget */}
      <div id="google_translate_element" className="fixed bottom-4 right-4 z-40"></div>
    </div>
  );
}
