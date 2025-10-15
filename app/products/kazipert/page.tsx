import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  ArrowRight,
  CheckCircle,
  Shield,
  Users,
  Zap,
  Globe,
  MessageSquare,
  FileCheck,
  Heart,
  Smartphone,
  TrendingUp,
  Play,
} from "lucide-react"

export default function KazipertPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-secondary/20 px-4 py-2 text-sm font-medium">
                <Zap className="h-4 w-4 text-secondary-foreground" />
                <span>Flagship Product</span>
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-balance md:text-5xl lg:text-6xl">Kazipert</h1>
              <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
                Kenya's premier job-matching portal for domestic workers. Revolutionizing the domestic work sector with
                verified profiles, smart matching, and cultural sensitivity.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                  <a href="https://kazipert.com" target="_blank" rel="noopener noreferrer">
                    Visit Kazipert <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/contact">Request Demo</Link>
                </Button>
              </div>
            </div>

            <div className="relative">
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
                  src="/domestic-workers-job-portal-app.jpg"
                  alt="Kazipert Platform"
                  className="absolute inset-0 h-full w-full object-cover mix-blend-overlay"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">The Challenge We Solve</h2>
              <p className="text-lg text-muted-foreground text-pretty">
                The domestic work sector in Kenya faces chronic issues that affect both workers and employers
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {[
                {
                  title: "Trust Deficit",
                  description:
                    "Employers struggle to verify worker credentials, while workers face exploitation and unsafe conditions.",
                },
                {
                  title: "Inefficient Matching",
                  description:
                    "Traditional methods rely on word-of-mouth, leading to mismatches in skills, expectations, and cultural fit.",
                },
                {
                  title: "Lack of Transparency",
                  description:
                    "Opaque processes leave both parties vulnerable to fraud, miscommunication, and unfair treatment.",
                },
                {
                  title: "Limited Opportunities",
                  description:
                    "Workers lack access to training and resources needed to secure better positions or work abroad.",
                },
              ].map((problem, index) => (
                <Card key={index} className="p-6 space-y-3">
                  <h3 className="text-xl font-bold text-primary">{problem.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-pretty">{problem.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="bg-muted/30 py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">Powerful Features</h2>
            <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
              Everything you need to find the perfect match, built with security and ease-of-use in mind
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Shield,
                title: "Verified Profiles",
                description:
                  "Comprehensive background checks, ID verification, and reference validation ensure trust and safety for all users.",
              },
              {
                icon: Zap,
                title: "AI-Powered Matching",
                description:
                  "Smart algorithms match workers with employers based on skills, experience, location, and cultural compatibility.",
              },
              {
                icon: MessageSquare,
                title: "Secure Communication",
                description:
                  "Encrypted in-app chat and video calls protect privacy while enabling seamless communication.",
              },
              {
                icon: Globe,
                title: "Cultural Sensitivity",
                description:
                  "Resources and training materials help workers prepare for positions in Kenya and Gulf countries.",
              },
              {
                icon: Heart,
                title: "Worker Empowerment Hub",
                description:
                  "Access to training, legal resources, and community support empowers workers to advocate for their rights.",
              },
              {
                icon: Smartphone,
                title: "Mobile-First Design",
                description:
                  "Optimized for smartphones, ensuring accessibility for users across Kenya, even in low-connectivity areas.",
              },
            ].map((feature, index) => (
              <Card key={index} className="p-6 space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-pretty">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">How Kazipert Works</h2>
            <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
              Simple, secure, and effective - connecting workers and employers in three easy steps
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
            {[
              {
                step: "01",
                title: "Create Your Profile",
                description:
                  "Workers and employers create detailed profiles with verification, skills, requirements, and preferences.",
                icon: FileCheck,
              },
              {
                step: "02",
                title: "Get Matched",
                description:
                  "Our AI-powered system analyzes profiles and suggests the best matches based on compatibility and requirements.",
                icon: Zap,
              },
              {
                step: "03",
                title: "Connect & Hire",
                description:
                  "Communicate securely through our platform, conduct interviews, and finalize agreements with confidence.",
                icon: Users,
              },
            ].map((step, index) => (
              <Card key={index} className="p-8 text-center space-y-4 relative">
                <div className="text-6xl font-bold text-secondary/20 absolute top-4 right-4">{step.step}</div>
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mx-auto">
                  <step.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-pretty">{step.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-muted/30 py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* For Workers */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold tracking-tight text-balance">For Workers</h2>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                Kazipert empowers domestic workers with tools, resources, and opportunities to build successful careers
              </p>
              <ul className="space-y-4">
                {[
                  "Access verified job opportunities from trusted employers",
                  "Build a professional profile showcasing your skills and experience",
                  "Receive training and certifications to enhance your qualifications",
                  "Connect with employers who value your work and offer fair compensation",
                  "Access legal resources and community support",
                  "Explore opportunities both locally and in Gulf countries",
                ].map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* For Employers */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold tracking-tight text-balance">For Employers</h2>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                Find qualified, trustworthy domestic workers who meet your specific needs and household requirements
              </p>
              <ul className="space-y-4">
                {[
                  "Access a pool of verified, background-checked workers",
                  "Use smart matching to find workers with the right skills and experience",
                  "Communicate securely and conduct video interviews",
                  "Review detailed profiles, references, and certifications",
                  "Hire with confidence knowing workers are properly trained",
                  "Enjoy ongoing support and dispute resolution services",
                ].map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-secondary-foreground flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-4">
            {[
              { icon: Users, value: "10,000+", label: "Active Users" },
              { icon: CheckCircle, value: "5,000+", label: "Successful Matches" },
              { icon: TrendingUp, value: "95%", label: "Satisfaction Rate" },
              { icon: Globe, value: "47", label: "Counties Covered" },
            ].map((stat, index) => (
              <Card key={index} className="p-6 text-center space-y-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mx-auto">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-primary to-primary/80 py-24 text-primary-foreground">
        <div className="container mx-auto px-4 text-center space-y-8">
          <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">Ready to Experience Kazipert?</h2>
          <p className="text-lg text-primary-foreground/90 text-pretty max-w-2xl mx-auto">
            Join thousands of workers and employers who trust Kazipert for their domestic work needs
          </p>
          <div className="flex flex-col gap-4 sm:flex-row justify-center">
            <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
              <a href="https://kazipert.com" target="_blank" rel="noopener noreferrer">
                Get Started Now <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
            >
              <Link href="/contact">Contact Sales</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
