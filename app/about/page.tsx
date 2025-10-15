import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Target, Eye, Heart, Award } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl font-bold tracking-tight text-balance md:text-5xl">About MARTSTEC Ltd.</h1>
            <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
              More than a name - a poetic fusion of Martin's Technology, where ART lies at the heart of innovation
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold tracking-tight text-balance">Our Story</h2>
              <p className="text-muted-foreground leading-relaxed text-pretty">
                MARTSTEC Ltd. is more than a name - it's a poetic fusion of{" "}
                <span className="font-semibold text-primary">Martin's Technology</span>, where{" "}
                <span className="font-semibold text-secondary-foreground bg-secondary/20 px-1">ART</span> holds a hidden
                gem: the heart of our founder, Martin Mbuta, a Kenyan artist, sculptor and designer.
              </p>
              <p className="text-muted-foreground leading-relaxed text-pretty">
                Within his short name "Mart" lies his craft, stripped of the "M" yet brimming with creative vision,
                blending brushstrokes of imagination with the precision of code to address deep-rooted societal
                problems.
              </p>
              <p className="text-muted-foreground leading-relaxed text-pretty">
                Guided by this ethos, we develop creative digital solutions that resonate like canvas, transforming
                industries with elegance and purpose. From our Nairobi hub, we harness technology to address chronic
                challenges in the domestic job sector, drawing on Martin's 26 years of experience in Oman and his deep
                understanding of Kenyan and Gulf cultures.
              </p>
            </div>
            <div className="relative">
              <img src="/nairobi-kenya-tech-hub-modern-office.jpg" alt="MARTSTEC Office" className="rounded-2xl shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="bg-muted/30 py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <Card className="p-8 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed text-pretty">
                To weave creativity and technology into solutions that empower communities and bridge cultures, tackling
                real-world challenges with artistry and impact.
              </p>
            </Card>

            <Card className="p-8 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/20">
                <Eye className="h-6 w-6 text-secondary-foreground" />
              </div>
              <h3 className="text-2xl font-bold">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed text-pretty">
                To be the leading force in creating inclusive digital platforms that transform industries and uplift
                communities across Africa and beyond.
              </p>
            </Card>

            <Card className="p-8 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold">Our Values</h3>
              <p className="text-muted-foreground leading-relaxed text-pretty">
                Creativity, empowerment, cultural sensitivity, transparency, and innovation with purpose guide
                everything we do.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">What We Do</h2>
            <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
              We harness technology to solve real-world problems with focus and precision
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Digital Innovation",
                description:
                  "Developing scalable, user-centric platforms like Kazipert that redefine industries and create new opportunities.",
              },
              {
                title: "Cross-Cultural Solutions",
                description:
                  "Applying expertise to create tools that respect local traditions while addressing global labor challenges.",
              },
              {
                title: "Social Impact",
                description:
                  "Empowering underserved communities, particularly domestic workers, through accessible technology and fair opportunities.",
              },
            ].map((item, index) => (
              <Card key={index} className="p-6 space-y-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/20 text-secondary-foreground font-bold text-xl">
                  {index + 1}
                </div>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-pretty">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="bg-muted/30 py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">Our Achievements</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Award, title: "Kenyans in Oman", description: "Founded in 2010, grown to 20,000+ members" },
              { icon: Award, title: "Gratitude 50", description: "27 artists from 19 countries united" },
              { icon: Award, title: "Cultural Bridge", description: "Connecting Kenyan and Gulf communities" },
              { icon: Award, title: "Innovation Leader", description: "Pioneering digital solutions in Kenya" },
            ].map((achievement, index) => (
              <Card key={index} className="p-6 text-center space-y-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mx-auto">
                  <achievement.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold">{achievement.title}</h3>
                <p className="text-sm text-muted-foreground text-pretty">{achievement.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground p-12 text-center space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-balance">Join Us in Our Mission</h2>
            <p className="text-lg text-primary-foreground/90 text-pretty max-w-2xl mx-auto">
              Partner with us to create innovative solutions that empower communities and bridge cultures
            </p>
            <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
              <Link href="/contact">
                Get in Touch <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </Card>
        </div>
      </section>
    </div>
  )
}
