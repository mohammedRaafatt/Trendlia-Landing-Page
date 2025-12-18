import { Heart, Users, Sparkles, TrendingUp } from "lucide-react"

export function AboutSection() {
  return (
    <section className="w-full py-16 md:py-24 bg-secondary/30">
      <div className="container px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-accent/20 rounded-full text-sm font-semibold text-foreground">
              About Trendlia
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-balance">
              Where Style Meets Your Vibe
            </h2>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Trendlia was born from a simple idea: fashion should be fun, affordable, and totally you. We're not just
              another online store—we're a community of trendsetters, style explorers, and vibe curators who believe
              everyone deserves to express themselves through what they wear.
            </p>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              From the latest streetwear drops to timeless classics with a twist, we handpick every piece to make sure
              it's something we'd wear ourselves. Because at Trendlia, it's not about following trends—it's about
              creating them.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-cta">
                  <Users className="h-5 w-5" />
                  <span className="text-2xl font-bold">50K+</span>
                </div>
                <p className="text-sm text-muted-foreground">Happy Customers</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-accent">
                  <TrendingUp className="h-5 w-5" />
                  <span className="text-2xl font-bold">1000+</span>
                </div>
                <p className="text-sm text-muted-foreground">Products</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-secondary/30 to-cta/20 rounded-3xl transform rotate-3" />
            <img
              src="/about-trendlia-team-fashion-lifestyle.jpg"
              alt="About Trendlia"
              className="relative rounded-3xl object-cover w-full h-[400px] md:h-[500px] shadow-xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-white dark:bg-card p-6 rounded-2xl shadow-xl max-w-[200px]">
              <div className="flex items-center gap-2 text-cta mb-2">
                <Heart className="h-5 w-5 fill-current" />
                <span className="font-bold">Our Mission</span>
              </div>
              <p className="text-sm text-muted-foreground">Making style accessible to everyone</p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {[
            {
              icon: Sparkles,
              title: "Trendsetting",
              description: "Always ahead of the curve with the latest styles",
            },
            {
              icon: Heart,
              title: "Quality First",
              description: "Carefully curated products that last",
            },
            {
              icon: Users,
              title: "Community",
              description: "Building a family of style enthusiasts",
            },
            {
              icon: TrendingUp,
              title: "Affordable",
              description: "Great style shouldn't break the bank",
            },
          ].map((value, index) => (
            <div key={index} className="bg-background rounded-2xl p-6 space-y-3 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                <value.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-bold text-lg">{value.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
