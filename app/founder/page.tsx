import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Palette, Users, Award, Globe } from "lucide-react"

export default function FounderPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="relative">
              <img src="/african-artist-sculptor-designer-portrait.jpg" alt="Martin Mbuta - Founder" className="rounded-2xl shadow-2xl" />
              <div className="absolute -bottom-6 -right-6 rounded-xl bg-secondary p-6 shadow-xl">
                <p className="text-3xl font-bold text-secondary-foreground">26+</p>
                <p className="text-sm text-secondary-foreground/80">Years Experience</p>
              </div>
            </div>
            <div className="space-y-6">
              <h1 className="text-4xl font-bold tracking-tight text-balance md:text-5xl">Martin Mbuta</h1>
              <p className="text-xl text-primary font-semibold">Founder & Creative Director</p>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                A Kenyan artist, sculptor, designer, and entrepreneur who sees technology as a canvas and shapes it with
                purpose, embedding ART into every innovation.
              </p>
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2">
                  <Palette className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Artist & Sculptor</span>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2">
                  <Users className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Community Leader</span>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2">
                  <Globe className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Cultural Bridge-Builder</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold tracking-tight text-balance">The Journey</h2>

            <div className="space-y-6">
              <p className="text-muted-foreground leading-relaxed text-pretty">
                Martin Mbuta's 26 years in Oman have gifted him a profound understanding of the region's culture,
                traditions, and labor laws, which he blends with his Kenyan roots to craft solutions that resonate
                across borders. As an artist, Martin sees technology as a canvas; as a designer, he shapes it with
                purpose, embedding{" "}
                <span className="font-semibold text-secondary-foreground bg-secondary/20 px-1">ART</span> into every
                innovation.
              </p>

              <p className="text-muted-foreground leading-relaxed text-pretty">
                In 2010, Martin founded <span className="font-semibold text-primary">Kenyans in Oman</span>, the formal
                Kenyan diaspora community in the Sultanate of Oman, which has grown to a population of over 20,000 in
                2025 from less than 100 in 2010; a vibrant network that has become the cornerstone of cohesion and
                support for Kenyan expatriates in Oman.
              </p>

              <p className="text-muted-foreground leading-relaxed text-pretty">
                As a leader, he has been instrumental in building harmony, providing resources, and creating support
                structures that empower community members to thrive in Oman. His initiatives, from cultural events to
                advocacy for workers' rights, have strengthened ties between Kenyans and the Omani community, earning
                him recognition as a bridge-builder across cultures.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Achievements */}
      <section className="bg-muted/30 py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">Key Achievements</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <Card className="overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-primary to-primary/60 relative">
                <img
                  src="/kenyan-community-gathering-oman.jpg"
                  alt="Kenyans in Oman"
                  className="h-full w-full object-cover mix-blend-overlay"
                />
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">Kenyans in Oman</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed text-pretty">
                  Founded in 2010, this vibrant diaspora community has grown from less than 100 to over 20,000 members,
                  providing cohesion, support, and resources for Kenyan expatriates in Oman.
                </p>
                <div className="flex items-center gap-4 text-sm">
                  <div>
                    <div className="text-2xl font-bold text-primary">20,000+</div>
                    <div className="text-muted-foreground">Members</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">15+</div>
                    <div className="text-muted-foreground">Years</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-secondary to-secondary/60 relative">
                <img
                  src="/art-collaboration-international-artists.jpg"
                  alt="Gratitude 50 Project"
                  className="h-full w-full object-cover mix-blend-overlay"
                />
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/20">
                    <Award className="h-5 w-5 text-secondary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold">Gratitude 50 Art Project</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed text-pretty">
                  Led this collaborative initiative in 2020, uniting 27 artists from 19 countries to honor the late
                  Sultan Qaboos bin Said, showcasing the ability to foster unity through creativity.
                </p>
                <div className="flex items-center gap-4 text-sm">
                  <div>
                    <div className="text-2xl font-bold text-secondary-foreground">27</div>
                    <div className="text-muted-foreground">Artists</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-secondary-foreground">19</div>
                    <div className="text-muted-foreground">Countries</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Vision & Impact */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold tracking-tight text-balance">Vision & Impact</h2>

            <div className="space-y-6">
              <p className="text-muted-foreground leading-relaxed text-pretty">
                Martin's passion for connection and empowerment drives Kazipert, where he applies deep knowledge of the
                domestic job sector's challenges—such as trust deficits, exploitation, and cultural mismatches—to create
                a platform that uplifts workers and employers alike.
              </p>

              <p className="text-muted-foreground leading-relaxed text-pretty">
                His experience in Oman's structured labor market and his leadership in the diaspora community ensure
                that Kazipert is tailored to the needs of Kenyan workers, whether serving local households or aspiring
                to opportunities in the Gulf.
              </p>

              <Card className="bg-primary/5 border-primary/20 p-8">
                <blockquote className="text-lg italic text-muted-foreground text-pretty">
                  "Technology is my canvas, and every line of code is a brushstroke in creating solutions that empower
                  communities and bridge cultures. At MARTSTEC, we don't just build platforms—we craft experiences that
                  transform lives."
                </blockquote>
                <p className="mt-4 font-semibold text-primary">— Martin Mbuta</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Expertise */}
      <section className="bg-muted/30 py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">Skills & Expertise</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
            {[
              {
                title: "Artistic Vision",
                description: "Sculptor, painter, and designer with decades of creative experience",
              },
              {
                title: "Cultural Intelligence",
                description: "Deep understanding of Kenyan and Gulf cultures and traditions",
              },
              {
                title: "Community Leadership",
                description: "Proven track record in building and leading diaspora communities",
              },
              {
                title: "Tech Innovation",
                description: "Blending creativity with technology to solve real-world problems",
              },
            ].map((skill, index) => (
              <Card key={index} className="p-6 text-center space-y-3">
                <h3 className="font-bold text-primary">{skill.title}</h3>
                <p className="text-sm text-muted-foreground text-pretty">{skill.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground p-12 text-center space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-balance">Inspired by Martin's Vision?</h2>
            <p className="text-lg text-primary-foreground/90 text-pretty max-w-2xl mx-auto">
              Join us in creating innovative solutions that empower communities and bridge cultures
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
                <Link href="/products">Explore Our Products</Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}
