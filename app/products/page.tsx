import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Shield, Users, Zap, Globe, GraduationCap, Briefcase, MessageSquare } from "lucide-react"

export default function ProductsPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl font-bold tracking-tight text-balance md:text-5xl">Our Products</h1>
            <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
              Innovative platforms designed to empower communities, create opportunities, and bridge cultures
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:gap-16">
            {/* Kazipert */}
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium">
                    <Briefcase className="h-4 w-4 text-primary" />
                    <span>Flagship Product</span>
                  </div>
                  <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">Kazipert</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                    Kenya's premier job-matching portal for domestic workers. Revolutionizing the domestic work sector
                    with verified profiles, smart matching, and cultural sensitivity.
                  </p>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {[
                      { icon: Shield, title: "Verified Profiles", desc: "Background checks & ID verification" },
                      { icon: Zap, title: "Smart Matching", desc: "AI-powered job recommendations" },
                      { icon: MessageSquare, title: "Secure Chat", desc: "Encrypted communication" },
                      { icon: Globe, title: "Cultural Training", desc: "Resources for success" },
                    ].map((feature, index) => (
                      <div key={index} className="flex gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                          <feature.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{feature.title}</h3>
                          <p className="text-sm text-muted-foreground">{feature.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                      <Link href="/products/kazipert">
                        Learn More <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button asChild size="lg" variant="outline">
                      <a href="https://kazipert.com" target="_blank" rel="noopener noreferrer">
                        Visit Kazipert
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              <div className="order-1 lg:order-2 relative">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary to-primary/60 shadow-2xl overflow-hidden">
                  <img
                    src="/domestic-workers-job-portal-app.jpg"
                    alt="Kazipert Platform"
                    className="h-full w-full object-cover mix-blend-overlay"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 rounded-xl bg-secondary p-6 shadow-xl">
                  <p className="text-3xl font-bold text-secondary-foreground">10K+</p>
                  <p className="text-sm text-secondary-foreground/80">Active Users</p>
                </div>
              </div>
            </div>

            {/* Training Platform */}
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
              <div className="relative">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-secondary to-secondary/60 shadow-2xl overflow-hidden">
                  <img
                    src="/online-training-education-platform.jpg"
                    alt="Training Platform"
                    className="h-full w-full object-cover mix-blend-overlay"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 rounded-xl bg-primary p-6 shadow-xl text-primary-foreground">
                  <p className="text-3xl font-bold">500+</p>
                  <p className="text-sm opacity-80">Certified Workers</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-secondary/20 px-4 py-2 text-sm font-medium">
                  <GraduationCap className="h-4 w-4 text-secondary-foreground" />
                  <span>Empowerment Platform</span>
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">Training Platform</h2>
                <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                  Comprehensive training programs for domestic workers. Empowering workers with skills, certifications,
                  and knowledge for success in Kenya and abroad.
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    { icon: GraduationCap, title: "Certifications", desc: "Recognized qualifications" },
                    { icon: Globe, title: "Cultural Training", desc: "Gulf region preparation" },
                    { icon: Users, title: "Skill Development", desc: "Professional growth" },
                    { icon: Briefcase, title: "Career Support", desc: "Job placement assistance" },
                  ].map((feature, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/20 flex-shrink-0">
                        <feature.icon className="h-5 w-5 text-secondary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{feature.title}</h3>
                        <p className="text-sm text-muted-foreground">{feature.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                    <Link href="/products/training">
                      Learn More <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <Link href="/contact">Request Demo</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Our Products */}
      <section className="bg-muted/30 py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">
              Why Choose MARTSTEC Products?
            </h2>
            <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
              Built with purpose, powered by innovation, and designed for impact
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: "User-Centric Design",
                description:
                  "Every feature is crafted with the end-user in mind, ensuring intuitive experiences that empower rather than complicate.",
                icon: Users,
              },
              {
                title: "Cultural Intelligence",
                description:
                  "Built on 26 years of cross-cultural experience, our platforms respect traditions while embracing modern solutions.",
                icon: Globe,
              },
              {
                title: "Security First",
                description:
                  "From verified profiles to encrypted communications, we prioritize the safety and privacy of all users.",
                icon: Shield,
              },
            ].map((item, index) => (
              <Card key={index} className="p-6 space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-pretty">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground p-12 text-center space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-balance">Ready to Get Started?</h2>
            <p className="text-lg text-primary-foreground/90 text-pretty max-w-2xl mx-auto">
              Explore our products and discover how MARTSTEC can help you achieve your goals
            </p>
            <div className="flex flex-col gap-4 sm:flex-row justify-center">
              <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                <Link href="/contact">
                  Contact Sales <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
              >
                <Link href="/about">Learn About Us</Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}
