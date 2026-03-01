'use client'

import Link from 'next/link'
import { ArrowRight, Globe, TrendingDown, MapPin, Zap } from 'lucide-react'

export default function Home() {
  const stats = [
    { label: 'Species Tracked', value: '8,500+', icon: Globe },
    { label: 'Endangered', value: '2,400+', icon: TrendingDown },
    { label: 'Hotspots', value: '35', icon: MapPin },
    { label: 'Data Points', value: '1.2M+', icon: Zap },
  ]

  const features = [
    {
      title: 'Real-time Tracking',
      description: 'Monitor endangered species populations with live data updates and historical trends',
    },
    {
      title: 'Interactive Maps',
      description: 'Explore biodiversity hotspots across the globe with detailed geographic information',
    },
    {
      title: 'Advanced Analytics',
      description: 'Analyze trends and patterns in species conservation efforts with powerful visualizations',
    },
    {
      title: 'Expert Data',
      description: 'Access curated data from conservation researchers and environmental scientists worldwide',
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 gradient-bg overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400/20 dark:bg-cyan-400/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-soft"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-emerald-400/20 dark:bg-emerald-400/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-soft" style={{ animationDelay: '2s' }}></div>
          <div className="absolute -bottom-20 left-1/2 w-72 h-72 bg-purple-400/20 dark:bg-purple-400/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-soft" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="inline-block mb-6 animate-slide-up">
            <div className="px-4 py-2 rounded-full glass border border-cyan-500/30 dark:border-cyan-500/20">
              <span className="text-sm font-semibold gradient-text">Global Biodiversity Platform</span>
            </div>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 gradient-text animate-slide-up text-balance" style={{ animationDelay: '0.1s' }}>
            Protect Our Planet
          </h1>

          <p className="text-lg sm:text-xl text-foreground/70 mb-10 max-w-2xl mx-auto animate-slide-up text-balance" style={{ animationDelay: '0.2s' }}>
            Track, analyze, and understand global biodiversity in real-time. Join millions protecting Earth's most precious ecosystems and species.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <Link
              href="/animals"
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 smooth-transition flex items-center justify-center gap-2 group"
            >
              Explore Species <ArrowRight className="w-5 h-5 group-hover:translate-x-1 smooth-transition" />
            </Link>
            <Link
              href="/hotspots"
              className="px-8 py-4 glass rounded-lg font-semibold hover:bg-muted smooth-transition"
            >
              View Hotspots
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={index}
                className="glass rounded-xl p-6 text-center hover:shadow-lg smooth-transition group animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex justify-center mb-4 group-hover:scale-110 smooth-transition">
                  <div className="p-3 rounded-lg bg-gradient-to-br from-cyan-500/20 to-emerald-500/20">
                    <Icon className="w-6 h-6 text-cyan-500 dark:text-cyan-400" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                <p className="text-3xl font-bold gradient-text">{stat.value}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30 dark:bg-muted/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Powerful Tools for Conservation</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Cutting-edge technology to understand and protect global biodiversity
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="glass rounded-xl p-8 hover:shadow-lg smooth-transition group animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 flex items-center justify-center mb-4 group-hover:scale-110 smooth-transition">
                  <div className="w-6 h-6 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-full opacity-75"></div>
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Biodiversity Info Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Biodiversity Matters</h2>
            <p className="text-lg text-muted-foreground">
              Our planet's biodiversity is under unprecedented pressure. Understanding and protecting it is crucial.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Ecosystem Health',
                description: 'Biodiversity ensures stable ecosystems that provide clean air, water, and food security.',
              },
              {
                title: 'Climate Regulation',
                description: 'Diverse ecosystems help regulate climate patterns and sequester carbon from the atmosphere.',
              },
              {
                title: 'Human Wellbeing',
                description: 'From medicine to agriculture, biodiversity directly supports human health and prosperity.',
              },
            ].map((item, index) => (
              <div key={index} className="glass rounded-xl p-8 hover:shadow-lg smooth-transition">
                <h3 className="text-lg font-semibold mb-3 text-cyan-500 dark:text-cyan-400">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30 dark:bg-muted/10">
        <div className="max-w-4xl mx-auto glass rounded-2xl p-12 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Start exploring global biodiversity data today and be part of the conservation movement.
          </p>
          <Link
            href="/animals"
            className="inline-block px-8 py-4 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 smooth-transition"
          >
            Get Started Now
          </Link>
        </div>
      </section>
    </div>
  )
}
