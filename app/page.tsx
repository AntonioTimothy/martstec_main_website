import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Sparkles, Users, Globe, TrendingUp, CheckCircle, Play } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section - Warm and Inviting */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/10 animate-gradient">
        <div className="absolute inset-0 bg-[url('/abstract-digital-pattern.png')] opacity-5" />
        <div className="container relative mx-auto px-4 py-24 md:py-32">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-secondary/20 px-4 py-2 text-sm font-medium">
                <Sparkles className="h-4 w-4 text-secondary-foreground" />
                <span className="text-balance">Creative Digital Solutions</span>
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-balance md:text-5xl lg:text-6xl">
                Empowering Communities, Bridging Cultures
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                At MARTSTEC Ltd., we weave creativity and technology into solutions that empower communities and bridge
                cultures. From our Nairobi hub, we craft innovative platforms that tackle real-world challenges with
                artistry and impact.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                  <Link href="/products">
                    Explore Our Products <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/about">Learn More</Link>
                </Button>
              </div>
            </div>

            {/* Hero Image/Video Placeholder */}
            <div className="relative animate-float">
              <div className="aspect-video rounded-2xl bg-gradient-to-br from-primary to-primary/60 shadow-2xl overflow-hidden">
                <div className="flex h-full items-center justify-center">
                  <Button
                    size="icon"
                    className="h-16 w-16 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90"
                  >
                    <Play className="h-8 w-8" />
                  </Button>
                </div>
                <img
                  src="/modern-african-tech-team-collaboration.jpg"
                  alt="MARTSTEC Team"
                  className="absolute inset-0 h-full w-full object-cover mix-blend-overlay"
                />
              </div>
              {/* Floating Elements */}
              <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-secondary/30 blur-2xl" />
              <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-primary/30 blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-4">
            {[
              { label: "Years of Experience", value: "26+", icon: TrendingUp },
              { label: "Community Members", value: "20K+", icon: Users },
              { label: "Countries Reached", value: "19+", icon: Globe },
              { label: "Success Rate", value: "99%", icon: CheckCircle },
            ].map((stat, index) => (
              <div key={index} className="text-center space-y-2">
                <stat.icon className="h-8 w-8 mx-auto text-primary" />
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="relative">
              <img src="/african-artist-sculptor-working.jpg" alt="Martin Mbuta - Founder" className="rounded-2xl shadow-xl" />
              <div className="absolute -bottom-6 -right-6 rounded-xl bg-secondary p-6 shadow-xl">
                <p className="text-2xl font-bold text-secondary-foreground">ART</p>
                <p className="text-sm text-secondary-foreground/80">At the heart of MARTSTEC</p>
              </div>
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">Where Art Meets Technology</h2>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                MARTSTEC Ltd. is more than a name - it's a poetic fusion of Martin's Technology, where{" "}
                <span className="font-semibold text-primary">ART</span> lies at the heart of our founder, Martin Mbuta,
                a Kenyan artist, sculptor, and designer.
              </p>
              <p className="text-muted-foreground leading-relaxed text-pretty">
                With 26 years of experience in Oman and deep understanding of Kenyan and Gulf cultures, we develop
                creative digital solutions that resonate like canvas, transforming industries with elegance and purpose.
              </p>
              <Button asChild variant="outline" size="lg">
                <Link href="/founder">
                  Meet Our Founder <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="bg-muted/30 py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">Our Flagship Products</h2>
            <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
              Innovative platforms designed to empower communities and create opportunities
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Kazipert Card */}
            <Card className="overflow-hidden transition-all hover:shadow-xl">
              <div className="aspect-video bg-gradient-to-br from-primary to-primary/60 relative overflow-hidden">
                <img
                  src="/domestic-workers-job-portal-app.jpg"
                  alt="Kazipert Platform"
                  className="h-full w-full object-cover mix-blend-overlay"
                />
              </div>
              <CardContent className="p-6 space-y-4">
                <h3 className="text-2xl font-bold">Kazipert</h3>
                <p className="text-muted-foreground leading-relaxed text-pretty">
                  Kenya's premier job-matching portal for domestic workers. Revolutionizing the domestic work sector
                  with verified profiles, smart matching, and cultural sensitivity.
                </p>
                <ul className="space-y-2">
                  {["Verified Profiles", "AI-Powered Matching", "Secure Communication", "Worker Empowerment"].map(
                    (feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ),
                  )}
                </ul>
                <Button asChild className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
                  <Link href="/products/kazipert">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Training Platform Card */}
            <Card className="overflow-hidden transition-all hover:shadow-xl">
              <div className="aspect-video bg-gradient-to-br from-secondary to-secondary/60 relative overflow-hidden">
                <img
                  src="/online-training-education-platform.jpg"
                  alt="Training Platform"
                  className="h-full w-full object-cover mix-blend-overlay"
                />
              </div>
              <CardContent className="p-6 space-y-4">
                <h3 className="text-2xl font-bold">Training Platform</h3>
                <p className="text-muted-foreground leading-relaxed text-pretty">
                  Comprehensive training programs for domestic workers. Empowering workers with skills, certifications,
                  and knowledge for success in Kenya and abroad.
                </p>
                <ul className="space-y-2">
                  {["Professional Certifications", "Cultural Training", "Skill Development", "Career Support"].map(
                    (feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ),
                  )}
                </ul>
                <Button asChild className="w-full bg-transparent" variant="outline">
                  <Link href="/products/training">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose MARTSTEC */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">Why Choose MARTSTEC?</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Cultural Expertise",
                description:
                  "Guided by 26 years of experience in Oman and leadership in the Kenyans in Oman diaspora community, we craft solutions that honor cultural nuances.",
                icon: Globe,
              },
              {
                title: "Innovation with Purpose",
                description:
                  "Our platforms address chronic issues like exploitation and inefficiency, using cutting-edge technology to drive meaningful change.",
                icon: Sparkles,
              },
              {
                title: "Community Focus",
                description:
                  "We prioritize empowerment, transparency, and inclusion, creating opportunities that uplift workers and employers alike.",
                icon: Users,
              },
            ].map((item, index) => (
              <Card key={index} className="p-6 space-y-4 transition-all hover:shadow-lg">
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
      <section className="bg-gradient-to-br from-primary to-primary/80 py-24 text-primary-foreground">
        <div className="container mx-auto px-4 text-center space-y-8">
          <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">
            Ready to Transform Your Ideas into Reality?
          </h2>
          <p className="text-lg text-primary-foreground/90 text-pretty max-w-2xl mx-auto">
            Join us in our mission to revolutionize industries and empower communities through innovative digital
            solutions.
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
              <Link href="/products">Explore Products</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
