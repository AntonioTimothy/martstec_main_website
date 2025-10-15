import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  ArrowRight,
  Code,
  Palette,
  Users,
  Globe,
  Smartphone,
  Database,
  Shield,
  TrendingUp,
  MessageSquare,
  CheckCircle,
} from "lucide-react"

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl font-bold tracking-tight text-balance md:text-5xl">Our Services</h1>
            <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
              Creative digital solutions that blend artistry with technology to solve real-world challenges
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Code,
                title: "Custom Software Development",
                description:
                  "Tailored web and mobile applications built with cutting-edge technologies to meet your unique business needs.",
              },
              {
                icon: Palette,
                title: "UI/UX Design",
                description:
                  "Beautiful, intuitive interfaces that blend artistic vision with user-centered design principles.",
              },
              {
                icon: Smartphone,
                title: "Mobile App Development",
                description:
                  "Native and cross-platform mobile applications optimized for performance and user experience.",
              },
              {
                icon: Database,
                title: "Platform Development",
                description:
                  "Scalable, secure platforms that connect communities and create new opportunities for growth.",
              },
              {
                icon: Globe,
                title: "Cross-Cultural Solutions",
                description:
                  "Technology solutions that respect cultural nuances and bridge communities across borders.",
              },
              {
                icon: Shield,
                title: "Security & Compliance",
                description: "Robust security measures and compliance frameworks to protect your data and users.",
              },
              {
                icon: TrendingUp,
                title: "Digital Strategy",
                description:
                  "Strategic consulting to help you leverage technology for business growth and social impact.",
              },
              {
                icon: Users,
                title: "Community Building",
                description:
                  "Tools and platforms that foster engagement, connection, and empowerment within communities.",
              },
              {
                icon: MessageSquare,
                title: "Support & Maintenance",
                description: "Ongoing support, updates, and optimization to ensure your platforms run smoothly.",
              },
            ].map((service, index) => (
              <Card key={index} className="p-6 space-y-4 hover:shadow-lg transition-shadow">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-pretty">{service.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-muted/30 py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">Our Process</h2>
            <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
              A proven approach that combines creativity, technology, and collaboration
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-4 max-w-6xl mx-auto">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "We listen, learn, and understand your vision, challenges, and goals.",
              },
              {
                step: "02",
                title: "Design",
                description: "We craft beautiful, functional designs that bring your vision to life.",
              },
              {
                step: "03",
                title: "Development",
                description: "We build robust, scalable solutions using best practices and modern technologies.",
              },
              {
                step: "04",
                title: "Delivery",
                description: "We launch, support, and continuously improve your solution for lasting success.",
              },
            ].map((step, index) => (
              <Card key={index} className="p-6 text-center space-y-3 relative">
                <div className="text-5xl font-bold text-secondary/30 absolute top-4 right-4">{step.step}</div>
                <h3 className="text-xl font-bold pt-8">{step.title}</h3>
                <p className="text-sm text-muted-foreground text-pretty">{step.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold tracking-tight text-balance">Why Choose MARTSTEC?</h2>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                We're not just developers - we're artists, innovators, and community builders who bring a unique
                perspective to every project.
              </p>
              <ul className="space-y-4">
                {[
                  "26+ years of cross-cultural experience in Kenya and Gulf regions",
                  "Artistic vision combined with technical excellence",
                  "Deep understanding of community needs and social impact",
                  "Proven track record with platforms like Kazipert",
                  "User-centered design that prioritizes accessibility",
                  "Ongoing support and partnership beyond launch",
                  "Cultural sensitivity and inclusive approach",
                  "Innovation with purpose and measurable impact",
                ].map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <img
                src="/creative-team-brainstorming-digital-solutions.jpg"
                alt="MARTSTEC Team"
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-primary to-primary/80 py-24 text-primary-foreground">
        <div className="container mx-auto px-4 text-center space-y-8">
          <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">Ready to Start Your Project?</h2>
          <p className="text-lg text-primary-foreground/90 text-pretty max-w-2xl mx-auto">
            Let's collaborate to create innovative solutions that make a real difference
          </p>
          <div className="flex flex-col gap-4 sm:flex-row justify-center">
            <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
              <Link href="/contact">
                Get in Touch <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
            >
              <Link href="/products">View Our Products</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
