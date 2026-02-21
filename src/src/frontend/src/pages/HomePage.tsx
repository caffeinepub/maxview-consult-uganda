import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

const heroSlides = [
  {
    image: "/assets/generated/hero-slider-1.dim_1920x800.jpg",
    title: "Expert IT Consulting Solutions",
    subtitle: "Transforming businesses through innovative technology",
  },
  {
    image: "/assets/generated/hero-slider-2.dim_1920x800.jpg",
    title: "Advanced Cybersecurity Services",
    subtitle: "Protecting your digital assets with cutting-edge security",
  },
  {
    image: "/assets/generated/hero-slider-3.dim_1920x800.jpg",
    title: "Digital Transformation Partners",
    subtitle: "Empowering your journey to technological excellence",
  },
];

const services = [
  {
    title: "IT CONSULTING",
    description:
      "Comprehensive IT infrastructure planning, implementation, and management services tailored to your business needs.",
    image: "/assets/generated/service-it-consulting.dim_600x400.jpg",
  },
  {
    title: "ISO TRAINING",
    description:
      "Professional ISO certification training programs including ISO 9001, ISO 27001, and other international standards.",
    image: "/assets/generated/service-iso-training.dim_600x400.jpg",
  },
  {
    title: "QSE",
    description:
      "Quality, Safety, and Environment management systems to ensure compliance and operational excellence.",
    image: "/assets/generated/service-qse.dim_600x400.jpg",
  },
  {
    title: "OIL & GAS SOFTWARE",
    description:
      "Specialized software solutions for oil and gas industry operations, monitoring, and resource management.",
    image: "/assets/generated/service-oil-gas.dim_600x400.jpg",
  },
  {
    title: "CYBER SECURITY",
    description:
      "Enterprise-grade cybersecurity solutions including threat detection, firewall management, and security audits.",
    image: "/assets/generated/service-cybersecurity.dim_600x400.jpg",
  },
];

const vendorPartners = [
  "HPE",
  "Cisco",
  "VMware",
  "Sophos",
  "Fortinet",
  "Motadata",
  "Dell",
  "Lenovo",
  "Ruijie",
  "Fanvil",
  "Yeastar",
  "Zycoo",
  "Microsoft",
];

const customers = [
  "Windle International Uganda",
  "Human Resources Managers Association Uganda",
  "Technology Associates",
];

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <div className="w-full">
      {/* Hero Slider */}
      <section className="relative h-[400px] md:h-[600px] overflow-hidden bg-muted">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent">
              <div className="container mx-auto px-4 h-full flex items-center">
                <div className="max-w-2xl text-white">
                  <h1 className="font-display text-4xl md:text-6xl font-bold mb-4 animate-in fade-in slide-in-from-bottom-8 duration-700">
                    {slide.title}
                  </h1>
                  <p className="text-lg md:text-xl mb-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150">
                    {slide.subtitle}
                  </p>
                  <Link to="/contact">
                    <Button
                      size="lg"
                      className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300"
                    >
                      Get Started
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white p-2 rounded-full transition-all"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white p-2 rounded-full transition-all"
          aria-label="Next slide"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide
                  ? "bg-primary w-8"
                  : "bg-white/50 w-2 hover:bg-white/75"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive IT solutions designed to drive your business forward
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/50"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <CardHeader>
                  <CardTitle className="font-display text-xl">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services">
              <Button size="lg" variant="outline">
                View All Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Vendor Partners Slider */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-12">
            Our Trusted Vendor Partners
          </h2>
          <div className="relative overflow-hidden">
            <div className="flex animate-scroll gap-12 items-center">
              {[...vendorPartners, ...vendorPartners].map((vendor, index) => (
                <div
                  key={index}
                  className="shrink-0 w-48 h-24 flex items-center justify-center bg-background rounded-lg border border-border p-6"
                >
                  <span className="font-display font-bold text-2xl text-primary/80">
                    {vendor}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Customer Showcase */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-12">
            Trusted by Industry Leaders
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {customers.map((customer, index) => (
              <Card key={index} className="text-center border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <CardTitle className="text-lg leading-tight">
                    {customer}
                  </CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Contact us today to discuss how Maxview Consult can help you achieve
            your technology goals
          </p>
          <Link to="/contact">
            <Button
              size="lg"
              variant="secondary"
              className="text-lg px-8"
            >
              Get in Touch
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>
    </div>
  );
}
