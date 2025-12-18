import Link from "next/link"
import { Calendar, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const blogPosts = [
  {
    id: 1,
    image: "/blog-post-spring-fashion-trends.jpg",
    category: "Fashion Trends",
    title: "Spring 2024: The Colors Everyone's Wearing",
    excerpt: "From pastel dreams to bold brights, discover the color palette taking over this season.",
    date: "Mar 15, 2024",
    readTime: "5 min read",
    href: "/blog/spring-2024-colors",
  },
  {
    id: 2,
    image: "/blog-post-styling-tips-accessories.jpg",
    category: "Style Tips",
    title: "5 Ways to Style Your Favorite Accessories",
    excerpt: "Transform any outfit from basic to iconic with these simple accessory styling tricks.",
    date: "Mar 12, 2024",
    readTime: "4 min read",
    href: "/blog/accessory-styling-tips",
  },
  {
    id: 3,
    image: "/blog-post-sustainable-fashion-guide.jpg",
    category: "Sustainability",
    title: "Building a Sustainable Wardrobe on a Budget",
    excerpt: "Yes, you can be eco-conscious and stylish without spending a fortune. Here's how.",
    date: "Mar 10, 2024",
    readTime: "6 min read",
    href: "/blog/sustainable-wardrobe-guide",
  },
]

export function BlogSection() {
  return (
    <section className="w-full py-16 md:py-24 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div className="space-y-3">
            <div className="inline-block px-4 py-2 bg-accent/20 rounded-full text-sm font-semibold text-foreground">
              Trendlia Blog
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">Style Stories & Tips</h2>
            <p className="text-lg text-muted-foreground max-w-[600px]">
              Get inspired with the latest trends, styling tips, and fashion insights
            </p>
          </div>
          <Button variant="outline" size="lg" className="rounded-full bg-transparent" asChild>
            <Link href="/blog">
              View All Posts
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Link
              key={post.id}
              href={post.href}
              className="group bg-card rounded-2xl overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  className="object-cover w-full h-full transition-transform group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold">
                  {post.category}
                </div>
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{post.date}</span>
                  </div>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="text-xl font-bold leading-tight group-hover:text-accent transition-colors">
                  {post.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{post.excerpt}</p>
                <div className="flex items-center gap-2 text-accent font-semibold pt-2">
                  Read More
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
