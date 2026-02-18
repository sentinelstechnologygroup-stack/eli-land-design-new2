import React, { useState } from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import PageShell from "../components/PageShell";
import AnimatedSection from "../components/shared/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <PageShell>
        <section className="py-40 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto text-center">
          <AnimatedSection>
            <h1 className="font-serif-display text-[#1F2E23] text-5xl md:text-6xl font-light mb-8">
              Thank You
            </h1>
            <p className="text-[#1F2E23]/60 font-sans-clean text-lg max-w-xl mx-auto">
              We've received your inquiry and will respond within one business day.
            </p>
          </AnimatedSection>
        </section>
      </PageShell>
    );
  }

  return (
    <PageShell
      eyebrow="Contact"
      title="Schedule a Consultation"
      subtitle="Discuss your landscape architecture project with a licensed professional. We typically respond within one business day."
    >
      <section className="py-32 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          {/* Contact Info */}
          <div>
            <AnimatedSection>
              <h2 className="font-serif-display text-[#1F2E23] text-3xl md:text-4xl font-light mb-12">
                E.L.I. Land Design
              </h2>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#6B7F5E] flex-shrink-0 mt-1" />
                  <div>
                    <div className="text-[10px] tracking-[0.25em] uppercase text-[#1F2E23]/40 font-sans-clean mb-2">
                      Phone
                    </div>
                    <a href="tel:2812592610" className="text-[#1F2E23] font-sans-clean text-lg hover:text-[#6B7F5E] transition-colors">
                      281.259.2610
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-[#6B7F5E] flex-shrink-0 mt-1" />
                  <div>
                    <div className="text-[10px] tracking-[0.25em] uppercase text-[#1F2E23]/40 font-sans-clean mb-2">
                      Email
                    </div>
                    <a href="mailto:chris@elilanddesign.com" className="text-[#1F2E23] font-sans-clean text-lg hover:text-[#6B7F5E] transition-colors">
                      chris@elilanddesign.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#6B7F5E] flex-shrink-0 mt-1" />
                  <div>
                    <div className="text-[10px] tracking-[0.25em] uppercase text-[#1F2E23]/40 font-sans-clean mb-2">
                      Address
                    </div>
                    <div className="text-[#1F2E23] font-sans-clean text-base leading-relaxed">
                      P.O. Box 131264<br />
                      The Woodlands, TX 77393
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-[#1F2E23]/10">
                  <div className="text-[10px] tracking-[0.25em] uppercase text-[#1F2E23]/40 font-sans-clean mb-2">
                    Service Area
                  </div>
                  <p className="text-[#1F2E23]/70 font-sans-clean text-sm leading-[1.7]">
                    The Woodlands, Houston, Spring, Conroe, Tomball, Magnolia, and surrounding communities in Montgomery and Harris counties.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Form */}
          <div>
            <AnimatedSection delay={0.2}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Input
                    placeholder="Name *"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-white border-[#1F2E23]/10"
                  />
                </div>

                <div>
                  <Input
                    type="email"
                    placeholder="Email *"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="bg-white border-[#1F2E23]/10"
                  />
                </div>

                <div>
                  <Input
                    type="tel"
                    placeholder="Phone *"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="bg-white border-[#1F2E23]/10"
                  />
                </div>

                <div>
                  <Select value={formData.projectType} onValueChange={(value) => setFormData({ ...formData, projectType: value })}>
                    <SelectTrigger className="bg-white border-[#1F2E23]/10">
                      <SelectValue placeholder="Project Type *" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="residential-design">Residential Design</SelectItem>
                      <SelectItem value="commercial-design">Commercial Design</SelectItem>
                      <SelectItem value="construction">Landscape Construction</SelectItem>
                      <SelectItem value="consultation">General Consultation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Textarea
                    placeholder="Project Details *"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={6}
                    className="bg-white border-[#1F2E23]/10"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#1F2E23] text-[#F5F0EA] px-10 py-6 text-[11px] tracking-[0.25em] uppercase font-sans-clean font-semibold hover:bg-[#2A3F2F] transition-colors"
                >
                  Send Message
                </Button>
              </form>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </PageShell>
  );
}