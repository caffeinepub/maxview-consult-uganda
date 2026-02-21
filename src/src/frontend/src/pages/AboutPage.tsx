import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Award, Users } from "lucide-react";
import { Link } from "@tanstack/react-router";

export default function AboutPage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[300px] md:h-[400px] bg-gradient-to-br from-primary to-primary/70 text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 bg-[url('/assets/generated/hero-slider-1.dim_1920x800.jpg')] opacity-20 bg-cover bg-center" />
        <div className="container mx-auto px-4 h-full flex items-center relative z-10">
          <div>
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">
              About Us
            </h1>
            <p className="text-lg md:text-xl max-w-2xl">
              Leading the way in IT consulting and technology innovation across East Africa
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 text-center">
              Who We Are
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-lg leading-relaxed mb-6">
                Maxview Consult Uganda Limited is a premier IT consulting firm dedicated to
                transforming businesses through innovative technology solutions. Established
                with a vision to bridge the technology gap in East Africa, we have grown to
                become a trusted partner for organizations seeking excellence in IT
                infrastructure, quality management, and cybersecurity.
              </p>
              <p className="text-lg leading-relaxed mb-6">
                Our team of certified professionals brings decades of combined experience in
                enterprise IT solutions, ISO standards implementation, and industry-specific
                software deployment. We pride ourselves on delivering tailored solutions that
                address the unique challenges faced by businesses in Uganda and beyond.
              </p>
              <p className="text-lg leading-relaxed">
                From small businesses to large enterprises, we provide comprehensive support
                across IT consulting, ISO training, Quality Safety & Environment (QSE) management,
                oil and gas software solutions, and advanced cybersecurity services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="border-2">
              <CardContent className="pt-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Target className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-display text-2xl font-bold">Our Mission</h3>
                </div>
                <p className="text-lg leading-relaxed">
                  To empower organizations with cutting-edge technology solutions and expert
                  consulting services that drive operational excellence, ensure compliance,
                  and foster sustainable growth in the digital age.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardContent className="pt-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Eye className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-display text-2xl font-bold">Our Vision</h3>
                </div>
                <p className="text-lg leading-relaxed">
                  To be the leading technology consulting partner in East Africa, recognized
                  for innovation, excellence, and our commitment to transforming businesses
                  through world-class IT solutions and services.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-12 text-center">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Award className="w-10 h-10 text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold mb-3">Excellence</h3>
              <p className="leading-relaxed">
                We strive for excellence in every project, delivering solutions that exceed
                expectations and drive measurable results.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Users className="w-10 h-10 text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold mb-3">Partnership</h3>
              <p className="leading-relaxed">
                We build lasting relationships with our clients, working as trusted partners
                in their journey to digital transformation.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Target className="w-10 h-10 text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold mb-3">Innovation</h3>
              <p className="leading-relaxed">
                We embrace innovation and stay ahead of technology trends to provide our
                clients with cutting-edge solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Partner with Us Today
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Let's work together to achieve your technology goals
          </p>
          <Link to="/contact">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Contact Us
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
