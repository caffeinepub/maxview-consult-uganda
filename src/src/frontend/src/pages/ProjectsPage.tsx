import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, CheckCircle2 } from "lucide-react";

const projects = [
  {
    title: "Enterprise Network Infrastructure Upgrade",
    client: "Windle International Uganda",
    category: "IT Consulting",
    description:
      "Complete network infrastructure overhaul including server virtualization, cloud integration, and comprehensive security implementation across multiple office locations.",
    technologies: ["VMware", "Cisco", "Fortinet", "Cloud Migration"],
    outcomes: [
      "50% improvement in network performance",
      "99.9% uptime achieved",
      "Enhanced security posture",
      "Reduced IT operational costs by 30%",
    ],
  },
  {
    title: "ISO 9001:2015 Certification Implementation",
    client: "Human Resources Managers Association Uganda",
    category: "ISO Training & Consulting",
    description:
      "End-to-end ISO 9001 quality management system implementation including documentation, staff training, and successful certification audit.",
    technologies: ["ISO 9001", "Quality Management", "Process Documentation"],
    outcomes: [
      "Successful ISO 9001 certification achieved",
      "Improved process efficiency by 40%",
      "Enhanced client satisfaction ratings",
      "Established continuous improvement culture",
    ],
  },
  {
    title: "Cybersecurity Infrastructure Deployment",
    client: "Technology Associates",
    category: "Cyber Security",
    description:
      "Comprehensive cybersecurity solution deployment including next-generation firewalls, endpoint protection, SIEM implementation, and 24/7 security monitoring.",
    technologies: ["Sophos", "Fortinet", "SIEM", "Endpoint Protection"],
    outcomes: [
      "Zero security breaches post-implementation",
      "Real-time threat detection and response",
      "Compliance with industry security standards",
      "Staff security awareness training completed",
    ],
  },
  {
    title: "QSE Management System Implementation",
    client: "Regional Manufacturing Facility",
    category: "QSE",
    description:
      "Design and implementation of integrated Quality, Safety, and Environment management system with digital monitoring and reporting capabilities.",
    technologies: ["QSE Framework", "Risk Management", "Compliance Monitoring"],
    outcomes: [
      "Reduced workplace incidents by 65%",
      "Achieved environmental compliance",
      "Improved quality metrics by 45%",
      "Enhanced regulatory reporting efficiency",
    ],
  },
  {
    title: "Oil & Gas Operations Software Deployment",
    client: "Petroleum Distribution Company",
    category: "Oil & Gas Software",
    description:
      "Implementation of specialized software for pipeline monitoring, inventory management, and real-time operations tracking across distribution network.",
    technologies: ["SCADA", "Pipeline Monitoring", "Asset Management"],
    outcomes: [
      "Real-time visibility across operations",
      "Reduced product loss by 35%",
      "Improved maintenance scheduling",
      "Enhanced regulatory compliance reporting",
    ],
  },
  {
    title: "Digital Transformation Initiative",
    client: "Financial Services Organization",
    category: "IT Consulting",
    description:
      "Comprehensive digital transformation including cloud migration, business process automation, and modern collaboration tools deployment.",
    technologies: ["Microsoft 365", "Azure", "Automation Tools", "Cloud Services"],
    outcomes: [
      "100% remote work capability achieved",
      "Improved collaboration and productivity",
      "60% reduction in paper-based processes",
      "Enhanced data security and backup",
    ],
  },
];

export default function ProjectsPage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[300px] md:h-[400px] bg-gradient-to-br from-primary to-primary/70 text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 bg-[url('/assets/generated/hero-slider-3.dim_1920x800.jpg')] opacity-20 bg-cover bg-center" />
        <div className="container mx-auto px-4 h-full flex items-center relative z-10">
          <div>
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">
              Our Projects
            </h1>
            <p className="text-lg md:text-xl max-w-2xl">
              Delivering successful technology solutions across diverse industries
            </p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg flex flex-col"
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Building2 className="w-6 h-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {project.category}
                    </Badge>
                  </div>
                  <CardTitle className="font-display text-xl mb-2">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-sm font-medium text-primary">
                    Client: {project.client}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <p className="leading-relaxed mb-6">{project.description}</p>

                  {/* Technologies */}
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Outcomes */}
                  <div className="mt-auto">
                    <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide">
                      Key Outcomes
                    </h4>
                    <ul className="space-y-2">
                      {project.outcomes.map((outcome, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="font-display text-4xl md:text-5xl font-bold text-primary mb-2">
                50+
              </div>
              <div className="text-sm md:text-base text-muted-foreground">
                Projects Completed
              </div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl md:text-5xl font-bold text-primary mb-2">
                30+
              </div>
              <div className="text-sm md:text-base text-muted-foreground">
                Satisfied Clients
              </div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl md:text-5xl font-bold text-primary mb-2">
                10+
              </div>
              <div className="text-sm md:text-base text-muted-foreground">
                Years Experience
              </div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl md:text-5xl font-bold text-primary mb-2">
                100%
              </div>
              <div className="text-sm md:text-base text-muted-foreground">
                Client Retention
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
