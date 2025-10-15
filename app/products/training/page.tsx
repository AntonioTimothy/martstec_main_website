import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  ArrowRight,
  CheckCircle,
  GraduationCap,
  Globe,
  Users,
  Briefcase,
  Award,
  BookOpen,
  Video,
  FileText,
  TrendingUp,
  Heart,
} from "lucide-react"

export default function TrainingPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-secondary/10 via-background to-primary/10 py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-secondary/20 px-4 py-2 text-sm font-medium">
                <GraduationCap className="h-4 w-4 text-secondary-foreground" />
                <span>Empowerment Platform</span>
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-balance md:text-5xl lg:text-6xl">
                Training Platform
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
                Comprehensive training programs for domestic workers. Empowering workers with skills, certifications,
                and knowledge for success in Kenya and abroad.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                  <Link href="/contact">
                    Request Demo <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/contact">Partner With Us</Link>
                </Button>
              </div>
            </div>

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
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">
              Empowering Workers Through Education
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              Our training platform bridges the gap between aspiration and opportunity, providing domestic workers with
              the skills, certifications, and cultural knowledge needed to excel in their careers, whether serving
              households in Kenya or pursuing opportunities in Gulf countries.
            </p>
          </div>
        </div>
      </section>

      {/* Training Programs */}
      <section className="bg-muted/30 py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">Training Programs</h2>
            <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
              Comprehensive courses designed to build professional skills and cultural competence
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: BookOpen,
                title: "Professional Skills",
                description:
                  "Master essential domestic work skills including cooking, cleaning, childcare, elderly care, and household management.",
                modules: ["Cooking & Nutrition", "Cleaning Techniques", "Childcare Basics", "Time Management"],
              },
              {
                icon: Globe,
                title: "Cultural Training",
                description:
                  "Understand cultural norms, traditions, and expectations in Gulf countries to ensure smooth integration and success.",
                modules: ["Gulf Culture 101", "Language Basics", "Religious Sensitivity", "Social Etiquette"],
              },
              {
                icon: Heart,
                title: "Personal Development",
                description:
                  "Build confidence, communication skills, and emotional intelligence for professional and personal growth.",
                modules: ["Communication Skills", "Conflict Resolution", "Self-Care", "Financial Literacy"],
              },
              {
                icon: FileText,
                title: "Legal & Rights",
                description:
                  "Learn about worker rights, contracts, legal protections, and how to advocate for fair treatment.",
                modules: ["Worker Rights", "Contract Basics", "Legal Protections", "Dispute Resolution"],
              },
              {
                icon: Briefcase,
                title: "Career Development",
                description:
                  "Prepare for job interviews, build professional profiles, and develop career advancement strategies.",
                modules: ["Resume Building", "Interview Skills", "Networking", "Career Planning"],
              },
              {
                icon: Award,
                title: "Certification Programs",
                description: "Earn recognized certifications that validate your skills and enhance your employability.",
                modules: [
                  "Basic Certification",
                  "Advanced Certification",
                  "Specialized Skills",
                  "Continuing Education",
                ],
              },
            ].map((program, index) => (
              <Card key={index} className="p-6 space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/20">
                  <program.icon className="h-6 w-6 text-secondary-foreground" />
                </div>
                <h3 className="text-xl font-bold">{program.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-pretty">{program.description}</p>
                <div className="pt-2 space-y-2">
                  {program.modules.map((module, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground">{module}</span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Features */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">Learning Features</h2>
            <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
              Flexible, accessible, and effective learning designed for busy workers
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Video,
                title: "Video Lessons",
                description: "High-quality video content with demonstrations and real-world examples",
              },
              {
                icon: BookOpen,
                title: "Interactive Modules",
                description: "Engaging exercises, quizzes, and practical assignments to reinforce learning",
              },
              {
                icon: Users,
                title: "Live Sessions",
                description: "Connect with instructors and peers through live Q&A and discussion sessions",
              },
              {
                icon: Award,
                title: "Certifications",
                description: "Earn recognized certificates upon completion to showcase your achievements",
              },
            ].map((feature, index) => (
              <Card key={index} className="p-6 text-center space-y-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mx-auto">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground text-pretty">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-muted/30 py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold tracking-tight text-balance">Why Choose Our Training?</h2>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                Our training platform is designed specifically for domestic workers, addressing their unique needs and
                challenges
              </p>
              <ul className="space-y-4">
                {[
                  "Flexible learning - study at your own pace, anytime, anywhere",
                  "Mobile-optimized - access courses on your smartphone",
                  "Affordable pricing - quality education accessible to all",
                  "Recognized certifications - credentials valued by employers",
                  "Cultural sensitivity - training tailored for Kenyan and Gulf contexts",
                  "Career support - job placement assistance after completion",
                  "Community access - connect with fellow workers and mentors",
                  "Lifetime access - revisit materials whenever you need a refresher",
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
                src="/woman-learning-online-mobile-phone.jpg"
                alt="Worker Learning"
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">Success Stories</h2>
            <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
              Real workers, real transformations, real opportunities
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                name: "Grace M.",
                role: "Childcare Specialist",
                quote:
                  "The training gave me confidence and skills I never had. Now I work for a wonderful family in Nairobi and earn twice what I did before.",
              },
              {
                name: "John K.",
                role: "Household Manager",
                quote:
                  "The cultural training prepared me perfectly for my position in Dubai. I feel respected and valued in my work.",
              },
              {
                name: "Mary W.",
                role: "Elderly Care Provider",
                quote:
                  "The certification opened doors I never thought possible. I'm now pursuing advanced training in nursing.",
              },
            ].map((story, index) => (
              <Card key={index} className="p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold">{story.name}</p>
                    <p className="text-sm text-muted-foreground">{story.role}</p>
                  </div>
                </div>
                <p className="text-muted-foreground italic text-pretty">"{story.quote}"</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-muted/30 py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-4">
            {[
              { icon: Users, value: "500+", label: "Certified Workers" },
              { icon: BookOpen, value: "50+", label: "Training Modules" },
              { icon: TrendingUp, value: "92%", label: "Job Placement Rate" },
              { icon: Award, value: "98%", label: "Satisfaction Score" },
            ].map((stat, index) => (
              <Card key={index} className="p-6 text-center space-y-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/20 mx-auto">
                  <stat.icon className="h-6 w-6 text-secondary-foreground" />
                </div>
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-secondary to-secondary/80 py-24">
        <div className="container mx-auto px-4 text-center space-y-8">
          <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl text-secondary-foreground">
            Start Your Learning Journey Today
          </h2>
          <p className="text-lg text-secondary-foreground/90 text-pretty max-w-2xl mx-auto">
            Invest in yourself and unlock new opportunities with our comprehensive training programs
          </p>
          <div className="flex flex-col gap-4 sm:flex-row justify-center">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/contact">
                Enroll Now <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground/10 bg-transparent"
            >
              <Link href="/contact">Request Information</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
