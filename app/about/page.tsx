"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sparkles, Leaf, BarChart3, Zap } from "lucide-react"

export default function AboutPage() {
  return (
    <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      {/* Hero */}
      <section className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-sm font-semibold text-primary">About RakeOptima</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-balance mb-4">
          AI-Powered Logistics for Reliable, Sustainable Freight
        </h1>
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          We help teams reduce costs, improve on-time delivery, and lower emissions through intelligent rake planning,
          real-time visibility, and sustainability insights.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/login">
            <Button className="bg-accent hover:bg-accent/90 text-white">Get Started</Button>
          </Link>
          <Link href="/simulation">
            <Button variant="outline" className="border-border/50 hover:border-primary/50 bg-transparent">
              Explore Simulation
            </Button>
          </Link>
        </div>
      </section>

      {/* Metrics */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12 md:mb-16">
        <div className="text-center p-5 rounded-xl bg-card/30 backdrop-blur-sm border border-border/50">
          <div className="text-3xl md:text-4xl font-bold text-primary mb-1">30%</div>
          <div className="text-xs md:text-sm text-muted-foreground">Avg. Cost Savings</div>
        </div>
        <div className="text-center p-5 rounded-xl bg-card/30 backdrop-blur-sm border border-border/50">
          <div className="text-3xl md:text-4xl font-bold text-accent mb-1">98%</div>
          <div className="text-xs md:text-sm text-muted-foreground">On-Time Delivery</div>
        </div>
        <div className="text-center p-5 rounded-xl bg-card/30 backdrop-blur-sm border border-border/50">
          <div className="text-3xl md:text-4xl font-bold text-green-500 mb-1">70%</div>
          <div className="text-xs md:text-sm text-muted-foreground">CO₂ Reduction</div>
        </div>
        <div className="text-center p-5 rounded-xl bg-card/30 backdrop-blur-sm border border-border/50">
          <div className="text-3xl md:text-4xl font-bold text-blue-500 mb-1">24/7</div>
          <div className="text-xs md:text-sm text-muted-foreground">Live Tracking</div>
        </div>
      </section>

      {/* Mission */}
      <section id="mission" className="mb-12 md:mb-16">
        <div className="max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Our Mission</h2>
          <p className="text-muted-foreground leading-relaxed">
            RakeOptima empowers freight operations with AI-first optimization, ensuring efficient scheduling, reduced
            idle time, and measurable environmental impact—without sacrificing reliability or safety.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mt-6">
          <div className="p-5 rounded-xl bg-card/50 border border-border/50">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
              <Zap className="h-5 w-5 text-primary" />
            </div>
            <div className="font-semibold mb-1">AI Optimization</div>
            <p className="text-sm text-muted-foreground">Automated rake scheduling and smart routing.</p>
          </div>
          <div className="p-5 rounded-xl bg-card/50 border border-border/50">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center mb-3">
              <BarChart3 className="h-5 w-5 text-blue-500" />
            </div>
            <div className="font-semibold mb-1">Operational Intelligence</div>
            <p className="text-sm text-muted-foreground">KPIs, performance trends, and cost insights.</p>
          </div>
          <div className="p-5 rounded-xl bg-card/50 border border-border/50">
            <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center mb-3">
              <Leaf className="h-5 w-5 text-green-500" />
            </div>
            <div className="font-semibold mb-1">Sustainability</div>
            <p className="text-sm text-muted-foreground">Transparent emissions tracking and reporting.</p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="mb-12 md:mb-16">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl md:text-3xl font-bold">Team</h2>
          <Link href="/about#careers" className="text-sm text-muted-foreground hover:text-foreground">
            We’re hiring →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="p-5 rounded-xl bg-card/50 border border-border/50">
              <div className="w-full h-32 rounded-lg bg-muted mb-3 flex items-center justify-center text-xs text-muted-foreground">
                {"Team Photo Placeholder"}
              </div>
              <div className="font-semibold">Member {i}</div>
              <div className="text-xs text-muted-foreground">Role • Expertise</div>
            </div>
          ))}
        </div>
      </section>

      {/* Partners */}
      <section id="partners" className="mb-12 md:mb-16">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Partners</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="p-5 rounded-xl bg-card/50 border border-border/50 text-center text-sm text-muted-foreground"
            >
              {"Partner Logo"}
            </div>
          ))}
        </div>
      </section>

      {/* Careers & Contact */}
      <section id="careers" className="mb-8 md:mb-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">Careers</h2>
        <p className="text-muted-foreground mb-4">Join us to shape the future of freight logistics.</p>
        <Button variant="outline" asChild className="border-border/50 hover:border-primary/50 bg-transparent">
          <Link href="/login">View Open Roles</Link>
        </Button>
      </section>

      <section id="contact">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">Contact</h2>
        <p className="text-muted-foreground mb-4">We’d love to hear from you. Reach out for demos or partnerships.</p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button asChild className="bg-accent hover:bg-accent/90 text-white">
            <Link href="/login">Request a Demo</Link>
          </Button>
          <Button variant="outline" asChild className="border-border/50 hover:border-primary/50 bg-transparent">
            <a href="mailto:hello@rakeoptima.example">Email Us</a>
          </Button>
        </div>
      </section>
    </main>
  )
}