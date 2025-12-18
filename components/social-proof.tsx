import { Instagram } from "lucide-react"

const instagramPosts = [
  {
    id: 1,
    image: "/gen-z-fashion-instagram-post-1.jpg",
    likes: "2.4k",
  },
  {
    id: 2,
    image: "/gen-z-fashion-instagram-post-2.jpg",
    likes: "3.1k",
  },
  {
    id: 3,
    image: "/gen-z-fashion-instagram-post-3.jpg",
    likes: "1.8k",
  },
  {
    id: 4,
    image: "/gen-z-fashion-instagram-post-4.jpg",
    likes: "2.9k",
  },
]

export function SocialProof() {
  return (
    <section className="w-full py-20 md:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-secondary/20 px-4 py-2 rounded-full">
            <Instagram className="h-5 w-5 text-accent" />
            <span className="font-semibold">@trendlia</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Join the Community</h2>
          <p className="max-w-[700px] text-muted-foreground text-lg leading-relaxed">
            See how our community is styling their Trendlia pieces. Tag us for a chance to be featured!
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {instagramPosts.map((post) => (
            <div key={post.id} className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer">
              <img
                src={post.image || "/placeholder.svg"}
                alt={`Instagram post ${post.id}`}
                className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-white flex items-center gap-2">
                  <Instagram className="h-5 w-5" />
                  <span className="font-semibold">{post.likes} likes</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-8">
          <a
            href="https://instagram.com/trendlia"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-accent hover:underline font-semibold"
          >
            <Instagram className="h-5 w-5" />
            Follow us on Instagram
          </a>
        </div>
      </div>
    </section>
  )
}
