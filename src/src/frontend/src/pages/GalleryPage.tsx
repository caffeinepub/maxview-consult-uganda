import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";

const galleryCategories = [
  {
    id: "qse",
    label: "QSE",
    images: [
      {
        src: "/assets/generated/gallery-qse-1.dim_800x600.jpg",
        alt: "QSE Quality Management",
      },
      {
        src: "/assets/generated/gallery-qse-2.dim_800x600.jpg",
        alt: "QSE Safety Training",
      },
      {
        src: "/assets/generated/gallery-qse-3.dim_800x600.jpg",
        alt: "QSE Environmental Management",
      },
      {
        src: "/assets/generated/gallery-qse-4.dim_800x600.jpg",
        alt: "QSE Compliance Audit",
      },
      {
        src: "/assets/generated/gallery-qse-5.dim_800x600.jpg",
        alt: "QSE Management System",
      },
      {
        src: "/assets/generated/gallery-qse-6.dim_800x600.jpg",
        alt: "QSE Team Collaboration",
      },
    ],
  },
  {
    id: "iso",
    label: "ISO Training",
    images: [
      {
        src: "/assets/generated/gallery-iso-1.dim_800x600.jpg",
        alt: "ISO Training Certification",
      },
      {
        src: "/assets/generated/gallery-iso-2.dim_800x600.jpg",
        alt: "ISO 9001 Quality Management",
      },
      {
        src: "/assets/generated/gallery-iso-3.dim_800x600.jpg",
        alt: "ISO 27001 Information Security",
      },
      {
        src: "/assets/generated/gallery-iso-4.dim_800x600.jpg",
        alt: "ISO Audit Preparation",
      },
      {
        src: "/assets/generated/gallery-iso-5.dim_800x600.jpg",
        alt: "ISO Certification Success",
      },
      {
        src: "/assets/generated/gallery-iso-6.dim_800x600.jpg",
        alt: "ISO Implementation Workshop",
      },
    ],
  },
  {
    id: "it",
    label: "IT Consulting",
    images: [
      {
        src: "/assets/generated/gallery-it-1.dim_800x600.jpg",
        alt: "IT Consulting Project",
      },
      {
        src: "/assets/generated/gallery-it-2.dim_800x600.jpg",
        alt: "Cloud Migration Consulting",
      },
      {
        src: "/assets/generated/gallery-it-3.dim_800x600.jpg",
        alt: "Network Infrastructure Setup",
      },
      {
        src: "/assets/generated/gallery-it-4.dim_800x600.jpg",
        alt: "IT Strategy Planning",
      },
      {
        src: "/assets/generated/gallery-it-5.dim_800x600.jpg",
        alt: "Data Center Consulting",
      },
      {
        src: "/assets/generated/gallery-it-6.dim_800x600.jpg",
        alt: "IT Support Services",
      },
    ],
  },
  {
    id: "cyber",
    label: "Cyber Security",
    images: [
      {
        src: "/assets/generated/gallery-cyber-1.dim_800x600.jpg",
        alt: "Cybersecurity Assessment",
      },
      {
        src: "/assets/generated/gallery-cyber-2.dim_800x600.jpg",
        alt: "Security Operations Center",
      },
      {
        src: "/assets/generated/gallery-cyber-3.dim_800x600.jpg",
        alt: "Firewall Configuration",
      },
      {
        src: "/assets/generated/gallery-cyber-4.dim_800x600.jpg",
        alt: "Security Awareness Training",
      },
      {
        src: "/assets/generated/gallery-cyber-5.dim_800x600.jpg",
        alt: "Incident Response",
      },
      {
        src: "/assets/generated/gallery-cyber-6.dim_800x600.jpg",
        alt: "Endpoint Security",
      },
    ],
  },
  {
    id: "oilgas",
    label: "Oil & Gas",
    images: [
      {
        src: "/assets/generated/gallery-oilgas-1.dim_800x600.jpg",
        alt: "Oil & Gas Drilling Software",
      },
      {
        src: "/assets/generated/gallery-oilgas-2.dim_800x600.jpg",
        alt: "Pipeline Monitoring System",
      },
      {
        src: "/assets/generated/gallery-oilgas-3.dim_800x600.jpg",
        alt: "Refinery Automation",
      },
      {
        src: "/assets/generated/gallery-oilgas-4.dim_800x600.jpg",
        alt: "Energy Management Software",
      },
      {
        src: "/assets/generated/gallery-oilgas-5.dim_800x600.jpg",
        alt: "Reservoir Management System",
      },
      {
        src: "/assets/generated/gallery-oilgas-6.dim_800x600.jpg",
        alt: "Oil & Gas Logistics Software",
      },
    ],
  },
];

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[300px] md:h-[400px] bg-gradient-to-br from-primary to-primary/70 text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 bg-[url('/assets/generated/hero-slider-1.dim_1920x800.jpg')] opacity-20 bg-cover bg-center" />
        <div className="container mx-auto px-4 h-full flex items-center relative z-10">
          <div>
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">
              Gallery
            </h1>
            <p className="text-lg md:text-xl max-w-2xl">
              Explore our portfolio across different service categories
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="qse" className="w-full">
            <TabsList className="grid grid-cols-2 md:grid-cols-5 w-full max-w-4xl mx-auto mb-12 h-auto">
              {galleryCategories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="font-display text-sm md:text-base py-3"
                >
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {galleryCategories.map((category) => (
              <TabsContent key={category.id} value={category.id}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.images.map((image, index) => (
                    <Dialog key={index}>
                      <DialogTrigger asChild>
                        <Card className="group overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50">
                          <div className="relative aspect-[4/3] overflow-hidden">
                            <img
                              src={image.src}
                              alt={image.alt}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                          </div>
                        </Card>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl p-0">
                        <img
                          src={image.src}
                          alt={image.alt}
                          className="w-full h-auto rounded-lg"
                        />
                        <p className="text-center text-sm text-muted-foreground p-4">
                          {image.alt}
                        </p>
                      </DialogContent>
                    </Dialog>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>
    </div>
  );
}
