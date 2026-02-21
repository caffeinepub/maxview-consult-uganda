import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Server,
  GraduationCap,
  ShieldCheck,
  BarChart3,
  Lock,
  ArrowRight,
} from "lucide-react";
import { Link } from "@tanstack/react-router";

const services = [
  {
    title: "IT CONSULTING",
    icon: Server,
    description:
      "Comprehensive IT infrastructure planning, implementation, and management services tailored to your business needs.",
    image: "/assets/generated/service-it-consulting.dim_600x400.jpg",
    features: [
      "Network Infrastructure Design & Implementation",
      "Cloud Migration & Management",
      "IT Strategy & Planning",
      "System Integration",
      "Hardware & Software Procurement",
      "24/7 Technical Support",
    ],
  },
  {
    title: "ISO TRAINING",
    icon: GraduationCap,
    description:
      "Professional ISO certification training programs including ISO 9001, ISO 27001, and other international standards.",
    image: "/assets/generated/service-iso-training.dim_600x400.jpg",
    features: [
      "ISO 9001 Quality Management Training",
      "ISO 27001 Information Security Training",
      "ISO 14001 Environmental Management",
      "ISO 45001 Occupational Health & Safety",
      "Certification Preparation",
      "Audit Support Services",
    ],
  },
  {
    title: "QSE MANAGEMENT",
    icon: ShieldCheck,
    description:
      "Quality, Safety, and Environment management systems to ensure compliance and operational excellence.",
    image: "/assets/generated/service-qse.dim_600x400.jpg",
    features: [
      "QSE Policy Development",
      "Risk Assessment & Management",
      "Safety Audits & Inspections",
      "Environmental Impact Assessments",
      "Compliance Monitoring",
      "Training & Capacity Building",
    ],
  },
  {
    title: "OIL & GAS SOFTWARE",
    icon: BarChart3,
    description:
      "Specialized software solutions for oil and gas industry operations, monitoring, and resource management.",
    image: "/assets/generated/service-oil-gas.dim_600x400.jpg",
    features: [
      "Pipeline Monitoring Systems",
      "Drilling Operations Software",
      "Refinery Management Solutions",
      "Asset Management Systems",
      "Production Analytics",
      "SCADA Integration",
    ],
  },
  {
    title: "CYBER SECURITY",
    icon: Lock,
    description:
      "Enterprise-grade cybersecurity solutions including threat detection, firewall management, and security audits.",
    image: "/assets/generated/service-cybersecurity.dim_600x400.jpg",
    features: [
      "Security Assessments & Penetration Testing",
      "Firewall Configuration & Management",
      "Endpoint Protection Solutions",
      "Security Operations Center (SOC)",
      "Incident Response Services",
      "Security Awareness Training",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[300px] md:h-[400px] bg-gradient-to-br from-primary to-primary/70 text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 bg-[url('/assets/generated/hero-slider-2.dim_1920x800.jpg')] opacity-20 bg-cover bg-center" />
        <div className="container mx-auto px-4 h-full flex items-center relative z-10">
          <div>
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">
              Our Services
            </h1>
            <p className="text-lg md:text-xl max-w-2xl">
              Comprehensive technology solutions designed to drive your business forward
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`flex flex-col ${
                    isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                  } gap-8 lg:gap-12 items-center`}
                >
                  {/* Image */}
                  <div className="w-full lg:w-1/2">
                    <div className="relative overflow-hidden rounded-lg shadow-xl group">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-[400px] object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="w-full lg:w-1/2">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                      <h2 className="font-display text-3xl md:text-4xl font-bold">
                        {service.title}
                      </h2>
                    </div>

                    <p className="text-lg leading-relaxed mb-6 text-muted-foreground">
                      {service.description}
                    </p>

                    <Card className="border-l-4 border-l-primary">
                      <CardHeader>
                        <CardTitle className="text-xl">Key Features</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <ArrowRight className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Contact us today to discuss how our services can benefit your organization
          </p>
          <Link to="/contact">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Request a Consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
